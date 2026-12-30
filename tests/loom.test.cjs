const test=require('node:test')
const assert=require('node:assert/strict')
const l=require('../release/test-game/loom.js')
const g=require('../release/test-game/game.js')
const choices=['jason','daedalus','antigone','bellerophon','helen','pandora']
test('pack economy, cosmetics and slot defaults',()=>{
 let b=l.fresh()
 assert.equal(b.owned.length,12)
 assert.equal(l.fresh(true).owned.length,l.all.length)
 assert.equal(l.buy(b,'zeus'),b)
 b.gold=95; b.pearls=35; assert.equal(l.buy(b,"hera"),b)
 b=l.buy(b,'zeus')
 assert.equal(b.gold,35)
 assert(b.deck.includes('zeus'))
 b=l.buy(b,'skin.png',true)
 assert.equal(b.gold,35);assert.equal(b.pearls,0)
 b.gold=100
 assert.equal(l.buy(b,'skin.png',true),b)
 assert.equal(l.buy(b,'zeus'),b)
 for(const x of b.owned)b=l.toggleDeck(b,x)
 assert.equal(b.deck.length,10)
})
for(const [i,path] of l.paths.entries())test(path[0]+' · objective, guardian, persistence and payout',()=>{
 let b=l.start(l.start(l.fresh(),(i+1)%6),i)
 const other=b.paths[(i+1)%6]
 for(let j=0;j<l.rounds(i);j++){
   const t=b.paths[i].trial
   if(t.boss)break
   const a=i===1?5:j%6
   t.signs[j]=a;t.answers[j]=0;t.hand=[choices[a]]
   b=l.play(JSON.parse(JSON.stringify(b)),i,choices[a])
 }
 assert(b.paths[i].trial.boss)
 for(let j=0;j<3&&!b.paths[i].trial.ended;j++){
   const t=b.paths[i].trial
   t.hand=[choices[j]];t.signs[j]=j
   b=l.play(b,i,choices[j])
 }
 assert.equal(b.paths[i].wins,1)
 assert.equal(b.owned.length,13)
 assert.equal(b.stars.length,1)
 assert(b.gold>=30)
 assert.deepEqual(other,b.paths[(i+1)%6])
 assert.equal(l.play(b,i,choices[0]),b)
 assert.equal(l.start(b,i).paths[i].xp,6)
})
test('a prediction cannot be rerolled or paid out twice',()=>{
 let b=l.start(l.fresh(),2)
 b=l.play(b,2,'vision')
 assert.equal(l.play(b,2,'vision'),b)
 const a=b.paths[2].trial.answers[0]
 b=l.play(b,2,'shuffle')
 assert.equal(b.paths[2].trial.answers[0],a)
 assert.equal(l.play(b,2,'shuffle'),b)
})
for(const down of [true,false])test('pack restrictions through all six acts '+down,()=>{
 const deck=l.starters.slice(0,10)
 let s=g.createNewGame('Oracle',down,deck,deck)
 assert(s.spread.every(id=>deck.includes(id)))
 for(const id of s.spread.slice(0,3))s=g.chooseReadingCard(s,id)
 s=g.beginReadingCircle(s)
 for(let j=0;j<5;j++){
   s=g.resolveStoryChoice({...s,screen:'choice'},'mercy')
   assert.equal(s.recruitOptions.length,3)
   assert(s.recruitOptions.every(x=>deck.includes(x)&&!s.collection.includes(x)))
   s=g.recruitCard(g.takeGift(s,s.offers[0]),s.recruitOptions[0])
 }
 assert.equal(s.allies.length,8)
 assert.equal(s.chapter,5)
})
test('awakening applies on first valid use only',()=>{
 let s=g.createNewGame('Oracle',false,l.starters,['daedalus'])
 s=g.enterBoard(g.beginReadingCircle({...s,chosen:['daedalus','helen','jason'],destiny:'jason'}))
 const play=state=>g.playSelectedCard({...state,hand:['daedalus'],selectedCard:'daedalus'})
 const a=play(s),base=play({...s,stars:[]})
 assert.equal(a.ward,base.ward+1)
 assert.equal(play(a).ward,play(base).ward+1)
})

