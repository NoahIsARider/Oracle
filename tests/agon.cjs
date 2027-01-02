const {test}=require('node:test'), assert=require('node:assert/strict')
const {duel,step,bot,recruit,moves}=require('../release/test-game/duel.js')
test('Random best-of-three matches and legal drafts',()=>{
 for(let k=0;k<30;k++){
 let d=duel(),n=0
 while(!d.score.includes(2)){
 assert(++n<220)
 const all=d.s.flatMap(x=>x.collection)
 assert.equal(new Set(all).size,all.length)
 assert.equal(new Set(d.s.flatMap(x=>x.allies.map(y=>y.cell))).size,all.length)
 if(d.offers.length){
 const active=d.active
 assert.equal(d.offers[0].length,3)
 assert.equal(recruit(d,'bad'),d)
 d=recruit(d,d.offers[0][0])
 assert.equal(d.active,active)
 assert.equal(d.s[0].collection.length,all.length/2+1)
 }else{
 const m=bot(d)
 assert(m||!moves(d).length)
 d=step(d,m)
 }
 }
 assert.equal(step(d),d)
 assert([2,3].includes(d.score[0]+d.score[1]))
 }
})
test('Passing ends the game by burn and cannot stall',()=>{
 let d=duel()
 assert.equal(step(d,{id:'bad',to:0}),d)
 for(let i=0;i<40&&!d.offers.length;i++)d=step(d)
 assert.equal(d.offers.length,2)
})
