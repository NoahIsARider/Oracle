import {cards,cardById} from './data'
import {shuffled} from './game'
import {advance,type Editions} from './covers'

export const paths = [
 ['Witch','The Sixfold Seal','Hecate','New art +2. Repeat +1 only after a change. Use the current seal bonus. Six unique arts master the seal.','hecate circe medea eris'],
 ['Champion','The Four Crowns','Ares','Two fighters per bout. Counter +2. Bank 2 power after your opener for the next bout. Win three including Olympia.','ares achilles heracles ajax'],
 ['Oracle','The Veiled Dawn','Apollo','Omens come in pairs. Use the paired rule to deduce the second truth. Correct +3, wrong 0, abstain +1.','apollo cassandra mnemosyne oedipus'],
 ['Voyager','The Wine-Dark Sea','Poseidon','Sail 2, fair wind 3. Storms cost 2 hull unless matched. Off-wind Ward or Mend repairs instead. Sprint once for 2 hull.','poseidon odysseus scylla charon'],
 ['Sovereign','The Last Assembly','Hera','Crisis costs 2, or 1 on a counter. Your estate gains 2. Keep all three alive. Transfer 2 once if the gap reaches 3.','hera athena minos rhea'],
 ['Bard','The Unfinished Epic','Orpheus','Each verse +1, new hero +1. Rhyme +2 or change art +1. Close with the opening art for +3.','orpheus eurydice echo dionysus']
] as const
export const arts=['strike','ward','mend','bind','insight','rewrite']
export const estates=['Army','People','Faith']
export const arenas=['Nemea','Isthmia','Delphi','Olympia']
export const starters='jason daedalus antigone bellerophon helen pandora artemis hestia penelope hermes medusa atalanta'.split(' ')
export const all=cards.map(c=>c.id)
export const price=60, costume=35
export type Trial={
 editions?:Editions
 variant?:number, offers?:number[], boon?:number, reserve?:number, linked?:boolean, prize?:string, awakened?:string, trophies?:boolean[], invoked?:boolean, boss?:{hp:number,turn:number,perfect:boolean,used:string[]}, hand:string[], played:string[], signs:number[], answers:number[], score:number,
 stores:number[], power:number, rerolls:number, ended:string, last:string, tier:number
}
export type Book={
 display?:number[], light?:number, claimed?:string[], endings?:string[], duplicates?:number, pearls:number, paid?:Record<string,string>, version:1, gold:number, owned:string[], deck:string[], skins:string[], stars:string[],
 paths:{mythic?:boolean,xp:number,wins:number,perfect:number,trial?:Trial}[]
}
export function fresh(full=false):Book{
 const owned=[...(full?all:starters)]
 return {pearls:0,version:1,gold:0,owned,deck:[...owned],skins:[],stars:[],paths:paths.map(()=>({xp:0,wins:0,perfect:0}))}
}
export const route=(id:string)=>paths.find(p=>p[4].split(" ").includes(id))
export const merchantHeroes=all.filter(id=>id!=='moirai'&&!route(id)&&!starters.includes(id))

