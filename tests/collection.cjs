const l=require('../release/test-game/loom.js'),assert=require('node:assert/strict')
let b=l.fresh()
const fs=require('fs')
let direct=[],rare=[]
function collect(x,special){
 if(x.image){assert(fs.existsSync('dist/'+x.image),x.image);(special?rare:direct).push(x.image);return}
 for(const [key,v] of Object.entries(x))collect(v,special||['Camelot','Pandemonium','Arcanum','Blue Blood','MUSE','Mourning Star'].includes(key))
}
for(const f of fs.readdirSync('src').filter(x=>x.endsWith('.json')))collect(JSON.parse(fs.readFileSync('src/'+f)),['gossip.json','latent.json','penumbra.json','trioditis.json','realms.json','anima.json','vanguard.json','eclipse.json','kallisti.json'].includes(f))
for(const id of ['apollo','athena','hades','medea','hermes','cassandra']){
 const x='./skins/'+id+'-'+(['apollo','hades','hermes'].includes(id)?'cyberpunk':'wasteland')+'.png'
 assert(fs.existsSync('dist/'+x));direct.push(x)
}
console.log(direct.length,rare.length)

for(let i=0;i<6;i++){
 let tries=0
 while(b.paths[i].wins<4&&tries++<200){
 b=l.start(b,i,b.paths[i].wins)
 const pick=[5,1,4,3,0,2].find(k=>b.paths[i].trial.offers.includes(k));b=l.play(b,i,"boon:"+pick)
 for(let j=0;j<15;j++){
 let t=b.paths[i].trial
 if(t.ended)break
 const n=t.played.length
 if(i===2&&!t.boss&&n%2===0&&t.stores[1]){b=l.play(b,i,'vision');t=b.paths[i].trial}
 function score(id){
 if(t.boss)return l.blow(t,id)
 const a=l.art(id),match=a===t.signs[n]
 return [l.rune(t,a),l.strength(id)+2*match,t.answers[n]>=2||n%2?a===(t.signs[n]+3*(t.answers[n]%2))%6?3:0:match?2:1,match?4:a===1||a===2?t.stores[0]<3?3:0:2,(match?2:0)-t.stores[a%3],Number(!t.played.includes(id))+(n&&l.rhyme(t.played[n-1])===a?2:0)+(n===5&&a===l.art(t.played[0])?3:0)][i]
 }
 const best=[...t.hand].sort((x,y)=>score(y)-score(x))[0]
 b=l.play(b,i,best)
 }
 }
 console.log(i,tries,b.paths[i].wins,b.owned.length)
 assert.equal(b.paths[i].wins,4)
}
for(let j=0;j<6000&&b.pearls<35*direct.length+150*rare.length;j++){
 b=l.start(b,0,3)
 b=l.play(b,0,"boon:"+b.paths[0].trial.offers[0])
 for(let k=0;k<10;k++){
 const t=b.paths[0].trial;if(t.ended)break
 const value=x=>t.boss?l.blow(t,x):l.rune(t,l.art(x))
 b=l.play(b,0,[...t.hand].sort((a,c)=>value(c)-value(a))[0])
 }
}
for(const id of l.all)b=l.buy(b,id)
assert.equal(b.owned.length,108)
assert(b.paths.every(p=>p.mythic))
assert.equal(l.revealMoirai(b),b)
// Supply the two campaign flags recorded by App on successful endings.
b=l.revealMoirai({...b,endings:['above','below']})
assert.equal(b.owned.length,109)
console.log('Full collection',b.owned.length,b.pearls)

for(const x of direct)b=l.buy(b,x,true)
for(let j=0;j<rare.length*3&&!rare.every(x=>b.skins.includes(x));j++)b=l.drawSkin(b,rare).next
assert([...direct,...rare].every(x=>b.skins.includes(x)))
console.log('Complete',b.skins.length)

