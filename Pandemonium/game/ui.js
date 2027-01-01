const root=document.querySelector('main'),key='pandemonium.book.1'
let s=JSON.parse(localStorage.getItem(key)||'null')||fresh(),page='home',route=0,n=0,focusId=0,mirror=false,seat=-1,d=0,notice='',deckScroll=0
const icon=i=>'<i class="icon" style="background-position:'+i%4*100/3+'% '+Math.floor(i/4)*100/3+'%"></i>'
const btn=(t,op,arg='',cl='',off=false,style='')=>`<button data-op="${op}" data-i="${arg}" class="${cl}" ${off?'disabled':''} style="${style}">${t}</button>`
const go=(label,p)=>btn(label,'go',p)
const has=i=>s.owned.includes(i)
const form=i=>s.forms.includes(i)
const completed=()=>Object.keys(s.choices).length
const progress=r=>seq(8).filter(i=>s.choices[i+r*8]!=null).length
const art=(i,v=false)=>{const a=v&&i<8?28+i:i;return `<i class="art" style="background-image:url(art/a${Math.floor(a/12)}.png);background-position:${a%4*100/3}% ${Math.floor(a%12/4)*50}%"></i>`}
const card=(i,v=false)=>`<span class="card">${art(i,v)}<img alt="" src="art/frame.png"><em style="font-size:${Math.min(7.7,92/names[i].length)}cqw">${names[i]}</em></span>`
const header=(title,p='home')=>`<header>${go('‹ '+(p==='home'?'Pandemonium':p),p)}<h2>${title}</h2><span>✦ ${s.coins} &nbsp; · &nbsp; ${s.owned.length} / 28</span></header>`
const bg=(type,i)=>{i=type===1?3:type===0?(i===3?2:1):[0,2,4,4][+i];return `<div class="scene" style="background-image:url(art/b0.png);background-size:202% ${[246,246,177,333,398][i]}%;background-position:${i===0||i===2?0:100}% ${[0,0,100,60,100][i]}%"></div>`}
const intro=['The Black Synod','The Book of Eden','The Price of a Name']
function home(){
 let stage=completed()===17?3:completed()>=12?2:completed()>=5?1:0
 return bg(0,stage)+`<section class="home"><small>✦　 O R A C L E 　✦</small><h1>Pandemonium</h1><div class="subtitle">The Price of a Name</div>
 ${[0,1].map(i=>btn(intro[i]+'<span>'+progress(i)+' / 8</span>','route',i)).join('')}
 ${completed()>=16?btn('The Last Name　✧','route',2):''}
 ${go('Six Orders <span>⚜</span>','paths')}${go('Companions · Cards <span>'+s.owned.length+'/28</span>','deck')}
 ${go('How to play','guide')}<footer>${notice||'✦ '+s.coins+'　 ·　 '+s.forms.length+' / 8 reflections'}</footer></section>`
}
const points=[[12,77],[32,66],[20,44],[41,27],[57,46],[49,74],[74,66],[84,26]]
function mapPage(){
 const step=progress(route),pts=route===2?[[50,49]]:points.map(([x,y])=>[route?100-x:x,y])
 const pos=pts[Math.min(step,pts.length-1)]
 const path=pts.map(([x,y],i)=>i?'C'+pts[i-1][0]+' '+y+' '+x+' '+pts[i-1][1]+' '+x+' '+y:'M'+x+' '+y).join(' ')
 return bg(1,route)+header(intro[route])+`<div class="map"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${path}" stroke="#952b1e" stroke-width=".55" fill="none" stroke-dasharray="1 .4"/></svg>
 ${pts.map(([x,y],i)=>btn((i<step?'✓':i+1)+'<label>'+story[8*route+i][0]+'</label>','chapter',8*route+i,'node '+(i===step?'now':''),i>step,'left:'+x+'%;top:'+y+'%')).join('')}</div>
 <aside>◆　${pos&&step===pts.length?'Chronicle complete · select a chapter to reread':'Select the glowing seal to continue'}　◆</aside>`
}
function chapter(){
 const [title,id,text,after,l,r]=story[n],done=n in s.choices,won=s.battle?.n===n&&s.battle.result==='Victory'
 const echo=n<16&&((n+8)%16 in s.choices)?story[(n+8)%16][3]:''
 return bg(2,route===0?0:3)+header(intro[route],'map')+`<div class="duo">${card(id,route>0&&id<8&&form(id))}<article><small>${names[id]}　✦　${n===16?'Epilogue':'Chapter '+(n%8+1)}</small><h2>${title}</h2>
 <p>“${text}”</p>${done||won?'<p>'+after+'</p>':echo?'<p>Across the veil · '+echo+'</p>':''}
 ${done?'<h3>'+story[n][4+s.choices[n]]+'</h3>'+(n===16?'<p>'+ending[s.choices[n]]+'</p>':'')+go('Return','map'):won?btn(l+' · ☽','finish',0)+btn(r+' · ♛','finish',1):'<p>'+missions[mode(n)]+(n===16?' · Clear both shores. Cross the veil after the first wave.':'')+'</p>'+btn(s.battle?.n===n?'Resume':'Enter the field','fight')}${notice}</article></div>`
}
function deck(){
 return bg(2,2)+header('The Black Synod')+`<section class="deck"><div class="strip">${s.team.map((id,i)=>btn(icon(id%6)+' '+names[id],'seat',i,i===seat?'on':'')).join('')}</div>
 <p>${seat<0?'Adam guards 2. Eve strikes +1 beyond the veil. Choose a seat to replace or swap. Click a portrait for details.':'Select another seat or a portrait below.'}　✦　${notice||'Each neighbour of the next crest grants +1 damage.'}</p>
 <div class="shelf">${names.map((_,i)=>btn(card(i)+(has(i)?form(i)?'☽ Awakened':'✦': '✦ 8'),'inspect',i,has(i)?'':'locked')).join('')}</div></section>`
}
let reverse=false
function details(){
 const i=focusId,k=i%6
 return bg(2,2)+header('The Book of Life','deck')+`<div class="duo">${reverse?'<img class="back" alt="Infernal seal" src="art/back.png">':card(i,mirror)}<article><div>${btn(reverse?'Portrait':'Card back','flip')}</div><small>${glyph[k]}　${classes[k]}　 +　${glyph[(k+1)%6]}</small><h2>${mirror?titles[i]:names[i]}</h2>
 <p>${[i===24?'Clay · Shield 2':'Command · Shield 1',i===25?'First Word · Heal 3, +1 power beyond the veil':'Succour · Restore 3 life','Charge · Leap three spaces','Nightfall · Gain 1 moon','Starlight · +1 damage beyond the veil','Bastion · Shield 3'][k]} · Power ${[3,2,5,2,2,4][k]} · Range ${[2,2,1,3,3,1][k]}</p>
 ${!has(i)?btn('Recruit · ✦ 8','buy',i,'',s.coins<8):s.team.includes(i)?'Seated':btn('Replace '+names[s.team[Math.max(0,seat)]],'replace',i)}
 ${i<8?'<p>'+titles[i]+' · Abyss +1 '+(k%2?'range':'power')+'</p>'+(form(i)?btn('Turn the card','mirror'):btn('Awaken · ✦ 6','wake',i,'',!has(i)||s.coins<6)):''}</article></div>`
}
function field(){
 const b=s.battle,id=b.party[0],a=ability(b,id,s)
 const terrain=b.v?['Mist','Thorns','Spring','Grove']:['Road','Keep','Well','Chapel']
 return bg(2,b.v)+header(b.v?'Beyond the Veil':'The Furnace','map')+`<div class="field"><article><h3>${missions[mode(n)]}</h3><p>Turn ${b.turn} / ${mode(n)===2?7:n===16?28:18}　♥ ${b.hp}　☽ ${b.moon}</p>
 ${b.result?'<h2>'+b.result+'</h2>'+btn(b.result==='Victory'?'Continue':'Try again',b.result==='Victory'?'chapter':'retry',n):btn('Cross the veil · ☽ 1','veil','','',!b.moon)}
  ${b.result||b.nextWave?'':b.rite?'<p>'+(b.judged?'Judgement · next strike +4':'Rite spent')+'</p>':'<div>'+btn('Confess · −3 ♥ +3 ☽','rite','confess','',b.hp<=3)+btn('Judge · −2 ☽ +4 ⚔','rite','judge','',b.moon<2)+'</div>'}
 <p>${b.n===16?'Seal both shores · '+b.seals.length+'/2<br>':''}${icon(6)} Blocked<br>${icon(7)} Enter to heal 2<br>${icon(8)} Cover absorbs 2<br>${icon(9)} Destination<br>Red · enemy health</p><small>${b.loss?'Last hit −'+b.loss:'Gold edges · legal targets'}</small></article>
 <div class="board">${cells.map(([x,y],i)=>{
 const e=b.foes.find(f=>f.p===i),l=land(b,i)
 return btn(e?icon(10)+'<strong>'+e.h+'</strong>':b.p===i?icon(id%6):b.loot.includes(i)?icon(9):l?icon(l+5):'·','act',i,'hex '+(e?'enemy':b.p===i?'self':b.loot.includes(i)?'goal':'t'+l),!!b.result||!valid(b,i,s),'left:'+(50+(x+y/2)*19)+'%;top:'+(50+y*18)+'%').replace('<button','<button title="'+terrain[l]+'"')
 }).join('')}</div>
 <section class="hand">${card(id,b.v&&form(id))}<h3>⚔ ${a.hit}　◎ ${a.range}　➤ ${a.move}</h3>
 ${b.party.slice(0,3).map((j,i)=>btn(icon(j%6)+' '+names[j],'choose',j,i?'':'on',!!b.result)).join('')}</section></div>
 <aside>${b.result||(b.nextWave?'Cross the veil to face the second wave.':null)||'Select one of three cards, then a lit hex to move, strike or hold. Adjacent foes attack after your action.'}</aside>`
}
function pathsPage(){
 return bg(2,3)+header('Six Orders')+`<div class="center"><div class="strip">${['Apprentice','Adept','Master'].map((x,i)=>btn(x+'　✦ '+(4+i*3),'difficulty',i,d===i?'on':'')).join('')}</div>
 <p>Win stars to recruit companions and awaken reflections. First victory in each calling earns a companion.</p>
 <div class="jobs">${paths.map((t,i)=>btn(card([5,1,21,9,12,26][i])+'<div><small>'+t+' · '+s.wins[i]+'</small><h3>'+games[i]+'</h3>'+(s.job?.k===i?'Resume trial':'Play　›')+'</div>','job',i)).join('')}</div>
 <p>${notice||'Each trial can be played again. Starting another replaces your unfinished trial.'}</p></div>`
}
function trial(){
 const j=s.job,{k,a,b,sel,hp,steps}=j
 const tile=(t,i,c='',off=false,sty='')=>btn(t,'play',i,'token '+c+(sel.includes(i)?' on':''),off,sty)
 const ring=(fn)=>'<div class="ring">'+seq(6).map(i=>tile(fn(i),i,k===1?'h'+a[i][1]:a[i]?'lit':'',false,'left:'+(50+38*Math.sin(i*Math.PI/3))+'%;top:'+(50-38*Math.cos(i*Math.PI/3))+'%')).join('')+'</div>'
 const mask=['♜','⚔','♞']
 let text='♥ '+hp,body=''
 if(j.result){text=j.result;body='<h2>'+notice+'</h2>'+btn('Play again','job',k)+go('Callings','paths')}
 else if(k===0){text='Score '+hp+' / '+(3+2*j.d)+'　 ·　 ♜ beats ♞　 ♞ beats ⚔　 ⚔ beats ♜'
 body='<h2>'+a.slice(steps).map((v,i)=>i?' · '+mask[v]:'「'+mask[v]+'」').join('')+'</h2><p>Your shields</p>'+b.map((v,i)=>tile(v<0?'–':mask[v],i,'',v<0)).join('')}
 else if(k===1){text=hp+' swaps';body=ring(i=>icon(a[i][0])+[' I',' II',' III'][a[i][1]])}
 else if(k===2){text+='　 Wave '+(steps+1)+' / '+(3+j.d)+'　 Stones '+j.left;body=a.map((v,i)=>tile(icon(11)+b[i]+'<br>'+icon(6)+v,i,'',!j.left)).join('')+'<p>'+btn('Stand firm','play',-1,'',!!j.left)+'</p>'}
 else if(k===3){text=hp+' attempts　 ·　 '+brew(j,sel)+' / '+j.target;body=a.map(([v,c],i)=>tile(icon(12+c)+v,i,'h'+c)).join('')+'<p>'+btn('Brew','play',-1,'',sel.length!==3)+'</p>'}
 else if(k===4){text=hp+' turns';body=ring(i=>a[i]?icon(4):icon(14))}
 else{body='<div class="memory" style="grid-template-columns:repeat('+a.length/2+',1fr);--pairs:'+a.length/2+'">'+a.map((v,i)=>tile(sel.includes(i)||j.done.includes(i)?card(v,a.indexOf(v)!==i):'<img class="back" alt="Reveal" src="art/back.png">',i,'',j.done.includes(i))).join('')+'</div>'}
 return header(games[k],'paths')+'<div class="center trial"><p>'+rules[k]+'</p><h3>'+text+'</h3><div class="mat" style="--table:'+k%2*100+'% '+Math.floor(k/2)*50+'%"><div>'+body+'</div></div></div>'
}
function guide(){return bg(2,2)+header('The Black Ledger')+`<article class="guide"><h3>Two shores, one story</h3>
<p>Begin with either map. Follow the golden seal. Clearing both opens the last crossing. Each chapter grants 4 stars and a choice. Moon choices replenish moonlight, crown choices add life in future battles. Choices are permanent.</p>
<h3>The Sacrament</h3><p>Once per battle, confess to trade three life for three moonlight, or invoke judgement for two moonlight. Your next attack deals four extra damage.</p><h3>Six seats</h3><p>Adam guards 2. Eve strikes +1 beyond the veil. Choose a seat in Cards and exchange it with a portrait. Each turn pick one of the first three companions. The chosen card goes to the back after your action. A gold hex lets you attack an enemy, move to a destination or hold your tile. Only one action per turn.</p>
<p>⚔ attack power　◎ range　➤ movement. All three apply to your shared crown. Adjacent enemies strike, others advance one step. A spring heals on entry. Use the veil to change terrain without spending a turn. Awakened heroes transform on the far shore.</p>
<h3>Six callings</h3><p>Try the independent trials for more stars. No energy costs or timers. Your current trial and both battles save automatically on this device.</p></article>`}
function draw(){
 const views={home,map:mapPage,chapter,field,deck,details,paths:pathsPage,trial,guide}
 root.className=['home','map'].includes(page)?page:'view-'+page
 const symbols={'♛':0,'✿':1,'⚔':2,'♞':3,'✧':4,'♜':5,'✦':4,'⚜':0,'♥':15,'☽':14,'◆':4,'➤':11,'◎':8,'☀':4}
 root.innerHTML=views[page]().replace(/[♛✿⚔♞✧♜✦⚜♥☽◆➤◎☀]/gu,t=>icon(symbols[t]))
 if(page==='deck')document.querySelector('.shelf').scrollTop=deckScroll
 try{localStorage.setItem(key,JSON.stringify(s))}catch{root.insertAdjacentHTML('beforeend','<aside>Save failed · storage unavailable</aside>')}
}
root.onclick=e=>{
 const el=e.target.closest('button');if(!el||el.disabled)return
 const {op,i}=el.dataset,x=Number(i)
 notice=''
 if(page==='deck')deckScroll=document.querySelector('.shelf').scrollTop
 switch(op){
 case 'go':page=i;break
 case 'route':route=x;page='map';break
 case 'chapter':n=x;page='chapter';if(s.battles?.[n]){s.battle=s.battles[n];if(!(n in s.choices)&&s.battle.result!=='Victory')page='field'}else s.battle=null;break
 case 'retry':case 'fight':s.battle=battle(n,s);page='field';break
 case 'rite':rite(s.battle,i);break
 case 'veil':cross(s.battle);break
 case 'choose':choose(s.battle,x);break
 case 'act':act(s.battle,x,s);break
 case 'finish':
 if(!(n in s.choices)){s.choices[n]=x;s.coins+=4;delete s.battles[n];s.battle=null;notice='　+4 ✦'}
 break
 case 'seat':if(seat<0)seat=x;else{[s.team[seat],s.team[x]]=[s.team[x],s.team[seat]];seat=-1}break
 case 'flip':reverse=!reverse;break
 case 'inspect':reverse=false;focusId=x;mirror=false;page='details';break
 case 'replace':s.team[Math.max(0,seat)]=x;seat=-1;page='deck';break
 case 'buy':if(!has(x)&&s.coins>=8){s.coins-=8;s.owned.push(x)}break
 case 'wake':if(has(x)&&!form(x)&&s.coins>=6){s.coins-=6;s.forms.push(x);mirror=true}break
 case 'mirror':mirror=!mirror;break
 case 'difficulty':d=x;break
 case 'job':if(s.job?.k!==x||s.job.result)s.job=job(x,d);page='trial';break
 case 'play':{
 const j=s.job
 if(j.result)return
 play(j,x)
 if(j.result==='Victory'){
 let reward=4+3*j.d,id=12+j.k
 if(!s.wins[j.k]++&&!has(id)){s.owned.push(id);notice=names[id]+' joins · '}
 s.coins+=reward;notice+='+'+reward+' ✦'
 }
 break}
 }
 if(page==='field'){s.battles??={};s.battles[n]=s.battle}
 draw()
}
draw()

