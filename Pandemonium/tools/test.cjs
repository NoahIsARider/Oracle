const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm')
let seed=10
const ctx={Math:Object.create(Math)}
ctx.Math.random=()=>((seed=seed*16807%2147483647)/2147483647)
vm.runInNewContext(['story','engine'].map(n=>fs.readFileSync('game/'+n+'.js','utf8')).join('\n')+'\nObject.assign(this,{story,names,seq,ability,valid,battle,fresh,mode,dist,choose,act,cross,job,play,brew,flip})',ctx)
const {seq,ability,valid,battle,fresh,mode,dist,choose,act,cross,job,play,brew,flip}=ctx
test('Roster and script',()=>{assert.equal(ctx.story.length,17);assert.equal(new Set(ctx.names).size,28)})
for(let k of seq(6))test('Calling '+k,()=>{
 for(let d of seq(3))for(let run=0;run<24;run++){
 let j=job(k,d),go=i=>play(j,i)
 if(!run)assert.ok(!j.result)
 if(!k)for(let v of j.a)go(j.b.indexOf((v+1)%3))
 if(k===1){
 for(let i=0;i<3;i++)if(j.a[i][0]!==j.a[i+3][0]){let t=j.a.findIndex(([v],l)=>v===j.a[i][0]&&l!==i);go(i+3);go(t)}
 if(!j.result){go(0);go(3)}
 }
 if(k===2){
 while(!j.result){while(j.left){let t=seq(3).sort((a,b)=>j.a[a]-j.b[a]-j.a[b]+j.b[b])[0];go(t)}go(-1)}
 }
 if(k===3){
 outer:for(let a of seq(8))for(let b of seq(8))for(let c of seq(8)){
 if(new Set([a,b,c]).size===3&&brew(j,[a,b,c])===j.target){[a,b,c,-1].forEach(go);break outer}}
 }
 if(k===4)for(let mask=1;mask<64;mask++){
 let h=structuredClone(j),moves=seq(6).filter(x=>mask>>x&1);moves.forEach(i=>flip(h,i))
 if(h.a.every(Boolean)){moves.forEach(go);break}
 }
 if(k===5)for(let v of new Set(j.a)){go(j.a.indexOf(v));go(j.a.lastIndexOf(v))}
 assert.equal(j.result,'Victory',JSON.stringify(j))
 }
})
for(let n of seq(17))test('Chapter '+n,()=>{
 let s=fresh(),wins=0
 for(let i=0;i<n;i++)s.choices[i]=i%2
 for(let r=0;r<16;r++){
 let b=battle(n,s)
 for(let turn=0;!b.result&&turn<32;turn++){
 if(b.nextWave){cross(b);continue}
 let best=-999,move
 for(let id of b.party.slice(0,3)){
 let h=structuredClone(b);choose(h,id)
 let a=ability(h,id,s)
 for(let p of seq(19))if(valid(h,p,s)){
 const enemy=h.foes.find(e=>e.p===p)
 let score=enemy?5+Math.min(enemy.h,a.hit)+(enemy.h<=a.hit?6:0):0
 if(!enemy&&h.loot.length)score+=h.loot.includes(p)?35:10-Math.min(...h.loot.map(l=>dist(l,p)))*3
 if(!enemy&&!h.loot.length&&h.foes.length)score-=Math.min(...h.foes.map(e=>dist(e.p,p)))
 score+=a.heal+a.guard
 if(score>best){best=score;move=[id,p]}
 }}
 choose(b,move[0]);act(b,move[1],s)
 if(b.loss>2&&b.moon)cross(b)
 }
 if(b.result==='Victory')wins++
 }
 assert.ok(wins>0,'no wins')
})
test('Sacrament is exclusive and cannot kill',()=>{
 const b={hp:3,moon:2}
 ctx.rite(b,'confess')
 assert.equal(b.hp,3)
 ctx.rite(b,'judge')
 assert.equal(b.moon,0)
 b.hp=8
 ctx.rite(b,'confess')
 assert.equal(b.hp,8)
 const c={hp:4,moon:0}
 ctx.rite(c,'confess')
 assert.equal(c.moon,3)
 assert.equal(c.hp,1)
})
