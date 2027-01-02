import {cards,cardById} from './data'
import {cardRange,cardNeedsTarget,cellDistance,createNewGame,playSelectedCard,shuffled,type GameState} from './game'

type Side=GameState & {bound:string[], exposed:string[],spent:string[]}
export type Duel={s:Side[],active:number,score:number[],ply:number,offers:string[][],log:string[]}
export type Move={id:string,to:number}
const pool=cards.map(c=>c.id)
function side(ids:string[],i:number):Side{
 const order=shuffled(ids)
 return {...createNewGame(),screen:'battle',collection:ids,will:26,maxWill:26,actions:2,
 allies:ids.map((id,j)=>({id,cell:i?[6,8,2,0,4,7][j]:[13,11,17,19,15,12][j]})),
 hand:order.slice(0,4),drawPile:order.slice(4),bound:[],exposed:[],spent:[]}
}
function round(ids:string[][],active:number,score:number[],message:string):Duel{
 const s=ids.map(side)
 s[active].actions=1
 return {s,active,score,ply:1,offers:[],log:[message]}
}
export function duel(){
 const ids=shuffled(pool)
 return round([ids.slice(0,4),ids.slice(4,8)],Math.floor(Math.random()*2),[0,0],'Opening turn · one action')
}
export function recruit(d:Duel,id:string){
 if(!d.offers[0]?.includes(id))return d
 const ai=d.s[1]
 const pick=d.offers[1].slice().sort((x,y)=>{
 const value=(k:string)=>cardById(k).power+3*Number(!ai.collection.some(a=>cardById(a).effect===cardById(k).effect))
 return value(y)-value(x)
 })[0]
 return round([[...d.s[0].collection,id],[...ai.collection,pick]],d.active,d.score,'Rival recruited '+cardById(pick).name)
}
export function moves(d:Duel):Move[]{
 if(d.offers.length||d.score.includes(2))return []
 const a=d.s[d.active],b=d.s[1-d.active],list:Move[]=[]
 for(const {id,cell} of a.allies){
 if(a.bound.includes(id))continue
 for(let to=0;to<20;to++)if(cellDistance(cell,to)===1&& ![...a.allies,...b.allies].some(u=>u.cell===to))list.push({id,to})
 if(!a.hand.includes(id)||a.spent.includes(id))continue
 const c=cardById(id)
 if(!cardNeedsTarget(c))list.push({id,to:cell})
 for(const t of b.allies)if(cellDistance(cell,t.cell)<=cardRange(c))list.push({id,to:t.cell})
 }
 return list
}
export function step(state:Duel,m?:Move):Duel{
 if(state.offers.length||state.score.includes(2)||m&&!moves(state).some(x=>x.id===m.id&&x.to===m.to))return state
 const d=structuredClone(state),i=d.active,j=1-i,a=d.s[i],b=d.s[j]
 let msg=i?'Rival · ':'You · '
 if(!m){a.actions=0;msg+='Pass'}
 else{
 const actor=a.allies.find(u=>u.id===m.id)!,t=b.allies.find(u=>u.cell===m.to)
 msg+=cardById(m.id).name
 if(!t&&actor.cell!==m.to){actor.cell=m.to;a.actions--;msg+=' moved'}
 else{
 // Each opposing portrait is a target on the same shared Will and Ward track.
 const result=playSelectedCard({...a,selectedCard:m.id,selectedTarget:t?.id??null,enemies:b.allies.map(u=>({...u,name:cardById(u.id).name,hp:b.will,maxHp:b.maxWill,damage:0,intent:'',ward:b.ward,stunned:b.bound.includes(u.id),exposed:b.exposed.includes(u.id)}))})
 const hit=result.enemies.find(e=>e.id===t?.id)
 if(hit){msg+=' → '+hit.name+'  −'+(b.will-hit.hp);b.will=hit.hp;b.ward=hit.ward}
 else msg+=' · '+cardById(m.id).ability
 b.bound=result.enemies.filter(e=>e.stunned).map(e=>e.id)
 b.exposed=result.enemies.filter(e=>e.exposed).map(e=>e.id)
 Object.assign(a,result,{enemies:[],ward:Math.min(10,result.ward),spent:[...a.spent,m.id]})
 }
 }
 d.log=[msg,...d.log].slice(0,4)
 if(!a.actions){
 a.bound=[];a.spent=[]
 if(d.ply>=13){const cost=d.ply-12;a.will=Math.max(0,a.will-cost);d.log[0]+=' · Burn −'+cost}
 d.ply++;d.active=j;b.actions=2
 }
 if(!b.will||!a.will){
 const winner=!b.will?i:j
 d.score[winner]++;d.active=1-winner
 if(!d.score.includes(2)){
 const choices=shuffled(pool.filter(id=>!d.s.some(x=>x.collection.includes(id))))
 d.offers=[choices.slice(0,3),choices.slice(3,6)]
 }
 }
 return d
}
export function bot(d:Duel){
 const a=d.s[d.active],b=d.s[1-d.active]
 function rate(m:Move){
 const c=cardById(m.id),actor=a.allies.find(x=>x.id===m.id)!
 const target=b.allies.find(u=>u.cell===m.to)
 if(target||actor.cell===m.to){
 const after=step(d,m),r=after.s[d.active],foe=after.s[1-d.active]
 return (foe.will===0?100:0)+(b.will-foe.will)*2+b.ward-foe.ward+(r.will-a.will)*1.25+(r.ward-a.ward)*.8+2*(foe.bound.length-b.bound.length)+foe.exposed.length-b.exposed.length
 }
 const dist=(p:number)=>Math.min(...b.allies.map(u=>cellDistance(u.cell,p)))
 return (dist(actor.cell)-dist(m.to))*(a.hand.includes(m.id)?2:1)+(dist(m.to)<=cardRange(c)&&a.hand.includes(m.id)&&a.actions>1?2:0)
 }
 return moves(d).map(m=>({m,value:rate(m)+Math.random()*.4})).sort((x,y)=>y.value-x.value)[0]?.m
}
