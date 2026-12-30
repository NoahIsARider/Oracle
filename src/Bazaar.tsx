import {useState} from 'react'
import {skins,seriesOf,exclusive,lookup,grade} from './Dream'
import {rotating} from './covers'
import {Coin,Pearl} from './Sigil'
import {merchantHeroes as heroes,drawSkin,price,costume,buy,type Book} from './loom'
import {testing} from './profile'
import './bazaar.css'

const pool=skins.filter(exclusive)
const regular=skins.filter(f=>!exclusive(f))
export function Bazaar({b,commit,image}:{b:Book,commit:(next:Book)=>boolean,image:(id:string)=>string}){
 const [tab,T]=useState(0),[page,P]=useState(0),[result,R]=useState(''),[query,Q]=useState('')
 const [receipt,report]=useState('')
 const items=tab===0?heroes.map(id=>({id,image:image(id),series:lookup(id).name})):
 (tab===1?regular:pool).map(f=>({...f,series:seriesOf.get(f)!}))
 const matches=items.filter(x=>(lookup(x.id).name+' '+x.series+' '+('film' in x?x.film:'')).toLowerCase().includes(query.toLowerCase()))
 const pages=Math.max(1,Math.ceil(matches.length/4))
 function draw(){
  if(b.pearls<50)return
  const roll=drawSkin(b,pool.map(x=>x.image),testing)
  if(!roll)return
  const f=pool.find(x=>x.image===roll.image)!
  const {duplicate}=roll
  if(commit(roll.next)){
   report(lookup(f.id).name+" · "+seriesOf.get(f)+(duplicate?" · Duplicate +20":" · New"));Q('');P(Math.floor(pool.indexOf(f)/4));R(f.image)
  }
 }
 return <section className="stall">
 <nav>{['Heroes','Skins','Draw'].map((x,i)=><button key={x} aria-pressed={tab===i} onClick={()=>{T(i);P(0);R('');Q('')}}>{x}</button>)}</nav>
 <div>{tab===2?testing||pool.every(f=>b.skins.includes(f.image))?'Collection complete · duplicates return 20':'Equal odds · 1 / '+pool.length+' · Duplicate +20 · New within '+(3-(b.duplicates??0))+' draws':<input placeholder={tab?'Search by series or hero':'Search heroes'} value={query} onChange={e=>{Q(e.target.value);P(0)}}/>}</div>
 <div className="goods">{matches.slice(page*4,page*4+4).map(x=>{
 const owned=testing||(tab?b.skins.includes(x.image):b.owned.includes(x.id))
 return <article key={x.image} className={result===x.image?'won':''}><img src={x.image} title={'film' in x?String(x.film):lookup(x.id).name}/>
 {tab?lookup(x.id).name+' · ':''}{x.series}
 {!!tab&&grade(x.series)&&<small>{grade(x.series)}{rotating(x.image)?' · 3 forms':''}</small>}
 {tab!==2&&<button disabled={owned||(tab?b.pearls<costume:b.gold<price)} onClick={()=>commit(buy(b,tab?x.image:x.id,!!tab))}>{owned?'Owned':tab?<Pearl n={costume}/>:<Coin n={price}/>}</button>}</article>
 })}</div>
 <footer>{tab===2&&result&&receipt} <button disabled={!page} onClick={()=>P(page-1)}>‹</button> {page+1} / {pages} <button disabled={page+1>=pages} onClick={()=>P(page+1)}>›</button>
 {tab===2&&<button disabled={b.pearls<50} onClick={draw}>Draw <Pearl n={50}/></button>}</footer>
 </section>
}