test('holding cards across turns and failing grants no currency',()=>{
 let b=l.start(l.fresh(),0)
 b.paths[0].trial.variant=0
 const [first,...held]=b.paths[0].trial.hand
 b=l.play(b,0,first)
 assert.deepEqual(b.paths[0].trial.hand.slice(0,3),held)
 for(let k=1;k<6;k++){
  b.paths[0].trial.hand=['jason']
  b=l.play(b,0,'jason')
 }
 assert(b.paths[0].trial.ended)
 assert.equal(b.gold,0)
 assert.equal(b.owned.length,12)
 assert.equal(l.play(b,0,'jason'),b)
})
test('mirror, bank and paired omens',()=>{
 assert.equal(l.rune({played:choices.slice(0,3)},3),3)
 let b=l.start(l.fresh(),1)
 let t=b.paths[1].trial
 t.hand=choices.slice(0,4);t.signs=[0,1]
 b=l.play(l.play(b,1,'jason'),1,'reserve')
 assert.equal(l.play(b,1,'reserve'),b)
 assert.equal(l.play(b,1,'daedalus').paths[1].trial.power,2)
 const {answers,variant}=l.start(b,2).paths[2].trial
 for(let k=0;k<6;k+=2)assert.equal(answers[k+1],variant===1?answers[k]:1-answers[k])
})
test('sprint and treasury transfer cannot be repeated',()=>{
 let b=l.play(l.start(l.fresh(),3),3,'sail')
 assert.equal(b.paths[3].trial.score,2)
 assert.equal(b.paths[3].trial.stores[0],3)
 assert.equal(l.play(b,3,'sail'),b)
 b=l.start(b,4)
 b.paths[4].trial.stores=[9,1,5]
 b=l.play(b,4,'exchange')
 assert.deepEqual(b.paths[4].trial.stores,[7,3,5])
 assert.equal(l.play(b,4,'exchange'),b)
})

test('duplicate protection and no unaffordable draw',()=>{
 const b=l.fresh()
 assert.equal(l.drawSkin(b,['a']),undefined)
 b.skins=['a']; b.duplicates=2;b.pearls=50
 const result=l.drawSkin(b,['a','b'])
 assert.equal(result.image,'b')
 assert.equal(result.next.pearls,0)
 assert.equal(result.next.duplicates,0)
})
test('24 different guardians, 60 shop heroes, 12 starters and the Fates',()=>{
 const guardians=l.paths.flatMap(p=>p[4].split(' '))
 assert.equal(new Set([...guardians,...l.starters]).size,36)
 assert(guardians.every(id=>l.all.includes(id)))
 assert.equal(l.merchantHeroes.length,60)
 assert.deepEqual(new Set([...guardians,...l.starters,...l.merchantHeroes,'moirai']),new Set(l.all))
})

test('achievement claims persist, require progress and pay once',()=>{
 const b=l.fresh()
 assert.equal(l.claim(b,'Witch'),b)
 b.paths[0].wins=1
 const paid=l.claim(b,'Witch')
 assert.equal(paid.pearls,10)
 const restored=JSON.parse(JSON.stringify(paid))
 assert.equal(l.claim(restored,'Witch'),restored)
 assert.equal(l.claim(restored,'above'),restored)
})

test('Only both endings and six distinct Mythic victories reveal the final card once',()=>{
 let b={...l.fresh(),gold:1000,endings:['above','below']}
 assert.equal(l.buy(b,'moirai'),b)
 for(const p of b.paths){p.wins=8;p.mythic=true}
 for(const side of b.endings){
   const partial={...b,endings:[side]}
   assert.equal(l.revealMoirai(partial),partial)
 }
 for(const p of b.paths){
   p.mythic=false
   assert.equal(l.revealMoirai(b),b)
   p.mythic=true
 }
 const done=l.revealMoirai(JSON.parse(JSON.stringify(b)))
 assert.deepEqual(done.deck,[...b.deck,'moirai'])
 assert.deepEqual(done.owned,[...b.owned,'moirai'])
 assert.equal(done.gold,b.gold)
 assert.equal(l.revealMoirai(done),done)
})
