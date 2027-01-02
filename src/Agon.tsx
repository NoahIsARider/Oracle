import {useEffect,useState} from 'react'
import {duel,step,moves,bot,recruit,type Duel} from './duel'
import {cardById} from './data'
import {cardImage,cardRange} from './game'
import {cover} from './covers'
import './agon.css'
const key='oracle.agon.1'
function resume():Duel{
 try{return JSON.parse(localStorage.getItem(key)||'null')||duel()}catch{return duel()}
}
export function Agon({exit,worn}:{exit:()=>void,worn:Record<string,string>}){
 const [d,set]=useState(resume),[pick,select]=useState(''),[help,toggle]=useState(false)
 const [a,b]=d.s,over=d.score.includes(2),draft=!!d.offers.length
 const options=moves(d).filter(m=>m.id===pick)
 const c=pick?cardById(pick):null
 const face=(id:string)=>cover(worn[id]||cardImage(id),a.editions?.[id])
 useEffect(()=>{
 localStorage.setItem(key,JSON.stringify(d))
 if(!d.active||over||draft||help)return
 const timer=setTimeout(()=>set(step(d,bot(d))),1050)
 return ()=>clearTimeout(timer)
 },[d,help,draft,over])
 function click(to:number){
 const m=options.find(x=>x.to===to)
 if(m){set(step(d,m));select('')}
 else select(a.allies.find(u=>u.cell===to)?.id||'')
 }
 const status=(i:number)=>{
 const t=d.s[i]
 return <div className={'agStats s'+i}><strong>{i?'Rival':'You'}　{d.score[i]} / 2</strong>
 <meter min="0" max="26" value={t.will}/><div>Will {t.will}　Ward {t.ward}　Thread {t.thread}</div></div>
 }
 return <div className="agon">
 <div className="agNav"><button onClick={exit}>‹ Title · Save</button><button onClick={()=>toggle(true)}>Rules</button></div>
 {status(0)}{status(1)}

 <div className="agBoard">{Array.from({length:20},(_,i)=>{
 const u=a.allies.find(x=>x.cell===i),v=b.allies.find(x=>x.cell===i),id=(u||v)?.id
 const side=u?a:b
 return <button key={i} disabled={!!d.active} onClick={()=>click(i)} title={id?cardById(id).description:''} className={(u?'mine':v?'theirs':'')+(options.some(m=>m.to===i)?' legal':'')+(id===pick?' chosen':'')}>
 {id&&<><img src={u?face(id):cardImage(id)}/><span>{side.bound.includes(id)?'Bound · ':side.exposed.includes(id)?'Exposed · ':''}{cardById(id).name}</span></>}
 </button>
 })}</div>
<div className="agPair"> <div className="agTurn">AGŌN　·　{over?'Final':draft?'Interlude':'Game '+(1+d.score[0]+d.score[1])}　·　{d.active?'Rival':'You'}　{!over&&!draft&&d.s[d.active].actions+' AP'}</div> <div className="agNote">{d.active?'Rival is playing…':pick?a.bound.includes(pick)?'Bound · choose another hero':'Gold · move, attack or cast on self':'Choose a card or a turquoise portrait to move'}{d.ply>12?'　Burn −'+(d.ply-12):''}</div></div>
 <div className="agInfo">{c?<><strong>{c.ability} · Range {cardRange(c)}</strong><p>{c.description}</p>{!a.hand.includes(pick)||a.spent.includes(pick)?'Move only':''}</>:<><strong>First to two wins</strong><p>Break their shared Will. Pick one new ally between games.</p></>}</div>
 <div className="agHand">{a.hand.map(id=><button key={id} className={pick===id?'chosen':''} disabled={!!d.active||a.spent.includes(id)||a.bound.includes(id)} title={cardById(id).description} onClick={()=>select(id)}><img src={face(id)}/></button>)}</div>
 <div className="agHistory">{d.log.map((line,i)=><div key={i}>{line}</div>)}<button disabled={!!d.active} onClick={()=>{select('');set(step(d))}}>End turn</button></div>
 {(draft||over||help)&&<div className="agModal"><section>
 {help?<><h2>Agōn · Duel of Fates</h2><p>Each side draws four random heroes. Reduce the other side’s shared Will to zero. The opener gets one action, then two per turn. The loser opens the next game.</p><p>Choose a card and click a highlighted enemy. Support can also target itself. Each hero casts once per turn. Select a turquoise unit to move one space for one action. Bound units lose their next turn.</p><p>Ward absorbs damage up to 10. After twelve turns, escalating burn bypasses Ward. If a finishing strike also triggers lethal burn, the striker wins.</p><button onClick={()=>toggle(false)}>Return</button></>:<>
 <h2>{d.active?'Victory':'Defeat'}　{d.score.join(' · ')}</h2>
 {over?<button onClick={()=>{select('');set(duel())}}>New match</button>:<><p>Choose one ally for the next game. Your rival drafts one too.</p><div className="agOffers">{d.offers[0].map(id=><button key={id} onClick={()=>{select('');set(recruit(d,id))}}><img src={face(id)}/><strong>{cardById(id).name}</strong>{cardById(id).description}</button>)}</div></>}
 <button onClick={exit}>Title</button></>}
 </section></div>}
 </div>
}