export function lastThreadSteps(b:Book){
 return [
  {name:'Ascent',done:!!b.endings?.includes('above')},
  {name:'Descent',done:!!b.endings?.includes('below')},
  ...paths.map(([name],i)=>({
   name,done:!!b.paths[i].mythic
  }))
 ]
}
export function revealMoirai(b:Book):Book{
 if(b.owned.includes('moirai')||!lastThreadSteps(b).every(x=>x.done))return b
 return {...b,owned:[...b.owned,'moirai'],deck:[...b.deck,'moirai']}
}
export function buy(b:Book,id:string,skin=false):Book{
 const cost=skin?costume:price
 if(skin ? b.pearls<cost || b.skins.includes(id) : b.gold<cost || !merchantHeroes.includes(id) || b.owned.includes(id))return b
 return skin?{...b,pearls:b.pearls-cost,skins:[...b.skins,id]}:
 {...b,gold:b.gold-cost,owned:[...b.owned,id],deck:[...b.deck,id]}
}
export function toggleDeck(b:Book,id:string){
 if(!b.owned.includes(id))return b
 const on=b.deck.includes(id)
 if(on&&b.deck.length<=10)return b
 return {...b,deck:on?b.deck.filter(x=>x!==id):[...b.deck,id]}
}
export function deal(pool:string[],skip:string[]=[]){
 const choices=shuffled(pool.filter(id=>!skip.includes(id)))
 const out:string[]=[]
 for(const id of choices)if(!out.some(x=>art(x)===art(id)))out.push(id)
 return [...out,...choices.filter(x=>!out.includes(x))].slice(0,4)
}
export const art=(id:string)=>arts.indexOf(cardById(id).effect)
export const aim=(i:number,t:Trial)=>[10,3,12,13,16,17][i]-Number(t.boon===4&&i!==1)+(i===1?0:i===0?Math.min(2,t.tier):t.tier)
export const rounds=(i:number)=>i===1?8:6
export const rival=(t:Trial)=>[6,7,8,9][Math.floor(t.played.length/2)]+Math.min(1,t.tier)-Number(t.boon===4)-Number((t.variant===0&&t.played.length<2)||(t.variant===1&&t.played.length>=6))
export const rhyme=(id:string)=>(art(id)+1+cardById(id).power%5)%6
export const strength=(id:string)=>Math.min(4,2+Math.floor(cardById(id).power/3))
export const coins=[30,50,80,120], moons=[5,10,15,25]
export const boons=['Two extra redraws','Guardian starts −2','Perfect bonus +15 extra','One extra opening card','Target −1 / rivals −1','One extra guardian play']
export const events=[
 ['Opposite runes +1','Adjacent matching runes +2','Bind and rewrite +1'],
 ['Opening bout −1','Final bout −1','Different partners +1'],
 ['Opposite truths','Identical truth sides','Opposite truths · extra vision'],
 ['Calm sailing +1','Storm sailing +1','Repairs also sail 1'],
 ['Army relief','People relief','Faith relief'],
 ['Opening art repeats +1','New voices +1','Perfect rhymes +1']
]
export function drawSkin(b:Book,pool:string[],studio=false){
 const missing=pool.filter(x=>!b.skins.includes(x))
 if(b.pearls<50||!pool.length)return
 const bag=!studio&&missing.length&&(b.duplicates??0)>=2?missing:pool
 const image=bag[Math.floor(Math.random()*bag.length)]
 const duplicate=studio||b.skins.includes(image)
 return {image,duplicate,next:{...b,pearls:b.pearls-(duplicate?30:50),duplicates:duplicate?Math.min(2,(b.duplicates??0)+1):0,skins:duplicate?b.skins:[...b.skins,image]}}
}
export function start(b:Book,i:number,tier=0):Book{
 if(!Number.isInteger(tier)||tier<0||tier>3)return b
 const variant=shuffled([0,1,2].filter(x=>x!==b.paths[i].trial?.variant))[0]
 const p=b.paths[i]
 if(p.trial&&!p.trial.ended)return b
 const next=structuredClone(b)
 const signs=Array.from({length:8},()=>Math.floor(Math.random()*6))
 const answers=signs.map(()=>Math.floor(Math.random()*2))
 // Paired omens always resolve on opposite sides.
 if(i===2)for(let j=0;j<6;j+=2)answers[j+1]=variant===1?answers[j]:1-answers[j]
 next.paths[i].trial={variant,offers:shuffled([0,1,2,3,4,5]).slice(0,3),linked:i===2,hand:deal(b.deck),played:[],signs,answers,
 score:i===4?15:0,stores:i===4?[5,5,5]:[5,2,0],power:0,rerolls:1+Number(i===0&&p.perfect>0)+Number(p.xp>=12)+Number(p.xp>=36),
 ended:'',last:'',tier}
 const t=next.paths[i].trial!
 t.editions=advance(p.trial?.editions,t.hand,0)
 if(i===2&&variant===2)t.stores[1]++
 if(i===4){t.stores[variant]+=2;t.score+=2}
 return next
}
export function blow(t:Trial,id:string){
 const boss=t.boss!
 const a=art(id)
 return 2+Number(!boss.used.map(art).includes(a))+Number(t.played.includes(id))+2*Number(a===t.signs[boss.turn])
}
export const talents=[
 ['Transmutation','Draw a missing art from your pack'],
 ['Rally','Gain 2 power in this bout'],
 ['Clear sight','Reveal an omen without spending a vision'],
 ['West wind','Sail 2 leagues without using a turn'],
 ['Truce','Restore 2 to the weakest estate'],
 ['Refrain','Recall the opening voice and gain 1 verse']
]
function refill(deck:string[],t:Trial,id:string){
 const kept=t.hand.filter(x=>x!==id)
 const options=shuffled(deck.filter(x=>x!==id&&!kept.includes(x)))
 const fresh=options.find(x=>!kept.some(k=>art(k)===art(x)))
 t.hand=kept.length>=4?kept:[...kept,fresh??options[0]]
}
export function rune(t:Trial,a:number){
 const played=t.played.map(art),n=played.length
 const opposite=n>=3&&a===(played[n-3]+3)%6
 if(t.variant===1&&played[n-1]===a)return 2
 return (played.includes(a)?Number(played[n-1]!==a):2)+Number(opposite&&!t.variant)+Number(t.variant===2&&(a===3||a===5))
}
export function play(b:Book,i:number,id:string):Book{
 const next=resolvePlay(b,i,id)
 const old=b.paths[i]?.trial,t=next.paths[i]?.trial
 if(next!==b&&old&&t&&!t.ended){
   const redealt=id==='shuffle'||(!old.boss&&!!t.boss)
   t.editions=advance(old.editions,t.hand.filter(x=>redealt||!old.hand.includes(x)),0)
 }
 return next
}
function resolvePlay(b:Book,i:number,id:string):Book{
 const old=b.paths[i]?.trial
 if(!old||old.ended)return b
 const next=structuredClone(b),p=next.paths[i],t=p.trial!,n=t.played.length,s=t.signs[n]
 if(id.startsWith('boon:')){
   const k=Number(id.slice(5))
   if(n||t.boon!==undefined||!t.offers?.includes(k))return b
   t.boon=k
   if(k===0)t.rerolls+=2
   if(k===3)t.hand.push(deal(b.deck,t.hand)[0])
   return next
 }
 if(!t.boss&&id==='reserve'&&i===1&&t.power>=2&&n%2===1&&!t.reserve&&n<7){
   t.power-=2;t.reserve=2;return next
 }
 if(!t.boss&&id==='sail'&&i===3&&t.stores[0]>2&&!t.reserve){
   t.stores[0]-=2;t.score+=2;t.reserve=1
   return t.score>=aim(i,t)?guard(next,i,false):next
 }
 if(!t.boss&&id==='exchange'&&i===4&&!t.reserve){
   const hi=t.stores.indexOf(Math.max(...t.stores)),lo=t.stores.indexOf(Math.min(...t.stores))
   if(t.stores[hi]-t.stores[lo]<3)return b
   t.stores[hi]-=2;t.stores[lo]+=2;t.reserve=1;return next
 }
 if(id==='shuffle'&&t.rerolls>0){
   t.hand=deal(b.deck,t.hand);t.rerolls--;return next
 }
 if(id==='vision'&&!t.boss&&i===2&&!(t.linked&&n%2)&&t.stores[1]>0&&t.answers[n]<2){
   t.answers[n]+=2;t.stores[1]--;return next
 }
 if(id==='talent'&&!t.boss&&!t.invoked&&p.xp>=6){
   t.invoked=true
   if(i===0){
     const missing=b.deck.find(x=>!t.played.map(art).includes(art(x))&&!t.hand.map(art).includes(art(x)))
     if(!missing)return b
     t.hand.push(missing)
   }
   if(i===1)t.power+=2
   if(i===2){if(t.answers[n]>=2||(t.linked&&n%2))return b;t.answers[n]+=2}
   if(i===3){t.score+=2;if(t.score>=aim(i,t))return guard(next,i,t.stores[0]===5)}
   if(i===4){t.stores[t.stores.indexOf(Math.min(...t.stores))]+=2;t.score=t.stores.reduce((a,b)=>a+b)}
   if(i===5){
     if(!n)return b
     if(!t.hand.includes(t.played[0]))t.hand.push(t.played[0])
     t.score++
   }
   t.last=talents[i][0]
   return next
 }
 if(!t.hand.includes(id))return b
 if(t.boss){
   const g=t.boss,hit=blow(t,id)
   g.hp=Math.max(0,g.hp-hit);g.used.push(id);g.turn++
   t.last=cardById(id).name+' broke '+hit+' resolve.'
   if(g.hp===0||g.turn===3+Number(t.boon===5))return finish(next,i,g.hp===0,g.perfect)
   refill(next.deck,t,id);return next
 }
 const a=art(id),match=a===s,prev=t.played.map(art),before=t.score
 let perfect=false
 t.last=''
 switch(i){
 case 0:
   t.score+=rune(t,a)
   break
 case 1:{
   t.power+=strength(id)+(match?2:0)
   if(n%2){
     if(t.variant===2&&prev[n-1]!==a)t.power++
     const win=t.power>=rival(t)
     t.last=arenas[Math.floor(n/2)]+' · '+t.power+' vs '+rival(t)+(win?' · Wreath':' · Lost')
     t.trophies=[...(t.trophies??[]),win];t.score+=Number(win);t.power=t.reserve??0;t.reserve=0;t.stores[2]=Number(win)
   } else t.last=cardById(id).name+" · Power "+t.power
   break
 }
 case 2:{
   const answer=(s+3*(t.answers[n]%2))%6
   t.score+=a===answer?3:((a===s||a===(s+3)%6)?0:1)
   t.last='Revealed '+arts[answer]+' · +'+(t.score-before)
   break
 }
 case 3:
   if(!match&&(a===1||a===2)){t.stores[0]=Math.min(5,t.stores[0]+2);if(t.variant===2)t.score++;t.last=t.variant===2?'Repairs · +1':'Repairs · no passage'}
   else {t.score+=(match?3:2)+Number(t.variant===t.answers[n]);if(!match&&t.answers[n])t.stores[0]-=2}
   break
 case 4:
   t.stores[s%3]-=match?1:2;t.stores[a%3]+=2
   t.score=t.stores.reduce((sum,x)=>sum+x,0)
   break
 case 5:
   t.score+=1+Number(!t.played.includes(id))+(n===0?0:a===rhyme(t.played[n-1])?2:Number(prev[n-1]!==a))
   if((t.variant===0&&a===prev[0])||(t.variant===1&&!t.played.includes(id))||(t.variant===2&&n&&a===rhyme(t.played[n-1])))t.score++
   if(n===5&&a===prev[0])t.score+=3
 }
 t.played.push(id)
 if(!t.last)t.last=cardById(id).name+' · '+(i===4?'Council '+t.score:'+'+(t.score-before))
 const lost=(i===3&&t.stores[0]<=0)||(i===4&&Math.min(...t.stores)<=0)
 if(!lost&&n+1<rounds(i)&&!(i===3&&t.score>=aim(i,t))){
   refill(b.deck,t,id);return next
 }
 const won=!lost&&t.score>=aim(i,t)&&(i!==1||!!t.stores[2])
 perfect=won&&[new Set(t.played.map(art)).size===6,t.score===4,t.score>=15,t.stores[0]===5,Math.min(...t.stores)>=5,t.score>=21][i]
 if(!won)return finish(next,i,false,false)
 return guard(next,i,perfect)
}
function guard(next:Book,i:number,perfect:boolean){
 const t=next.paths[i].trial!
 t.boss={hp:10+t.tier-Number(perfect)-2*Number(t.boon===1),turn:0,used:[],perfect}
 t.hand=deal(next.deck)
 return next
}
function finish(next:Book,i:number,won:boolean,perfect:boolean){
 const p=next.paths[i], t=p.trial!
 const xp=won?6:t.boss?2:0, gold=won?coins[t.tier]+(perfect?(t.boon===2?30:15):0):0
 next.gold+=gold;p.xp+=xp
 const rewards=[won?'Victory':'Trial lost','+'+gold+' ✷','+'+xp+' ❧']
 if(won){
   p.wins++
   if(t.tier===3)p.mythic=true
   next.pearls+=moons[t.tier];rewards.push("+"+moons[t.tier]+" pearls")
   if(perfect){p.perfect++;rewards.push(i===1?'Grand Slam':i===0?'Spell learned · Sixfold Seal':'Flawless')}
   const pool=[...paths[i][4].split(' '),...shuffled(all)]
   const prize=next.owned.includes(pool[t.tier])?undefined:pool[t.tier]
   if(prize){t.prize=prize;next.owned.push(prize);next.deck.push(prize);rewards.push('New · '+cardById(prize).name)}
   const star=[...(t.boss?.used??[]),...t.played,...pool].find(x=>next.owned.includes(x)&&!next.stars.includes(x))
   if(star){t.awakened=star;next.stars.push(star);rewards.push('★ '+cardById(star).name)}
 }
 t.hand=[];t.ended=rewards.join('   ·   ')
 return next
}


