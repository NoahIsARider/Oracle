import {Coin,Icon} from './Sigil';
import {useState,useEffect,useRef} from 'react'
import {cards,cardById} from './data'
import {talents,paths,arts,estates,arenas,art,aim,rounds,rival,strength,rhyme,blow,start,play,rune,route,toggleDeck,type Book,type Trial} from './loom'

import './loom.css'

function forecast(i:number,t:Trial){
 const n=t.played.length,s=t.signs[n]
 if(t.boss)return 'Resolve '+t.boss.hp+' · '+(3-t.boss.turn)+' plays left · Weakness: '+arts[t.signs[t.boss.turn]]
 switch(i){
 case 0:return 'Seal · '+new Set(t.played.map(art)).size+' of 6 arts'
 case 1:return arenas[Math.floor(n/2)]+' · '+t.power+' / '+rival(t)+' power · Counter: '+arts[s]
 case 2:return 'Omen · '+(t.answers[n]>=2?arts[(s+3*(t.answers[n]%2))%6]:arts[s]+' or '+arts[(s+3)%6])
 case 3:return 'Hull '+t.stores[0]+'/5 · '+(t.answers[n]?'Storm':'Calm')+' · Fair wind: '+arts[s]
 case 4:return estates.map((e,j)=>e+' '+t.stores[j]).join(' · ')+' — '+estates[s%3]+' at risk · Counter: '+arts[s]
 default:return n?'Rhyme: '+arts[rhyme(t.played[n-1])]+' · Opening: '+arts[art(t.played[0])]:'Choose an opening voice'
 }
}
function hint(i:number,t:Trial,id:string){
 if(t.boss)return '−'+blow(t,id)+' resolve'
 const n=t.played.length,a=art(id),s=t.signs[n],match=a===s
 switch(i){
 case 0:return '+'+rune(t,a)+' seal'
 case 1:return '+'+(strength(id)+(match?2:0))+' power'
 case 2:return t.answers[n]>=2&&a===(s+3*(t.answers[n]%2))%6?'Truth +3':match||a===(s+3)%6?'Predict':'Safe · +1'
 case 3:return match?'+3 leagues':a===1||a===2?'Repair +2':t.answers[n]?'+2 · −2 hull':'+2 leagues'
 case 4:return '+2 '+estates[a%3]+(match?' · Counter':'')
 default:return n===5?(a===art(t.played[0])?'Finale +3':'Final verse'):'Next: '+arts[rhyme(id)]
 }
}
type Props={book:Book,commit:(b:Book)=>boolean,image:(id:string)=>string,close:()=>void}
export function Loom({book:b,commit,image,close}:Props){
 const [page,show]=useState(-1)
 const [filter,setFilter]=useState('All')
 const dialog=useRef<HTMLDialogElement>(null)
 useEffect(()=>{const d=dialog.current!;d.showModal();return ()=>d.close()},[])
 const p=b.paths[page],t=p?.trial,path=paths[page]
 const guardian=path?.[4].split(' ')[p?.wins%4]
 const prize=path?.[4].split(' ').find(id=>!b.owned.includes(id))
 const go=(i:number)=>{show(i);dialog.current?.scrollTo(0,0)}
 const step=(id:string)=>{
   const next=play(b,page,id)
   if(next===b||!commit(next))return
   const result=next.paths[page].trial!
   if(result.ended||(!t?.boss&&result.boss))dialog.current?.scrollTo(0,0)
   chime(result.ended?result.boss?.hp===0?3:0:result.boss?2:1)
 }
 return <dialog className={t&&!t.ended?"loom in-trial":"loom"} data-path={page} ref={dialog} onCancel={close}>
 <header><button onClick={()=>page===-1?close():go(-1)}>← {page===-1?'Title':'Paths'}</button>
 <strong><Coin n={b.gold}/></strong>
 <button aria-pressed={page===6} onClick={()=>go(6)}>Tarot pack · {b.deck.length}</button>
 <button onClick={close}>Close</button></header>
 <main key={page}>{path&&<div className="echo-wall"><Vista i={page}/></div>}
 {page===-1?<><small>ORACLE　/　THE LOOM OF STARS</small>
 <h1>Six paths, one destiny</h1>
 <p>Play your tarot pack to challenge a guardian. Keep unplayed cards. Win to unlock path heroes, awaken cards and earn stardust. All paths share one collection.</p>
 <div className="paths">{paths.map(([name,title],i)=>{
 const x=b.paths[i],active=x.trial&&!x.trial.ended
 return <button key={name} onClick={()=>go(i)}>
 <Vista i={i}/><Medal i={i}/>
 <small>0{i+1}　·　<i title="Experience"><Icon name="xp"/>{x.xp}</i></small><b>{name}</b><span>{title}</span>
 <em>{active?'Resume · '+(x.trial?.boss?'Guardian':x.trial?.played.length+' / '+rounds(i)):<i title="Victories"><Icon name="crown"/>{x.wins}</i>}</em>
 </button>})}</div>
 <p>★ Awakened heroes grant 1 Ward on their first play each act. Changes to your pack apply to new Ascent and Descent runs.</p></>:
 page===6?<><small>{b.owned.length} / {cards.length} HEROES　·　{b.stars.length} AWAKENED</small>
 <h1>Tarot pack</h1><p>Keep at least 10 cards. Your pack supplies both campaigns and all careers. A hand already dealt stays in play. ★ grants 1 Ward on first use each act.</p>
 <nav>{['All','In pack','Locked',...arts].map(x=><button key={x} aria-pressed={filter===x} onClick={()=>setFilter(x)}>{x}</button>)}</nav>
 <div className="library">{cards.filter(c=>filter==='All'||filter===c.effect||(filter==='In pack'?b.deck.includes(c.id):filter==='Locked'&&!b.owned.includes(c.id))).sort((a,z)=>a.name.localeCompare(z.name)).map(c=>{
 const owned=b.owned.includes(c.id),inDeck=b.deck.includes(c.id)
 return <button key={c.id} title={c.description} aria-pressed={inDeck} disabled={owned?inDeck&&b.deck.length<=10:true} onClick={()=>commit(toggleDeck(b,c.id))}>
 <img src={image(c.id)} alt=""/><b>{b.stars.includes(c.id)?'★ ':''}{c.name}</b><small>{c.effect}</small><span>{owned?inDeck?'✓ In pack':'Add to pack':route(c.id)?.[0]??"Merchant"}</span></button>})}</div></>:
 <><small>{path[0]}　·　{p.xp} XP　·　{p.wins} VICTORIES　·　{p.perfect} PERFECT</small>
 <h1>{path[1]}</h1>
 {(!t||t.ended)?<div className="intro">{t?.prize||t?.awakened?<div className="prizes">{[t.prize,t.awakened].map((id,j)=>id&&<div key={j}><img src={image(id)} alt={cardById(id).name}/><small>{j?'★ Awakened':'New hero'}</small><b>{cardById(id).name}</b></div>)}</div>:<div className="portrait-loom"><Vista i={page}/><Medal i={page}/></div>}<section>
 {t?.ended&&<h2>{t.ended}</h2>}
 <h3>Guardian · {cardById(guardian).name}</h3><p>{path[3]}</p>
 <p>{prize?'Next hero · '+cardById(prize).name:b.owned.length===cards.length?'All heroes collected':'Path complete · Earn stardust and awaken heroes'}</p>
 <p>✦ {talents[page][0]} · {talents[page][1]} once per trial at 6 XP.</p>
 <p>Play one, draw one. Redraw replaces the entire hand. Win for 30+ stardust. Extra redraws at 12 and 36 XP.</p>
 {page===0&&p.perfect>0&&<p>Sixfold Seal learned · +1 redraw every trial.</p>}
 <button onClick={()=>commit(start(b,page))}>{t?'Play again':'Begin trial'}　✦</button></section></div>:
 <>
 <div className="tabletop" style={{backgroundImage:"url(./loom/"+page+".png)"}}>
 <article className="folio"><Medal i={page}/><h2>{path[1]}</h2><p>{t.boss?'Break '+cardById(guardian).name+'’s resolve in three plays. Base 2 · unused art +1 · hero played in the trial +1 · weakness +2.':path[3]}</p>
 </article><div className="reading-loom">
 <aside>
 {t.boss?<img src={image(guardian)} alt={cardById(guardian).name}/>:<Dial i={page} t={t}/>}
 <article className="ledger"><h3>{forecast(page,t)}</h3><small>Tier {t.tier+1} · {t.boss?cardById(guardian).name:t.played.length+' / '+rounds(page)+' plays'}</small>
 <h2>{t.boss?'Guardian':t.score+' / '+aim(page,t)+' '+['seal','wreaths','truth','leagues','support','verse'][page]}</h2>
 <span aria-live="polite">{t.last}</span></article></aside>
 <section>
 <div className="hand-loom" key={t.played.length+(t.boss?.turn??0)+":"+t.rerolls} data-count={t.hand.length}>{t.hand.map((id,j)=><button title={cardById(id).name+" · "+hint(page,t,id)} style={{rotate:(j-(t.hand.length-1)/2)*5+"deg",marginTop:Math.abs(j-(t.hand.length-1)/2)*1.6+"cqw"}} key={id} onClick={()=>step(id)}>
 <img src={image(id)} alt={cardById(id).name}/><b>{cardById(id).name}</b><small><Icon name={cardById(id).effect}/>{cardById(id).effect}</small><span>{hint(page,t,id)}</span></button>)}</div>
 {!t.boss&&<Plan i={page} t={t} step={step}/>}
 <nav>{!t.boss&&p.xp>=6&&<button disabled={t.invoked||(page===5&&!t.played.length)||(page===2&&(t.answers[t.played.length]>=2||!!(t.linked&&t.played.length%2)))||(page===0&&!b.deck.some(x=>![...t.played,...t.hand].map(art).includes(art(x))))} title={talents[page][1]} onClick={()=>step('talent')}>{talents[page][0]}</button>}<button className="redraw" title="Redraw hand" aria-label="Redraw hand" disabled={!t.rerolls} onClick={()=>step('shuffle')}><Icon name="redraw"/>{t.rerolls}</button>
 {page===2&&!t.boss&&<button disabled={!!(t.linked&&t.played.length%2)||!t.stores[1]||t.answers[t.played.length]>=2} onClick={()=>step('vision')}>Reveal · {t.stores[1]}</button>}</nav>
 </section></div></div></>}
 </>}
 </main></dialog>
}


