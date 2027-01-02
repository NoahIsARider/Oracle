const test = require('node:test');
const assert = require('node:assert/strict');
const g = require('../release/test-game/game.js');
const { cards, chapters } = require('../release/test-game/data.js');
const { difficulties } = require('../release/test-game/run.js');
test('MUSE shifts on successful plays and survives resume',()=>{
 const {cover}=require('../release/test-game/covers.js')
 let state=start('Story')
 for(const phase of [1,2,0]){
   state=g.playSelectedCard({...state,actions:2,selectedCard:'aphrodite',selectedTarget:null,hand:['aphrodite']})
   state=g.restoreRun(JSON.parse(JSON.stringify(state)))
   assert.equal(state.editions.aphrodite,phase)
   assert.equal(cover('./skins/muse/aphrodite.png',phase),'./skins/muse/aphrodite'+(phase?'-'+phase:'')+'.png')
   assert.equal(cover('./skins/muse/pan.png',phase),'./skins/muse/pan.png')
 }
 assert.equal(g.playSelectedCard({...state,selectedCard:'zagreus',hand:['zagreus'],allies:[]}).editions.zagreus,undefined)
})
test('Each path counts only fresh MUSE draws, across trials',()=>{
 const l=require('../release/test-game/loom.js')
 let b={...l.fresh(true),deck:['orpheus','aphrodite','zagreus','pan']}
 for(let i=0;i<6;i++){
   b=l.start(b,i)
   assert.equal(b.paths[i].trial.editions.orpheus,0)
   b.paths[i].trial.ended='done'
   b=l.start(JSON.parse(JSON.stringify(b)),i)
   assert.equal(b.paths[i].trial.editions.orpheus,1)
 }
})

function start(level) {
  let s = g.createNewGame(level);
  for (const id of s.spread.slice(0,3)) s = g.chooseReadingCard(s,id);
  return g.enterBoard(g.beginReadingCircle(s));
}

for (const level of Object.keys(difficulties)) test(level + ' formation, reward and ending', () => {
  let s = start(level);
  for (let i=0; i<6; i++) {
    assert.equal(s.chapter,i);
    assert.equal(s.screen,'battle');
    assert.equal(s.allies.length,3+i);
    assert.equal(s.gifts.length,i);
    assert.equal(s.enemies.length,2+Number(i>0)+Number(level==='Nemesis'));
    const cells = [...s.allies,...s.enemies].map(u=>u.cell);
    assert.equal(new Set(cells).size,cells.length);
    assert.ok(cells.every(c=>c>=0 && c<20));
    assert.deepEqual(s.allies.map(a=>a.id),s.collection);
    s = g.resolveStoryChoice({...s,screen:'choice'},chapters[i].choices[0].kind);
    if (i===5) break;
    assert.equal(s.offers.length,3);
    assert.ok(s.offers.every(id=>!s.gifts.includes(id)));
    assert.equal(g.recruitCard(s,s.recruitOptions[0]),s);
    s=g.takeGift(s,s.offers[0]);
    s=g.enterBoard(g.recruitCard(s,s.recruitOptions[0]));
  }
  assert.equal(s.screen,'ending');
});

for (const difficulty of Object.keys(difficulties)) test('Descent through six gates · '+difficulty,()=>{
  let s=g.createNewGame(difficulty,true);
  for(const id of s.spread.slice(0,3)) s=g.chooseReadingCard(s,id);
  s=g.beginReadingCircle(s);
  for(let i=0;i<6;i++){
    assert.equal(s.enemies[0].id,'abyss-'+i);
    const before=s.actions;
    s=g.restoreRun(JSON.parse(JSON.stringify(g.readSecret(s))));
    assert.equal(g.readSecret(s).actions,before+2);
    assert.equal(s.enemies[0].range,3);
    assert.equal(s.allies.length,i+3);
    s=g.enterBoard(s);
    s=g.resolveStoryChoice({...s,screen:'choice'},['defiance','reckoning','mercy','defiance','mercy','rewrite'][i]);
    if(i===5) break;
    s=g.takeGift(s,s.offers[0]);
    s=g.recruitCard(s,s.recruitOptions[0]);
  }
  assert.equal(s.heirs.length,2);
  assert.equal(s.inherited,1);
  assert.equal(s.endingTitle,'The Age of Heroes');
});

