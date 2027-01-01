const rand=n=>Math.floor(Math.random()*n)
function shuffle(a){a=a.slice();for(let i=a.length-1;i;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const seq=n=>Array.from({length:n},(_,i)=>i)
const fresh=()=>({owned:[0,1,2,3,4,5,24,25],team:[0,1,2,3,4,5],coins:0,choices:{},wins:[0,0,0,0,0,0],forms:[],battle:null,job:null})
const cells=[]
for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)if(Math.abs(x+y)<=2)cells.push([x,y])
function dist(a,b){const [x,y]=cells[a],[u,v]=cells[b];return Math.max(Math.abs(x-u),Math.abs(y-v),Math.abs(x+y-u-v))}
const near=(a,b)=>dist(a,b)===1
const classes=['Crown','Rose','Lance','Raven','Star','Oak']
const glyph=['♛','✿','⚔','♞','✧','♜']
const missions=['Break their line','Reach the gold haven','Guard the crossing','Gather both relics']
const mode=n=>n===16?0:n%4
function battle(n,s){
 const rank=n===16?4:Math.floor(n%8/2),v=+(n>=8&&n<16)
 const votes=Object.values(s.choices),crowns=votes.filter(Boolean).length;return {n,v,seals:[],hp:12+Math.min(6,crowns)+(n===16?6:0),p:7,moon:4+Math.min(5,votes.length-crowns),turn:1,selected:0,party:s.team.slice(),foes:[2,11,18,6].slice(0,2+ +(rank>=1)+ +(rank>=3)).map((p,i)=>({p,h:3+rank+(i===0?1:0),power:i===0&&rank>1?2:1})),terrain:shuffle([1,4,5,8,9,10,13,14,17]),loot:mode(n)===3?[0,16]:mode(n)===1?[15]:[],guard:0}
}
function land(b,p,v=b.v){let i=b.terrain.indexOf(p);if(i<0)return 0;return [1,1,2,2,3,3,0,0,0][(i+v*4)%9]}
function ability(b,id,s){
 const k=id%6,asc=b.v&&s.forms.includes(id)
 const bonus=+(b.party[1]%6===(k+1)%6)+ +(b.party[5]%6===(k+1)%6)
 return {range:[2,2,1,3,3,1][k]+ +(asc&&k%2),move:k===2?3:1,hit:+(id===25&&b.v)+[3,2,5,2,2,4][k]+bonus+ +(asc&&!(k%2))+ +(b.v&&k===4)+ +(id===5&&b.turn%2===1),heal:k===1?3:0,guard:id===24?2:k===5?3:k===0?1:0,moon:k===3?1:0}
}
function valid(b,p,s){
 const a=ability(b,b.party[0],s)
 if(b.foes.some(e=>e.p===p))return dist(p,b.p)<=a.range
 return p===b.p||(land(b,p)!==1&&dist(p,b.p)<=a.move)
}
function act(b,p,s){
 if(b.result||b.nextWave||!valid(b,p,s))return
 const id=b.party.shift();b.party.push(id)
 const a=ability({...b,party:[id,...b.party.slice(0,-1)]},id,s)
 b.moon+=a.moon
 b.hp+=a.heal
 let enemy=b.foes.find(e=>e.p===p)
 if(enemy){enemy.h-=a.hit+(b.judged?4:0);b.judged=false;b.foes=b.foes.filter(e=>e.h>0)}
 else{if(p!==b.p&&land(b,p)===2)b.hp+=2;b.p=p;b.loot=b.loot.filter(t=>t!==p)}
 let shield=a.guard+(land(b,b.p)===3?2:0)+(p===b.p&&!enemy&&p===b.last?1:0)
 b.last=b.p
 if(b.n===16&&!b.foes.length&&!b.seals.includes(b.v)){
 b.seals.push(b.v)
 if(b.seals.length===1){b.moon++;b.nextWave=true;b.turn++;return}
}
if(mode(b.n)===0&&!b.foes.length||[1,3].includes(mode(b.n))&&!b.loot.length){b.result='Victory';return}
 let loss=0
 for(const e of b.foes){
 if(near(e.p,b.p)){loss+=e.power;continue}
 let next=seq(19).filter(q=>near(e.p,q)&&land(b,q)!==1&&q!==b.p&&!b.foes.some(f=>f.p===q)).sort((x,y)=>dist(x,b.p)-dist(y,b.p))[0]
 if(next!==undefined)e.p=next
 }
 b.loss=Math.max(0,loss-shield);b.hp-=b.loss
 if(b.hp<=0)b.result='Defeat'
 else if(mode(b.n)===2&&b.turn>=7)b.result='Victory'
 else if(b.turn>=(b.n===16?28:18))b.result='Defeat'
 b.turn++
}
function choose(b,id){let i=b.party.indexOf(id);if(i>=0&&i<3)b.party=[id,...b.party.filter(x=>x!==id)]}
const paths=['Knight','Councillor','Castellan','Witch','Druid','Bard']
const games=['Trial by Fire','The Conclave','Iron Gates','Black Distillery','The Sixth Seal','The Lost Choir']
const rules=[
'Beat the revealed stance with its counter. Save a matching response for the last, double round. Each shield can be used once.',
'Seat six envoys around the ring. Neighbours must have different colours. Opposite seats must share a crest. Select two to swap.',
'Fortify three passes before each wave. Spend one stone per click. Surviving walls carry over. A breach costs one heart per missing stone.',
'Brew the exact total using three ingredients. Adjacent equal herbs double the later value. Tap a chosen herb to return it.',
'Rotate a rune to toggle its light and those directly beside it in the ring. Light all six before the moon sets.',
'Turn over two seals. Pair each soul with their reflection by matching the same face. A mismatch costs one memory.'
]
function raid(){
 const wave=seq(3).map(()=>rand(3)+1)
 while(wave.reduce((a,b)=>a+b)>7)wave[wave.indexOf(3)]--
 return wave
}
function job(k,d){
 const j={k,d,sel:[],hp:5-d,steps:0}
 if(k===0){j.a=seq(5+d).map(()=>rand(3));j.b=shuffle(j.a.map(x=>(x+1)%3));j.hp=0}
 if(k===1){let start=shuffle([0,1,2]);j.a=shuffle([...start,...start].map((x,i)=>[x,i%3]));j.hp=9-d}
 if(k===2){j.a=[0,0,0];j.b=raid();j.left=7;j.hp=5-d}
 if(k===3){j.a=seq(8).map(()=>[1+rand(8),rand(3)]);j.target=brew(j,shuffle(seq(8)).slice(0,3));j.hp=5-d}
 if(k===4){j.a=seq(6).map(()=>1);for(let i of shuffle(seq(6)).slice(0,2+d))flip(j,i);if(j.a.every(Boolean))flip(j,0);j.hp=10-d*2}
 if(k===5){let a=shuffle(seq(8)).slice(0,4+d);j.a=shuffle([...a,...a]);j.hp=12-d;j.done=[]}
 return j
}
function flip(j,i){for(let t of [i,(i+5)%6,(i+1)%6])j.a[t]^=1}
function brew(j,ids){return ids.reduce((v,i,t)=>v+j.a[i][0]*(t&&j.a[i][1]===j.a[ids[t-1]][1]?2:1),0)}
function play(j,i){
 if(j.result)return
 const {k,d,a,b,sel}=j
 let won=false,lost=false
 if(k===0){
 if(b[i]<0)return
 if(b[i]===(a[j.steps]+1)%3)j.hp+=j.steps===a.length-1?2:1
 b[i]=-1
 if(++j.steps===a.length){won=j.hp>=3+d*2;lost=!won}
 }
 if(k===1){
 if(!sel.length){sel.push(i);return}
 let u=sel.pop();if(u===i)return
 ;[a[i],a[u]]=[a[u],a[i]]
 won=a.every(([x,c],p)=>a[(p+3)%6][0]===x&&c!==a[(p+1)%6][1]);lost=!--j.hp
 }
 if(k===2){
 if(j.left&&i>=0){a[i]++;j.left--;return}
 if(j.left)return
 for(let t=0;t<3;t++){a[t]-=b[t];j.hp+=Math.min(0,a[t]);a[t]=Math.max(a[t],0)}
 j.left=7;j.b=raid();lost=j.hp<=0;won=!lost&&++j.steps===3+d
 }
 if(k===3){
 if(i<0){if(sel.length!==3)return;won=brew(j,sel)===j.target;lost=!--j.hp;j.sel=[]}
 else if(sel.includes(i))sel.splice(sel.indexOf(i),1);else if(sel.length<3)sel.push(i)
 }
 if(k===4){flip(j,i);won=a.every(Boolean);lost=!--j.hp}
 if(k===5){
 if(sel.length===2)sel.length=0
 if(sel.includes(i)||j.done.includes(i))return
 sel.push(i)
 if(sel.length===2){if(a[sel[0]]===a[i]){j.done.push(...sel);sel.length=0}else lost=!--j.hp}
 won=j.done.length===a.length
 }
 if(won||lost)j.result=won?'Victory':'Defeat'
}
function cross(b){
 if(!b.moon||b.result)return
 b.v^=1;b.moon--
 if(b.nextWave){
 b.nextWave=false
 b.foes=seq(19).filter(i=>dist(i,b.p)>1&&land(b,i)!==1).sort((a,c)=>dist(c,b.p)-dist(a,b.p)).slice(0,3).map(p=>({p,h:6,power:1}))
 }
}
function rite(b,kind){
 if(b.result||b.rite||b.nextWave)return
 if(kind==='confess'&&b.hp>3){b.hp-=3;b.moon+=3}
 else if(kind==='judge'&&b.moon>=2){b.moon-=2;b.judged=true}
 else return
 b.rite=kind
}