export function milestones(b:Book){
 const wins=b.paths.reduce((sum,p)=>sum+p.wins,0)
 return [
 ...paths.map(([name],i)=>({id:name,title:name,icon:i*4+3,goal:1,count:b.paths[i].wins,label:'victory',reward:10})),
 {id:'trials',title:'The Long Road',icon:13,goal:24,count:wins,label:'trial wins',reward:50},
 {id:'perfect',title:'Without a Flaw',icon:7,goal:1,count:b.paths.reduce((s,p)=>s+p.perfect,0),label:'perfect win',reward:20},
 {id:'heroes',title:'Full Circle',icon:16,goal:all.length,count:b.owned.length,label:'heroes',reward:100},
 {id:'portrait',title:'The Curator',icon:26,goal:12,count:b.skins.length,label:'portraits',reward:35},
 {id:'above',title:'Beyond Olympus',icon:24,goal:1,count:Number(b.endings?.includes('above')??false),label:'Ascent ending',reward:50},
 {id:'below',title:'Out of Darkness',icon:25,goal:1,count:Number(b.endings?.includes('below')??false),label:'Descent ending',reward:50}
 ]
}
export function claim(b:Book,id:string):Book{
 const item=milestones(b).find(m=>m.id===id)
 if(!item||item.count<item.goal||b.claimed?.includes(id))return b
 return {...b,pearls:b.pearls+item.reward,claimed:[...(b.claimed??[]),id]}
}