test('The six Pentimento companions retain their individual abilities',()=>{
  function play(id) {
    const base=start('Oracle');
    const allies=[id,'apollo','athena','ares'].map((id,i)=>({id,cell:10+i}));
    const enemy={...base.enemies[0],cell:5,hp:20,maxHp:20,ward:0};
    return g.playSelectedCard({...base,allies,collection:allies.map(a=>a.id),
      selectedCard:id,hand:[id],selectedTarget:enemy.id,enemies:[enemy],
      will:5,maxWill:20,burden:2,thread:0,favor:0,ward:0});
  }
  assert.equal(play('jason').enemies[0].hp,14);
  assert.equal(play('daedalus').thread,1);
  assert.ok(play('minos').enemies[0].exposed && play('minos').enemies[0].stunned);
  assert.equal(play('helen').burden,1);
  assert.equal(play('clytemnestra').enemies[0].hp,12);
  assert.equal(play('andromache').ward,2);
  assert.equal(play('andromache').will,9);
});

test('every possible final recruit can play its card',()=>{
  for (const {id} of cards) {
    const collection=cards.map(c=>c.id).filter(x=>x!==id).slice(0,7);
    let s=g.enterBoard(g.recruitCard({...start('Oracle'),collection,screen:'recruit',chapter:4,recruitOptions:[id]},id));
    assert.equal(s.allies[7].id,id);
    s={...s,hand:[id],drawPile:collection,enemies:[{...s.enemies[0],cell:8}]};
    const next=g.playSelectedCard(g.selectBoardCell(g.selectHandCard(s,id),8));
    assert.equal(next.actions,s.actions-1,id);
  }
});

test('legacy Delphi saves recover the sixth ally without resetting combat',()=>{
  const s=start('Oracle');
  const collection=cards.slice(0,6).map(c=>c.id);
  const allies=g.deployParty(collection.slice(0,5),[]);
  allies[1].cell=12;
  const loaded=g.restoreRun({...s,version:2,chapter:3,collection,allies,turn:7});
  assert.equal(loaded.chapter,5);
  assert.equal(loaded.turn,7);
  assert.equal(loaded.allies.length,6);
  assert.deepEqual(loaded.allies.slice(0,5),allies);
  assert.equal(loaded.allies[5].cell,16);
  assert.deepEqual(g.restoreRun(loaded).allies,loaded.allies);
});

test('swap, ranged strike, blessing synergy and spent action',()=>{
  const s=start('Oracle');
  const swapped=g.selectBoardCell(g.selectBoardCell(s,15),16);
  assert.deepEqual(swapped.allies.map(a=>a.cell),[16,15,17]);
  assert.equal(swapped.actions,s.actions-1);
  const enemy={...s.enemies[0],targetAlly:s.allies[0].id,cell:5,range:2,damage:2,ward:0,hp:8};
  const state={...s,enemyOracle:'hermes',enemies:[enemy],gifts:['flame','mirror'],hand:['aphrodite'],drawPile:[],allies:[{id:'aphrodite',cell:15}]};
  const next=g.endPlayerTurn(g.playSelectedCard(g.selectHandCard(state,'aphrodite')));
  assert.equal(next.will,s.will);
  assert.equal(next.enemies[0].hp,5);
  assert.equal(next.ward,0);
});
test('Cycle exchanges one card per turn without losing a party member',()=>{
  const s={...start('Oracle'),hand:['apollo','ares','hades','hera'],drawPile:['athena'],selectedCard:'ares'};
  const next=g.cycleCard(s);
  assert.equal(next.actions,s.actions);
  assert.deepEqual(next.hand,['apollo','hades','hera','athena']);
  assert.deepEqual(next.discard,['ares']);
  assert.equal(g.cycleCard(g.selectHandCard(next,'apollo')).hand,next.hand);
  assert.equal(g.endPlayerTurn(next).cycled,false);
});