function Vista({i}:{i:number}){
 return <div aria-hidden className="vista" style={{backgroundImage:'url(./loom/'+(i<3?'trials':'odyssey')+'.png)',backgroundPosition:(i%3)*50+'% center'}}/>
}
function Medal({i}:{i:number}){
 return <div aria-hidden className="medal" style={{backgroundPosition:(i%3)*50+'% '+(i<3?'0':'100')+'%'}}/>
}
function Dial({i,t}:{i:number,t:Trial}){
 const n=t.played.length
 const marks=i===1?arenas:i===4?estates:Array.from({length:6},(_,j)=>{
   if(i===3)return ['Port','Reef','Strait','Siren','Cape','Light'][j]
   const id=t.played[j]
   return id?arts[art(id)]:String(j+1)
 })
 const fraction=i===3?t.score/aim(i,t):i===4?Math.min(...t.stores)/5:n/rounds(i)
 return <div className="dial">
 <Medal i={i}/>
 <svg viewBox="0 0 100 100" aria-hidden>
 <circle cx="50" cy="50" r="47" stroke="#c4945966" strokeWidth=".4" fill="none"/>
 <circle cx="50" cy="50" r="47" transform="rotate(-90 50 50)" pathLength="100" strokeDasharray={Math.min(100,100*fraction)+' 100'} stroke="#ffde94" strokeWidth="1.3" fill="none"/>
 {i===3&&<g style={{transformOrigin:'center',transform:'rotate('+Math.min(300,300*fraction)+'deg)',transition:'transform .7s'}}>
 <path d="M44 3H56L53 7H47ZM50 2V-5L55 1H50" fill="#fff3be"/></g>}
 </svg>
 {marks.map((label,j)=>{
 const angle=2*Math.PI*j/marks.length
 const lit=i===1?t.trophies?.[j]:i===4?t.stores[j]>2:i===3?j<=5*fraction:j<n
 return <span key={j} className={lit?'lit':''} style={{left:50+44*Math.sin(angle)+'%',top:50-44*Math.cos(angle)+'%'}}>
 {i===1&&t.trophies?.[j]!==undefined&&(lit?'♛ ':'× ')}{arts.includes(label)?<i className={"stone "+label} title={label}><Icon name={label}/></i>:label}{i===4?' '+t.stores[j]:''}
 </span>})}
 </div>
}

