import {cover} from './covers'
import {Artifact} from './Artifact'
import {Coin,Icon,Pearl} from './Sigil';
import {useState,useEffect,useRef} from 'react'
import {cards,cardById} from './data'
import {lastThreadSteps,revealMoirai,talents,paths,arts,estates,arenas,art,aim,rounds,rival,strength,rhyme,blow,start,play,claim,milestones,boons,events,coins,moons,rune,route,toggleDeck,type Book,type Trial} from './loom'

import './loom.css'

function forecast(i:number,t:Trial){
 const n=t.played.length,s=t.signs[n]
 if(t.boss)return 'Resolve '+t.boss.hp+' · '+(3+Number(t.boon===5)-t.boss.turn)+' plays left · Weakness: '+arts[t.signs[t.boss.turn]]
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
 case 1:return '+'+(strength(id)+(match?2:0)+Number(t.variant===2&&n%2===1&&art(t.played[n-1])!==a))+' power'
 case 2:return t.answers[n]>=2&&a===(s+3*(t.answers[n]%2))%6?'Truth +3':match||a===(s+3)%6?'Predict':'Safe · +1'
 case 3:return !match&&(a===1||a===2)?t.variant===2?'Repair +2 · Sail 1':'Repair +2':'+'+((match?3:2)+Number(t.variant===t.answers[n]))+(!match&&t.answers[n]?' · −2 hull':' leagues')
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
 const [level,setLevel]=useState(0)
 const tier=t&&!t.ended?t.tier:level
 const steps=lastThreadSteps(b)
 const revealed=b.owned.includes('moirai')
 const canReveal=!revealed&&steps.every(x=>x.done)
 const goals=milestones(b)
 const ready=goals.filter(m=>m.count>=m.goal&&!b.claimed?.includes(m.id)).length
 const guardian=path?.[4].split(' ')[tier]
 const prize=guardian&&!b.owned.includes(guardian)?guardian:null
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
 <strong><Coin n={b.gold}/>　<Pearl n={b.pearls}/></strong>
 <button onClick={()=>go(10)} className={canReveal?"thread-ready":""}>✧ The Last Thread{canReveal?" · Reveal":""}</button>
 <button onClick={()=>go(9)}>Achievements{ready?' · '+ready:''}</button>
 <button aria-pressed={page===6} onClick={()=>go(6)}>Tarot pack · {b.deck.length}</button>
 <button onClick={close}>Close</button></header>
 <main key={page}>{path&&<div className="echo-wall"><Vista i={page}/></div>}
 {page===10?<section className="last-thread">
 <button className="thread-card" aria-label={revealed?'Moirai revealed':'Turn the last card'} disabled={!canReveal}
  onClick={()=>{if(commit(revealMoirai(b)))chime(3)}}>
  <img key={String(revealed)} className={revealed?'thread-face':''} src={revealed?image('moirai'):'./cards/oracle-thread-card-back.png'} alt=""/>
 </button>
 <div aria-live="polite"><small>ORACLE　/　THE LAST THREAD</small>
 <h1>{revealed?'Moirai':'The final card'}</h1>
 {revealed?<><p><em>“{cardById('moirai').fate}”</em></p>
 <h2>{cardById('moirai').ability}</h2><p>{cardById('moirai').description}</p>
 <button onClick={()=>go(6)}>View tarot pack</button></>:<>
 <p>Finish both stories and defeat each guardian on Mythic. The victories can come in any order.</p>
 <ul>{steps.map(({name,done})=><li key={name} className={done?'woven':''}>{done?'✓':'○'}　{name}</li>)}</ul>
 <strong>{canReveal?'Turn the card to welcome the Fates into your pack.':steps.filter(x=>x.done).length+' / 8 threads woven'}</strong></>}
 </div></section>:page===9?<><small>THE LOOM　·　{goals.filter(m=>m.count>=m.goal).length} / {goals.length}</small><h1>Achievements</h1>
 <div className="accolades">{goals.map(m=><button key={m.id} disabled={m.count<m.goal||b.claimed?.includes(m.id)} onClick={()=>commit(claim(b,m.id))}>
 <Artifact id={m.icon}/><b>{m.title}</b><span>{Math.min(m.goal,m.count)} / {m.goal} {m.label}</span>
 <progress max={m.goal} value={m.count}/><div>{b.claimed?.includes(m.id)?'✓ Claimed':<>{m.count>=m.goal?'Claim ':''}<Pearl n={m.reward}/></>}</div>
 </button>)}</div></>:page===-1?<><small>ORACLE　/　THE LOOM OF STARS</small>
 <h1>Six paths, one destiny</h1>
 <p>Play your tarot pack to challenge a guardian. Keep unplayed cards. Each difficulty unlocks a different hero. Replay for stardust and pearls. All paths share one collection.</p>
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
 <img src={image(c.id)} alt=""/><b>{b.stars.includes(c.id)?'★ ':''}{c.name}</b><small>{c.effect}</small><span>{owned?inDeck?'✓ In pack':'Add to pack':c.id==="moirai"?"The Last Thread":route(c.id)?.[0]??"Merchant"}</span></button>})}</div></>:
 <><small>{path[0]}　·　{p.xp} XP　·　{p.wins} VICTORIES　·　{p.perfect} PERFECT</small>
 <h1>{path[1]}</h1>
 {(!t||t.ended)?<div className="intro">{t?.prize||t?.awakened?<div className="prizes">{[t.prize,t.awakened].map((id,j)=>id&&<div key={j}><img src={image(id)} alt={cardById(id).name}/><small>{j?'★ Awakened':'New hero'}</small><b>{cardById(id).name}</b></div>)}</div>:<div className="portrait-loom"><Vista i={page}/><Medal i={page}/></div>}<section>
 {t?.ended&&<h2>{t.ended}</h2>}
 <nav>{['Apprentice','Adept','Master','Mythic'].map((x,j)=><button key={x} aria-pressed={j===level} onClick={()=>setLevel(j)}>{x}</button>)}</nav>
 <Coin n={coins[level]}/>　<Pearl n={moons[level]}/>
 <h3>Guardian · {cardById(guardian).name}</h3><p>{path[3]}</p>
 <p>{prize?'Victory unlocks · '+cardById(prize).name:b.owned.length===cards.length?'All heroes collected':'Hero owned · Repeat for both currencies'}</p>
 <p>✦ {talents[page][0]} · {talents[page][1]} once per trial at 6 XP.</p>
 <p>Play one, draw one. Redraw replaces the entire hand. Win for 30+ stardust. Extra redraws at 12 and 36 XP.</p>
 {page===0&&p.perfect>0&&<p>Sixfold Seal learned · +1 redraw every trial.</p>}
 <button onClick={()=>commit(start(b,page,level))}>{t?'Play again':'Begin trial'}　✦</button></section></div>:
 <>
 <div className="tabletop" style={{backgroundImage:"url(./loom/"+page+".png)"}}>
 <article className="folio"><Field i={page} t={t}/><h2>{path[1]}</h2><p>{t.boss?'Break '+cardById(guardian).name+'’s resolve before turns run out. Base 2 · unused art +1 · hero played in the trial +1 · weakness +2.':path[3]}</p>
 </article><div className="reading-loom">
 <aside>
 {t.boss?<img src={image(guardian)} alt={cardById(guardian).name}/>:<Dial i={page} t={t}/>}
 <article className="ledger"><h3>{forecast(page,t)}</h3><small>Tier {t.tier+1} · {t.boss?cardById(guardian).name:t.played.length+' / '+rounds(page)+' plays'}</small>
 <h2>{t.boss?'Guardian':t.score+' / '+aim(page,t)+' '+['seal','wreaths','truth','leagues','support','verse'][page]}</h2>
 <span aria-live="polite">{t.last}</span></article></aside>
 <section>
 {t.offers&&t.boon===undefined&&!t.played.length&&<div className="blessing"><h2>{events[page][t.variant??0]}</h2>Choose a blessing{t.offers.map(k=><button key={k} onClick={()=>step("boon:"+k)}><Artifact id={[13,4,24,3,9,7][k]}/>{boons[k]}</button>)}</div>}
 <div inert={!!t.offers&&t.boon===undefined&&!t.played.length} className="hand-loom" key={t.played.length+(t.boss?.turn??0)+":"+t.rerolls} data-count={t.hand.length}>{t.hand.map((id,j)=><button title={cardById(id).name+" · "+hint(page,t,id)} style={{rotate:(j-(t.hand.length-1)/2)*5+"deg",marginTop:Math.abs(j-(t.hand.length-1)/2)*1.6+"cqw"}} key={id} onClick={()=>step(id)}>
 <img src={cover(image(id),t.editions?.[id])} alt={cardById(id).name}/><b>{cardById(id).name}</b><small><Icon name={cardById(id).effect}/>{cardById(id).effect}</small><span>{hint(page,t,id)}</span></button>)}</div>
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
 if(i!==0)return <Arena i={i} t={t}/>
 const marks=Array.from({length:6},(_,j)=>{
   const id=t.played[j]
   return id?arts[art(id)]:String(j+1)
 })
 const fraction=n/6
 return <div className="dial">
 <Medal i={i}/>
 <svg viewBox="0 0 100 100" aria-hidden>
 <circle cx="50" cy="50" r="47" stroke="#c4945966" strokeWidth=".4" fill="none"/>
 <circle cx="50" cy="50" r="47" transform="rotate(-90 50 50)" pathLength="100" strokeDasharray={Math.min(100,100*fraction)+' 100'} stroke="#ffde94" strokeWidth="1.3" fill="none"/>

 </svg>
 {marks.map((label,j)=>{
 const angle=2*Math.PI*j/marks.length
 const lit=j<n
 return <span key={j} className={lit?'lit':''} style={{left:50+44*Math.sin(angle)+'%',top:50-44*Math.cos(angle)+'%'}}>
 {arts.includes(label)?<i className={"stone "+label} title={label}><Icon name={label}/></i>:label}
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
 return <div className="loom-plan">{t.variant!==undefined&&<div>{events[i][t.variant]}<br/>{boons[t.boon??-1]}</div>}
 {i===0&&(t.variant?'Use the seal bonus':n<3?'Opposite pairs · I–IV, II–V, III–VI':'Mirror · '+arts[(art(t.played[n-3])+3)%6])}
 {i===1&&<>{n<7?'Next counter · '+arts[next]:'Final bout'}{n<7&&<button disabled={!(n%2)||t.power<2||!!t.reserve} onClick={()=>step('reserve')}>{t.reserve?'Banked +2':'Bank 2'}</button>}</>}
 {i===2&&(t.linked?n%2?'Previous truth · '+(t.answers[n-1]%2?'right':'left'):'Next pair half · '+arts[next]+' / '+arts[(next+3)%6]:'Independent omens')}
 {i===3&&<>{n<5?'Next · '+(t.answers[n+1]?'Storm':'Calm')+' / '+arts[next]:'Last tide'}<button disabled={!!t.reserve||t.stores[0]<=2} onClick={()=>step('sail')}>Sprint +2</button></>}
 {i===4&&<>{n<5?'Next crisis · '+estates[next%3]:'Last decree'}<button disabled={!!t.reserve||gap<3} onClick={()=>step('exchange')}>Richest → Weakest</button></>}
 {i===5&&('Voices · '+(t.played.map(id=>cardById(id).name).join(' · ')||'None'))}
 </div>
}

function Field({i,t}:{i:number,t:Trial}){
 const n=t.played.length
 if(t.boss)return <div className="field-art">{Array.from({length:3+Number(t.boon===5)},(_,j)=><div key={j} className={j<t.boss!.turn?'spent':j===t.boss!.turn?'ready':''}><Artifact id={i*4+j}/>{arts[t.signs[j]]}</div>)}</div>
 const labels=[
 [new Set(t.played.map(art)).size+'/6',t.rerolls],
 arenas.map((_,j)=>t.trophies?.[j]===true?'✓':t.trophies?.[j]===false?'×':rival({...t,played:Array(2*j).fill("")})),
 [arts[t.signs[n]],arts[(t.signs[n]+3)%6],t.stores[1]],
 [t.score+'/'+aim(i,t),arts[t.signs[n]],t.stores[0]+'/5'],
 estates.map((x,j)=>x+' '+t.stores[j]),
 [n?arts[art(t.played[0])]:'Opening',n?arts[rhyme(t.played[n-1])]:'Rhyme',new Set(t.played).size]
 ][i]
 return <div className="field-art">{labels.map((x,j)=><div key={j} className={(i===1&&Math.floor(n/2)===j)||(i===4&&t.signs[n]%3===j)?'ready':''}><Artifact id={i*4+j}/>{x}</div>)}</div>
}

function Arena({i,t}:{i:number,t:Trial}){
 const n=t.played.length
 const hero=(id:string)=><img src={'./cards/'+id+'.png'} alt={cardById(id).name}/>
 const song=i===5
 const sigil=(a:number)=><Icon name={arts[a] as Parameters<typeof Icon>[0]['name']}/>
 return <div className={'visual-board board'+i}>
 {i===1&&<><div className="versus">{n%2?hero(t.played[n-1]):<Artifact id={4}/>}<b>{t.power} ⚔ {rival(t)}</b><Artifact id={5}/></div>
 <div>{arenas.map((name,j)=><div key={name} className={j===Math.floor(n/2)?'focus-gold':''}><Artifact id={t.trophies?.[j]?7:6}/><b>{t.trophies?.[j]===false?'×':name}</b></div>)}</div></>}
 {i===2&&<><div>{[0,1].map(k=><div key={k} className={t.answers[n]>=2&&t.answers[n]%2===k?'focus-gold':''}><Artifact id={8+k}/><b>{sigil((t.signs[n]+k*3)%6)}</b></div>)}</div>
 <div>{t.signs.slice(0,6).map((_,j)=><b key={j} className={j===n?'focus-gold':''}>{j<n?(t.answers[j]%2?'▶':'◀'):'◇'}</b>)}</div></>}
 {i===3&&<><div className="passage"><i style={{left:Math.min(83,83*t.score/aim(i,t))+'%'}}><Artifact id={12}/></i><Artifact id={31}/></div>
 <div>{t.answers.slice(0,6).map((v,j)=><b key={j} className={j===n?'focus-gold':''}>{j<n?'✓':v?'ϟ':'☀'}</b>)}</div>
 <div>{'◆'.repeat(Math.max(0,t.stores[0]))}　{'◇'.repeat(5-t.stores[0])}</div></>}
 {i===4&&<div>{estates.map((name,j)=><div key={name} className={t.signs[n]%3===j?'focus-gold':''}><Artifact id={[4,17,10][j]}/><b>{name}</b><meter max={Math.max(10,...t.stores)} value={t.stores[j]}/><b>{t.stores[j]}</b></div>)}</div>}
 {song&&<><Artifact id={20}/><div>{Array.from({length:6},(_,j)=><div key={j} className={j===n?'focus-gold':''}>{j<n?hero(t.played[j]):'♪'}<b>{j<n?sigil(art(t.played[j])):'·'}</b></div>)}</div></>}
 </div>
}