test('Nemesis only rescues once per act',()=>{
  const s=start('Nemesis');
  const enemy={...s.enemies[0],cell:10,targetAlly:s.allies[0].id,damage:12};
  const first=g.endPlayerTurn({...s,will:1,enemies:[enemy],favor:8,thread:3});
  assert.equal(first.rescued,true);
  assert.equal(first.screen,'battle');
  assert.equal(g.endPlayerTurn(first).screen,'ending');
});
test('Delphi chorus shields only when alive and free to act',()=>{
  const s=start('Oracle');
  const enemies=chapters[5].enemies.map(e=>({...e,ward:0,stunned:false,maxHp:e.hp}));
  const next=()=>g.endPlayerTurn({...s,chapter:5,enemyOracle:'apollo',enemies}).enemies[0].ward;
  assert.equal(next(),3);
  enemies[1].stunned=true;
  assert.equal(next(),0);
  enemies[1].stunned=false;
  enemies[1].hp=0;
  assert.equal(next(),0);
});

test('Loom heroes have unique identities and resolve their printed bonuses',()=>{
  assert.equal(new Set(cards.map(c=>c.id)).size,109);
  assert.equal(new Set(cards.map(c=>c.name)).size,cards.length);
  const base=start('Oracle');
  function play(id,extra={},stunned=false){
    const enemy={...base.enemies[0],cell:5,hp:20,maxHp:20,ward:0,stunned,exposed:false};
    return g.playSelectedCard({...base,allies:[{id,cell:10}],collection:[id],
      selectedCard:id,hand:[id],selectedTarget:enemy.id,enemies:[enemy],
      will:5,maxWill:20,burden:2,thread:1,favor:0,ward:0,...extra});
  }
  assert.equal(play('agamemnon',{ward:1}).enemies[0].hp,13);
  assert.equal(play('orestes').burden,1);
  assert.equal(play('orestes',{thread:0}).burden,3);
  assert.equal(play('paris',{},true).enemies[0].hp,13);
  assert.equal(play('menelaus').burden,1);
  assert.equal(play('telemachus').thread,2);
  assert.equal(play('talos').ward,6);
  assert.equal(play('talos',{ward:1}).ward,4);
  assert.equal(play('narcissus').ward,1);
  assert.equal(play('adonis').will,11);
  assert.equal(play('ganymede').will,7);
  assert.equal(play('psyche').thread,2);
  assert.equal(play('eros').favor,1);
  assert.equal(play('asclepius').burden,1);
});

test('Loom portraits match the original 4:9 deck and each new hero has a skin',()=>{
  const {loomHeroes}=require('../release/test-game/data.js');
  const groups=[require('../src/anima.json').slice(6),require('../src/atelier.json').Wunderkammer.slice(6),require('../src/grandtour.json')];
  const portraits=groups.flat();
  assert.deepEqual(groups.map(g=>g.length),[6,6,6]);
  assert.equal(new Set(portraits.map(p=>p.id)).size,18);
  assert.equal(loomHeroes.length,12);
  for(const hero of loomHeroes) assert.ok(portraits.some(p=>p.id===hero.id),hero.id);
  for(const p of portraits) assert.ok(cards.some(c=>c.id===p.id)&&p.line&&p.film,p.id);
  for(const path of [...loomHeroes.map(c=>g.cardImage(c.id)),...portraits.map(p=>p.image)]){
    const png=require('node:fs').readFileSync('public/'+path);
    assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[512,1152],path);
  }
});

test('The Last Thread resolves six arts and their individual conditional effects',()=>{
 const base=start('Oracle')
 function play(id,changes={},foe={}){
   const enemy={...base.enemies[0],cell:5,hp:20,maxHp:20,ward:0,exposed:false,...foe}
   return g.playSelectedCard({...base,allies:[id,'helen','apollo','ajax','echo'].map((id,i)=>({id,cell:i+10})),
     selectedCard:id,selectedTarget:enemy.id,enemies:[enemy,{...enemy,id:'second',cell:3,hp:30}],
     hand:[id],will:5,maxWill:20,burden:2,thread:1,ward:0,favor:2,...changes})
 }
 assert.equal(play('chiron').thread,2)
 assert.equal(play('priam').burden,0)
 assert.equal(play('thetis').ward,7)
 assert.equal(play('creon').burden,3)
 assert.equal(play('oceanus',{burden:5}).ward,6)
 assert.equal(play('briareus',{},{ward:5}).enemies[0].hp,17)
 assert.equal(play('ismene').ward,2)
 assert.equal(play('pasiphae').ward,2)
 assert.equal(play('andromeda',{},{hp:4}).burden,1)
 assert.equal(play('deianira').favor,3)
 assert.equal(play('aeneas').ward,6)
 assert.equal(play('calypso').will,7)
 assert.equal(play('tiresias').thread,2)
 assert.equal(play('pylades').enemies[0].hp,13)
 assert.equal(play('pan').ward,2)
 assert.equal(play('hecuba').will,10)
 assert.ok(play('helios').enemies.every(e=>e.exposed))
 assert.equal(play('moirai').burden,0)
 assert.equal(play('moirai',{thread:0}).burden,3)
})