let audio:AudioContext|undefined
function chime(level:number){
 if(!window.AudioContext)return
 const ctx=audio??=new AudioContext()
 const now=ctx.currentTime
 const notes=[[146,110],[392,587],[294,440,587],[392,494,587,784]][level]
 notes.forEach((hz,i)=>{
  const voice=ctx.createOscillator(),volume=ctx.createGain(),at=now+i*.083
  voice.frequency.value=hz
  volume.gain.setValueAtTime(0,at)
  volume.gain.linearRampToValueAtTime(.028,at+.012)
  volume.gain.exponentialRampToValueAtTime(.0001,at+.65)
  voice.connect(volume).connect(ctx.destination)
  voice.start(at);voice.stop(at+.7)
 })
}

function Plan({i,t,step}:{i:number,t:Trial,step:(id:string)=>void}){
 const n=t.played.length
 const next=t.signs[n+1]
 const gap=Math.max(...t.stores)-Math.min(...t.stores)
 return <div className="loom-plan">
 {i===0&&(n<3?'Opposite pairs · I–IV, II–V, III–VI':'Mirror · '+arts[(art(t.played[n-3])+3)%6])}
 {i===1&&<>{n<7?'Next counter · '+arts[next]:'Final bout'}{n<7&&<button disabled={!(n%2)||t.power<2||!!t.reserve} onClick={()=>step('reserve')}>{t.reserve?'Banked +2':'Bank 2'}</button>}</>}
 {i===2&&(t.linked?n%2?'Previous truth · '+(t.answers[n-1]%2?'right':'left'):'Next pair half · '+arts[next]+' / '+arts[(next+3)%6]:'Independent omens')}
 {i===3&&<>{n<5?'Next · '+(t.answers[n+1]?'Storm':'Calm')+' / '+arts[next]:'Last tide'}<button disabled={!!t.reserve||t.stores[0]<=2} onClick={()=>step('sail')}>Sprint +2</button></>}
 {i===4&&<>{n<5?'Next crisis · '+estates[next%3]:'Last decree'}<button disabled={!!t.reserve||gap<3} onClick={()=>step('exchange')}>Richest → Weakest</button></>}
 {i===5&&('Voices · '+(t.played.map(id=>cardById(id).name).join(' · ')||'None'))}
 </div>
}