test('Last Thread art covers all eighteen new heroes once at deck size',()=>{
 const {lastThread}=require('../release/test-game/data.js')
 const {Bestiarium,Lacrimosa,MUSE}=require('../src/atelier.json')
 assert.equal(MUSE.length,36)
 const groups=[Bestiarium,Lacrimosa.slice(0,6),MUSE.slice(18,24)]
 assert.deepEqual(groups.map(x=>x.length),[6,6,6])
 const ids=lastThread.map(c=>c.id)
 assert.equal(new Set(ids).size,18)
 assert.deepEqual(new Set(groups.flat().map(x=>x.id)),new Set(ids))
 assert.equal(new Set(Lacrimosa.map(x=>x.id)).size,12)
 assert.deepEqual(Lacrimosa.slice(6).map(x=>x.id),['cerberus','thetis','scylla','talos','helios','chaos'])
 groups.push(Lacrimosa.slice(6))
 for(const skin of groups.flat()){
   assert.ok(skin.film && skin.line && skin.image.endsWith('/'+skin.id+'.png'))
   for(const file of [skin.image,g.cardImage(skin.id)]){
     const png=require('node:fs').readFileSync('public/'+file)
     assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[512,1152],file)
   }
 }
})

test('Four realms: all twelve recruits resolve their conditional skills',()=>{
 const base=start('Oracle')
 function play(id,changes={},foe={}){
   const enemy={...base.enemies[0],cell:5,hp:20,maxHp:20,ward:0,exposed:false,...foe}
   return g.playSelectedCard({...base,allies:[{id,cell:10}],actions:1,
     selectedCard:id,selectedTarget:enemy.id,enemies:[enemy],
     hand:[id,'echo','ajax','apollo'],drawPile:['zeus','hades'],will:5,maxWill:20,burden:2,thread:1,ward:0,favor:2,...changes})
 }
 assert.equal(play('hyacinthus').ward,5)
 assert.equal(play('alecto').enemies[0].hp,14)
 assert.equal(play('memnon',{turn:1}).will,8)
 assert.equal(play('penthesilea').enemies[0].hp,13)
 assert.equal(play('daphne',{ward:1}).ward,7)
 assert.equal(play('arachne',{},{exposed:true}).ward,3)
 assert.equal(play('enyo',{ward:4}).enemies[0].hp,10)
 assert.equal(play('tyche',{favor:0}).hand.length,5)
 assert.equal(play('midas').ward,3)
 const pierced=play('diomedes',{},{ward:6}).enemies[0]
 assert.deepEqual([pierced.hp,pierced.ward],[16,6])
 assert.equal(play('nike').enemies[0].hp,13)
 assert.equal(play('nike',{actions:2}).enemies[0].hp,16)
 assert.equal(play('hylas',{will:16}).thread,3)
})

test('Four realms: six portraits each and exactly one companion per new hero',()=>{
 const {quartetHeroes}=require('../release/test-game/data.js')
 const realms=require('../src/realms.json')
 const sets=['Duat','Yggdrasil','Babylon','Avalon'].map(k=>realms[k])
 assert.ok(sets.every(set=>set.length===6))
 const skins=sets.flat()
 assert.equal(new Set(skins.map(p=>p.id)).size,24)
 assert.equal(quartetHeroes.length,12)
 for(const c of quartetHeroes)assert.equal(skins.filter(p=>p.id===c.id).length,1)
 for(const p of skins){
   assert.ok(cards.some(c=>c.id===p.id)&&p.film&&p.line)
   for(const path of [p.image,g.cardImage(p.id)]){
     const png=require('node:fs').readFileSync('public/'+path)
     assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[512,1152],path)
   }
 }
})
