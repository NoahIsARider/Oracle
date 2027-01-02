import {cover} from './covers'
import {Bazaar} from './Bazaar'
import {Pearl} from './Sigil'
import {Coin} from './Sigil';
import { Loom } from './LoomView';
import {prior,scoped,readBook,saveBook,testing} from './profile';
import {buy,type Book} from './loom';
import { difficulties, gifts, type Difficulty } from './run';
import { Fragment, useEffect, useMemo, useState, type FormEvent } from 'react';
import { ancientEchoes, cards, chapters, cardById, classicArcana, echoHouse, echoHouses, minorArcana, type ClassicArcana, type EchoCard, type RoleCard } from './data';
import {
  beginReadingCircle, cardImage as original, characterImage as rare, cardNeedsTarget, cardRange, cellDistance, chooseReadingCard, createNewGame, endPlayerTurn, enterBoard, oracleEffect,
  playSelectedCard, recruitCard, resolveStoryChoice, returnToTitle, selectBoardCell,
  selectHandCard, shuffled, restoreRun, takeGift, cycleCard, type GameState,
} from './game';

import { depths } from './abyss';
import { readSecret } from './game';
let ambience: AudioContext | undefined;
function soundGate(below:boolean) {
  const ctx = ambience ??= new AudioContext();
  if(ctx.state==='suspended') void ctx.resume();
  const start = ctx.currentTime;
  for (const hz of below ? [49,50,98,147] : [220,330,440,554,660]) {
    const voice = ctx.createOscillator();
    const envelope = ctx.createGain();
    voice.frequency.setValueAtTime(hz,start);
    voice.frequency.exponentialRampToValueAtTime(hz*(below?.75:1.003), start+2);
    envelope.gain.setValueAtTime(0,start);
    envelope.gain.linearRampToValueAtTime(below?.035:.012,start+.42);
    envelope.gain.exponentialRampToValueAtTime(.0001,start+2);
    voice.connect(envelope).connect(ctx.destination);
    voice.start(start); voice.stop(start+2);
  }
}
const BELOW = 'oracle.abyss.v1';
const SAVE_KEY = 'oracle.the-thread-of-thebes.save.v1';
// The Ancient Echoes are a DLC deck for the oracle reading. The switch is a
// preference, never part of the run save, and it is on until it is turned off.
const ECHO_DECK_KEY = 'oracle.ancient-echoes.dlc.v1';
const loadEchoDeck = (): boolean => {
  try {
    return localStorage.getItem(ECHO_DECK_KEY) !== 'off';
  } catch {
    return true;
  }
};
const saveEchoDeck = (on: boolean) => {
  try {
    localStorage.setItem(ECHO_DECK_KEY, on ? 'on' : 'off');
  } catch {
    // A preference that cannot be stored is still honoured for this sitting.
  }
};
const bossIcons: Record<string, string> = {
  'labyrinth-king': 'judge', 'labyrinth-seer': 'seer', 'labyrinth-oracle': 'oracle-ash',
  atropos: 'atropos', chorus: 'chorus',
};
function enemyImage(id: string, chapter: number) {
  if (id.startsWith('abyss-')) return './enemies/'+id+'.png';
  const icon = chapter === 4 && id === 'vow' ? 'oath' : bossIcons[id];
  return icon ? `./icons/run/${icon}.png` : `./enemies/${id}.png`;
}

const publicAsset = (path: string) => `./${path}`;
type FortuneCard = { id: string; name: string; label: string; image: string; upright: string; reversed: string; reversedDraw: boolean };
const loadSaved = (below=false): GameState | null => {
  try {
    const raw = prior(below ? BELOW : SAVE_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw) as GameState & { version?: number };
    if ((saved.version ?? 1) < 2) {
      if (saved.chapter >= 2) saved.chapter += 1;
      saved.version = 2;
    }
    saved.rareBackground ??= null;
    saved.rareSkins ??= {};
    if (saved.screen === 'archive') saved.screen = saved.collection.length ? 'battle' : 'title';
    return restoreRun(saved);
  } catch {
    return null;
  }
};

import { Dream, loadDream } from './Dream';

import {Agon} from './Agon'
function App() {
 const [dueling,setDueling]=useState(false)
  const [book,setBook]=useState(readBook);
  const [loom,openLoom]=useState(false);
  const [panel,show]=useState("")
  function commit(next:Book){
    try {saveBook(next); setBook(next); return true}
    catch {alert('Unable to save. Free some storage and try again.'); return false}
  }
  const [worn, change] = useState(loadDream);
  const cardImage = (id: string) => worn[id] ?? original(id);
  const characterImage = (id: string, skins: Record<string,string>) => cover(worn[id] ?? rare(id, skins),game.editions?.[id]);
  const [game, setGame] = useState<GameState>(() => returnToTitle());
  const [choosing, setChoosing] = useState(false);
  const [down,setDown] = useState(false);
  const [hasBelow,setBelow] = useState(() => Boolean(loadSaved(true)));
  const [hasSave, setHasSave] = useState(() => Boolean(loadSaved()));
  const [paused, setPaused] = useState(false);
  const [archiveReturn, setArchiveReturn] = useState<'title' | 'pause' | 'battle'>('title');
  const [archiveCard, setArchiveCard] = useState<RoleCard | null>(null);
  const [archiveEcho, setArchiveEcho] = useState<EchoCard | null>(null);
  const [archiveClassic, setArchiveClassic] = useState<ClassicArcana | null>(null);
  const [showRules, setShowRules] = useState(false);
  const [fortuneQuestion, setFortuneQuestion] = useState('');
  const [fortuneDraw, setFortuneDraw] = useState<FortuneCard[] | null>(null);
  const [echoDeck, setEchoDeck] = useState(loadEchoDeck);

  useEffect(() => {
    // A reading at the oracle is not part of a run, so it must never overwrite
    // the saved thread the title screen offers to continue.
    if (game.screen === 'fortune' || game.screen === 'archive') return;
    if (game.screen === 'title' && game.collection.length === 0) return;
    const stamp=(game.journeyId??'old')+'-'+game.chapter
    const side=game.descent?'below':'above'
    if(game.screen==='ending'&&game.endingTitle!=='The Thread Breaks'&&!book.endings?.includes(side))
      commit({...book,endings:[...(book.endings??[]),side]})
    if(game.screen==='choice'&&book.paid?.[side]!==stamp)
      commit({...book,pearls:book.pearls+15,paid:{...book.paid,[side]:stamp}})
    localStorage.setItem(scoped(game.descent ? BELOW : SAVE_KEY), JSON.stringify(game));
    if (game.descent) setBelow(true); else setHasSave(true);
  }, [game]);

  const chapter = (game.descent ? depths : chapters)[Math.min(game.chapter, chapters.length - 1)];
  const archiveCardCount = cards.length + minorArcana.length + classicArcana.length + ancientEchoes.length;
  const standardBackdrop = `backgrounds/${['thebes-gate-board.png', 'corinth-board.png', 'knossos-labyrinth.png', 'olympus.png', 'troy.png', 'delphi-inner-board.png'][game.chapter]}`;
  const backdropPath = game.screen === 'title' ? choosing && down ? 'backgrounds/abyss.png' : 'loom/agon-title.png'
    : game.descent && !['fortune','archive'].includes(game.screen) ? `backgrounds/depth-${game.chapter}.jpg`
    : game.screen === 'fortune'
    ? 'backgrounds/oracle-title-poster-mucha.png'
    : game.rareBackground && ['scene', 'battle'].includes(game.screen) ? `backgrounds/${game.rareBackground}` : standardBackdrop;
  const enemyOracle = game.enemyOracle ? cardById(game.enemyOracle) : null;
  const oracle = oracleEffect(game.enemyOracle);
  const willWasHit = game.log.slice(0, 3).some((entry) => entry.includes('Will is lost'));
  const selectedCard = game.selectedCard ? cardById(game.selectedCard) : null;
  const selectedTarget = game.enemies.find((enemy) => enemy.id === game.selectedTarget && enemy.hp > 0);
  const selectedActor = selectedCard ? game.allies.find((ally) => ally.id === selectedCard.id) : undefined;
  const reachableEnemies = selectedCard && selectedActor
    ? game.enemies.filter((enemy) => enemy.hp > 0 && cellDistance(selectedActor.cell, enemy.cell) <= cardRange(selectedCard))
    : [];
  const selectedCardOutOfRange = Boolean(selectedCard && (cardNeedsTarget(selectedCard) || selectedTarget)
    && (selectedTarget ? !reachableEnemies.some((enemy) => enemy.id === selectedTarget.id) : reachableEnemies.length === 0));
  const canMoveTo = (cell: number) => {
    const mover = game.allies.find((ally) => ally.id === game.selectedAlly);
    if (!mover || game.actions < 1) return false;
    const occupied = game.enemies.filter((enemy) => enemy.hp > 0).map((enemy) => enemy.cell);
    return !occupied.includes(cell) && cellDistance(mover.cell, cell) === 1;
  };
  const enemyTargetId = (enemy: GameState['enemies'][number]) => enemy.targetAlly
    ?? [...game.allies].sort((a, b) => {
        const da = Math.abs(Math.floor(enemy.cell / 5) - Math.floor(a.cell / 5)) + Math.abs((enemy.cell % 5) - (a.cell % 5));
        const db = Math.abs(Math.floor(enemy.cell / 5) - Math.floor(b.cell / 5)) + Math.abs((enemy.cell % 5) - (b.cell % 5));
        return da - db;
      })[0]?.id;
  const enemyWillStrike = (enemy: GameState['enemies'][number]) => {
    if (enemy.stunned) return false;
    const target = game.allies.find((ally) => ally.id === enemyTargetId(enemy));
    if (!target || enemy.stunned) return false;
    const distance = Math.abs(Math.floor(enemy.cell / 5) - Math.floor(target.cell / 5)) + Math.abs((enemy.cell % 5) - (target.cell % 5));
    return distance <= (enemy.range ?? 1);
  };
  const enemyIntent = (enemy: GameState['enemies'][number]) => enemy.stunned
    ? 'DELAYED'
    : enemyWillStrike(enemy) ? `STRIKE −${enemy.damage + (oracle.kind === 'wrath' ? 1 : 0) + (oracle.kind === 'doom' && game.turn >= 3 ? 2 : 0)} WILL` : oracle.kind === 'foresight' ? 'ADVANCE ×2' : 'ADVANCE';

  const update = (fn: (state: GameState) => GameState) => setGame((state) => fn(state));
  const act = ['I', 'II', 'III', 'IV', 'V', 'VI'][game.chapter];

  const begin = () => { setPaused(false); setChoosing(true); };
  const openFortune = () => { setFortuneQuestion(''); setFortuneDraw(null); setGame((state) => ({ ...state, screen: 'fortune' })); };
  const toggleEchoDeck = () => { const next = !echoDeck; saveEchoDeck(next); setEchoDeck(next); };
  const drawFortune = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!fortuneQuestion.trim() || fortuneDraw) return;
    const major: FortuneCard[] = cards.map((card) => ({ id: card.id, name: card.name, label: 'MAJOR ARCANA', image: cardImage(card.id), upright: card.fate, reversed: `${card.ability}: ${card.description}`, reversedDraw: false }));
    const minors: FortuneCard[] = minorArcana.map((card) => ({ id: card.id, name: card.name, label: card.suit.toUpperCase(), image: worn[card.id] ?? card.image, upright: card.upright, reversed: card.reversed, reversedDraw: false }));
    // The DLC deck joins the draw only while its switch is on.
    const echoes: FortuneCard[] = echoDeck ? ancientEchoes.map((card) => ({ id: card.id, name: card.name, label: `ANCIENT ECHO · ${card.house.toUpperCase()}`, image: worn[card.id] ?? card.image, upright: card.upright, reversed: card.reversed, reversedDraw: false })) : [];
    // The classic arcana are a plain part of the deck, always drawn.
    const classics: FortuneCard[] = classicArcana.map((card) => ({ id: card.id, name: card.name, label: `CLASSIC ARCANA · ${card.numeral}`, image: worn[card.id] ?? card.image, upright: card.upright, reversed: card.reversed, reversedDraw: false }));
    const deck = shuffled([...major, ...minors, ...classics, ...echoes]).slice(0, 3).map((card) => ({ ...card, reversedDraw: Math.random() < 0.32 }));
    setFortuneDraw(deck);
  };
  const askAnother = () => { setFortuneQuestion(''); setFortuneDraw(null); };

  const openArchive = (from: 'title' | 'pause' | 'battle') => {
    setArchiveReturn(from);
    if (from === 'pause') setPaused(false);
    setArchiveCard(null);
    setArchiveEcho(null);
    setArchiveClassic(null);
    setGame((state) => ({ ...state, screen: 'archive' }));
  };
  const closeArchive = () => {
    setGame((state) => ({ ...state, screen: archiveReturn === 'battle' || archiveReturn === 'pause' ? 'battle' : 'title' }));
    if (archiveReturn === 'pause') setPaused(true);
  };
  const storyChoices = chapter.choices;
  const chosenCardNames = useMemo(() => game.chosen.map((id) => cardById(id).name), [game.chosen]);

  if(dueling)return <Agon exit={()=>setDueling(false)} worn={worn}/>
  return (
    <div className={`game-root ${game.descent?'below':''} screen-${game.screen} chapter-${game.chapter}`}>
      <div className="world-backdrop" style={{ backgroundImage: `url("${publicAsset(backdropPath)}")` }} />
      <div className="world-vignette" />
      {panel&&<div className={'baz '+panel} role="dialog" aria-modal="true" onKeyDown={e=>{if(e.key==='Escape')show('')}}>
       <button autoFocus onClick={()=>show('')}>← Title</button> {panel==='shop'?<strong><Coin n={book.gold}/>　<Pearl n={book.pearls}/></strong>:<div className="atlas-key">✓ Passed　 ◆ You are here　 ○ Ahead</div>}
       {panel==='shop'?<Bazaar b={book} commit={commit} image={original}/>: [false,true].map(d=>{
         const saved=(d?hasBelow:hasSave)?loadSaved(d):null
         const i=saved?.chapter??0
         const places=d?depths:chapters
         // Each waypoint stores x, y and the incoming cubic Bézier controls.
         const stops=d?[
           [55,56,''],[69,64,'62 57 61 66'],[60,74,'81 61 71 73'],
           [39,67,'47 76 55 65'],[30,81,'20 69 44 76'],[14,89,'23 86 17 78']
         ] as const:[
           [39,46,''],[32,35,'50 40 22 42'],[53,33,'39 28 46 40'],
           [65,23,'58 27 56 20'],[74,31,'76 24 63 35'],[82,11,'87 26 71 18']
         ] as const
         const trail=stops.map(([x,y,c])=>(c?'C'+c+' ':'M')+x+' '+y).join(' ')
         return <Fragment key={Number(d)}>
         <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none"}}>
           <path d={trail} fill="none" stroke="#ffe3ae" strokeWidth=".64" opacity=".78"/>
           <path d={trail} fill="none" stroke="#a01616" strokeWidth=".35" strokeLinecap="round" opacity=".96"/>
         </svg>
         {places.map((place,j)=>{
           const route=d?'Descent':'Ascent'
           const here=j===i
           const name=place.place.split(' · ')[0]
           return <button key={j} className={'stop '+(here?'current':j<i?'passed':'ahead')} disabled={!here}
             style={{left:stops[j][0]+'%',top:stops[j][1]+'%'}} title={place.place}
             aria-current={here?'step':undefined} aria-label={route+' · '+place.place+' · '+(here?saved?'Continue':'Start':j<i?'Passed':'Locked')}
             onClick={()=>{
               if(!here)return
               show('');setDown(d);setPaused(false);soundGate(d)
               if(saved)setGame(saved)
               else begin()
             }}>
             {here?<><b>◆ {route} · {j+1}</b><span>{name}{saved?.screen==='ending'?' · Epilogue':''}</span></>:j<i?'✓ '+(j+1):j+1}
           </button>
         })}
         {saved&&<button className="reset-route" style={{bottom:d?'5%':'12%'}} onClick={()=>{show('');setDown(d);begin()}}>↺ Reset {d?'Descent':'Ascent'}</button>}
         </Fragment>
       })}
      </div>}{loom && <Loom book={book} commit={commit} image={cardImage} close={()=>openLoom(false)}/>}
      {(game.screen === 'title' || game.screen === 'archive') && <Dream worn={worn} change={change} gold={book.pearls} owns={image=>testing||book.skins.includes(image)} purchase={image=>{const next=buy(book,image,true);return next!==book&&commit(next)}} />}

      {game.screen === 'title' && (
        <section className="title-screen">
          <div className="title-copy">
            <div className="purse"><Coin n={book.gold}/> <Pearl n={book.pearls}/></div>
            <h1>ORACLE</h1><div className="title-mark">AGŌN · DUEL OF FATES</div>
            
            <div className="title-actions">
              <button className="primary-action loom-entry" onClick={()=>openLoom(true)}><span>The Loom</span><b>→</b></button>
              <button className="primary-action" onClick={()=>show('map')}><span>Story · Atlas</span><b>↗</b></button>
<button className="primary-action" onClick={()=>setDueling(true)}><span>Agōn · Duel</span><b>1v1</b></button>
              <button className="primary-action deep" onClick={()=>show('shop')}><span>Merchant</span><b>↘</b></button>
              <button className="primary-action deep" onClick={openFortune}><span>Divination</span><b>→</b></button>

              <button className="primary-action deep" onClick={() => openArchive('title')}><span>Archive</span><b>→</b></button>
            </div>
          </div>
        </section>
      )}

      {game.screen === 'fortune' && (
        <section className="fortune-screen">
          <button className="fortune-return" onClick={() => setGame(returnToTitle())}>← <span>RETURN</span></button>
          <div className="fortune-heading"><small>THE DELPHIC ORACLE</small><h1>Ask the Cards</h1><p>Hold one question in mind. Three cards will answer: what shaped it, what meets you now, and what may come.</p></div>
          <form className="fortune-question" onSubmit={drawFortune}>
            <input value={fortuneQuestion} onChange={(event) => setFortuneQuestion(event.target.value)} maxLength={180} placeholder="What would you ask the Oracle?" disabled={Boolean(fortuneDraw)} aria-label="Your question" />
            {!fortuneDraw && <button className="primary-action" disabled={!fortuneQuestion.trim()}><span>Cast the Reading</span><b>✦</b></button>}
          </form>
          {!fortuneDraw && <label className={`echo-dlc ${echoDeck ? 'is-on' : ''}`} title="The Ancient Echoes, a DLC deck for the oracle reading">
            <input type="checkbox" checked={echoDeck} onChange={toggleEchoDeck} />
            <span className="echo-dlc-switch" aria-hidden="true" />
            <span className="echo-dlc-copy"><b>The Ancient Echoes <em>DLC</em></b><small>Twenty four cards older than the gods, drawn with the rest of the deck</small></span>
          </label>}
          {fortuneDraw && <>
            <div className="fortune-spread">{fortuneDraw.map((card, index) => <article className="fortune-position" key={card.id}><small>{['THE PAST', 'THE PRESENT', 'THE POSSIBLE'][index]}</small><img className={card.reversedDraw ? 'card-reversed' : ''} src={worn[card.id] ?? card.image} alt={card.name} /><b>{card.name}</b><em>{card.reversedDraw ? 'REVERSED' : card.label}</em><p>{card.reversedDraw ? card.reversed : card.upright}</p></article>)}</div>
            <div className="fortune-answer"><small>THE THREAD BETWEEN THEM</small><p className="fortune-question-echo">For “{fortuneQuestion}”</p><p>{fortuneDraw.map((card, index) => `${['The past', 'The present', 'The possible'][index]}: ${card.reversedDraw ? card.reversed : card.upright}`).join(' ')}</p><span>Let the cards offer a direction, not a sentence. Your choice remains your own.</span></div>
            <button className="quiet-action fortune-again" onClick={askAnother}>Ask another question <span>↻</span></button>
          </>}
        </section>
      )}

      {choosing && <div className="modal-backdrop">
        <section className="run-pick" role="dialog" aria-label="Choose difficulty">
          <div className="screen-kicker">{down?'DESCENT':'ASCENT'} · SIX ACTS</div>
          <h1>Choose your trial</h1>
          {(down?hasBelow:hasSave)&&<p>Choosing a difficulty replaces your {down?'Descent':'Ascent'} journey from Act I. Your other journey and collection are safe.</p>}
          <div className="run-options">
            {(Object.keys(difficulties) as Difficulty[]).map(key => {
              const level = difficulties[key];
              return <button key={key} onClick={() => { setChoosing(false); setGame(createNewGame(key,down,book.deck,book.stars)); }}>
                <img className="run-icon" src={`./icons/run/${key}.png`} alt="" /><b>{key}</b>
                <span>{level.will} Will · +{level.recovery} between acts</span>
                <p>{level.description}</p>
              </button>;
            })}
          </div>
          <button className="quiet-action" onClick={() => {setChoosing(false);if(game.screen==="title")show("map")}}>← Back</button>
        </section>
      </div>}

      {game.screen === 'reading' && (
        <section className="reading-screen">
          <div className="screen-kicker">{game.descent?'The Bronze Threshold':'The Delphic Sanctuary'}</div>
          <h1>{game.draftStep === 'destiny' ? 'Choose Your Fate' : 'Choose Two Companions'}</h1>
          <p className="screen-intro">
            {game.draftStep === 'destiny'
              ? 'Turn one card to reveal the Fate you will carry. It cannot be changed.'
              : <>Your Fate is <strong>{game.destiny ? cardById(game.destiny).name : ''}</strong>. Turn two more cards; each choice is final.</>}
          </p>
          <div className="spread-grid">
            {game.spread.map((id) => {
              const card = cardById(id);
              const isChosen = game.chosen.includes(id);
              const isFate = game.destiny === id;
              const isRevealed = (game.revealed ?? []).includes(id) || game.chosen.includes(id);
              return (
                <button key={id} className={`spread-card ${isChosen ? 'is-chosen' : ''} ${isFate ? 'is-fate' : ''} ${!isRevealed ? 'is-veiled' : ''} ${isRevealed ? 'locked-card' : ''}`} disabled={isRevealed || game.chosen.length === 3} onClick={() => update((state) => chooseReadingCard(state, id))} aria-label={isRevealed ? `${card.name}, ${card.epithet}, chosen` : 'Turn over a tarot card'}>
                  <img src={isRevealed ? cardImage(id) : publicAsset('cards/oracle-thread-card-back.png')} alt={isRevealed ? `${card.name}, ${card.epithet}` : 'Face-down tarot card'} />
                  {isFate && <span className="card-ribbon">FATE</span>}
                  {isChosen && !isFate && <span className="card-ribbon">ALLY</span>}
                  {isRevealed && <span className="card-hover-note">{card.fate}</span>}
                </button>
              );
            })}
          </div>
          <div className="reading-footer">
            <div className="reading-selection">{chosenCardNames.length ? chosenCardNames.join(' · ') : 'Choose your fate'}</div>
            <button className="primary-action" disabled={game.chosen.length !== 3} onClick={() => update(beginReadingCircle)}><span>Begin the Reading</span><b>→</b></button>
          </div>
        </section>
      )}

      {game.screen === 'scene' && (
        <section className="scene-interlude" role="button" tabIndex={0} aria-label="Continue to the board" onClick={() => update(enterBoard)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') update(enterBoard); }}>
          <div className="interlude-copy">
            <div className="interlude-place">{chapter.place}</div>
            <h1>{chapter.title}</h1>
            <p className="interlude-subtitle">{chapter.subtitle}</p>
            <p className="interlude-story">{chapter.opening}</p>
            <div className="interlude-objective">{chapter.objective}</div>
            {game.descent && <div className="abyss-note">{game.secret ? depths[game.chapter].secret : <button className="quiet-action" onKeyDown={e=>e.stopPropagation()} onClick={e=>{e.stopPropagation(); update(readSecret)}}>Read the forbidden verse · +2 opening actions, +2 Thread · Boss gains range 3 and +1 damage</button>}</div>}
            <div className="encounter-note">{game.enemies.map(e =>
              <span key={e.id}><img src={enemyImage(e.id,game.chapter)} alt="" />{e.name}{(e.range ?? 1)>1 ? ' · R'+e.range : ''}</span>
            )}</div>
          </div>
        </section>
      )}

      {game.screen === 'battle' && (
        <section className="battle-screen">
          <header className="game-hud">
            <button className="pause-button" aria-label="Pause game" onClick={() => setPaused(true)}><span /><span /></button>
          </header>

          <div className="battle-main">
            <div className="board-column">
              {enemyOracle && <div className="oracle-omen"><img src={characterImage(enemyOracle.id, game.rareSkins)} alt="" /><div><small>THE FOE'S ORACLE · {oracle.title.toUpperCase()}</small><b>{enemyOracle.name}</b><span>{oracle.description}</span></div></div>}
              <div className="board-caption"><b>ROUND {game.turn}</b><i>{game.actions} ACTIONS ✦</i></div>
              <div className="board-frame">
                <div className="board-grid" role="grid" aria-label="Tactical board">
                  {Array.from({ length: 20 }, (_, cell) => {
                    const ally = game.allies.find((unit) => unit.cell === cell);
                    const enemy = game.enemies.find((unit) => unit.cell === cell && unit.hp > 0);
                    const terrain = [6, 8, 11, 13].includes(cell) ? 'terrain-stone' : '';
                    return (
                      <button key={cell} role="gridcell" className={`board-cell ${(game.chapter===2&&[6,8,12].includes(cell)||game.chapter===3&&cell===2)?"altar":""} ${terrain} ${ally ? 'has-ally' : ''} ${enemy ? 'has-enemy' : ''} ${ally && game.selectedAlly === ally.id ? 'selected-unit' : ''} ${enemy && game.selectedTarget === enemy.id ? 'targeted' : ''} ${game.moveMode && canMoveTo(cell) ? 'move-possible' : ''}`} onClick={() => update((state) => selectBoardCell(state, cell))}>
                        {ally && <span className={`unit-token ally-token ${game.enemies.some((foe) => foe.hp > 0 && !foe.stunned && enemyTargetId(foe) === ally.id && enemyWillStrike(foe)) ? 'ally-threatened' : ''}`} title={cardById(ally.id).name}><img src={characterImage(ally.id, game.rareSkins)} alt={cardById(ally.id).name} /><b>{cardById(ally.id).name}</b>{game.enemies.some((foe) => foe.hp > 0 && !foe.stunned && enemyTargetId(foe) === ally.id) && <small>MARKED</small>}</span>}
                        {enemy && <span className={`unit-token enemy-token ${enemyWillStrike(enemy) ? 'enemy-striking' : ''}`} title={`${enemy.name}: ${enemyIntent(enemy)}. ${enemy.hp} HP${enemy.ward > 0 ? `, ${enemy.ward} Ward` : ''}. Move the marked ally out of reach to dodge.`}><img src={enemyImage(enemy.id, game.chapter)} alt={enemy.name} /><b>{enemy.name}</b><small className="enemy-intent">{enemyIntent(enemy)}</small><em className="enemy-vitals">{enemy.hp} HP{enemy.ward > 0 ? ` · ${enemy.ward} WARD` : ''}</em></span>}
                        {!ally && !enemy && <span className="cell-mark">{terrain ? '✦' : ''}</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="board-hint">
                {['','Hold through turn 5 or clear · ','Hold all 3 gold altars or clear · ','Escort '+cardById(game.allies[0]?.id??'jason').name+' to gold or clear · ','Spare all through turn 4 or clear · ',''][game.chapter]}{game.actions === 0 ? 'End your turn · foes advance or strike now' : game.moveMode ? 'Step or swap with an adjacent ally · 1 action' : selectedCardOutOfRange ? `Move ${selectedCard?.name} within ${selectedCard ? cardRange(selectedCard) : 0} spaces of a foe` : selectedTarget ? `${selectedTarget.name} · ${selectedTarget.hp} HP · play a card` : game.enemies.some(e => e.id === 'chorus' && e.hp > 0) ? 'Stun or defeat the Chorus to stop it shielding Atropos (+3 Ward)' : 'Choose a foe, then play a card · move its ally into range'}
              </div>
              {game.log[0] && <div className={`battle-event ${willWasHit ? 'event-damage' : ''}`} aria-live="polite">{game.log.slice(0, 3).join('  ·  ')}</div>}
            </div>

          </div>

          <footer className="card-dock">
            <div className="bottom-hud">
              <div className="resource-strip" aria-label="Fate resources">
                <div className="bottom-chapter"><small>ACT {act}</small><b>{chapter.place}</b></div>
                <div className={`resource-chip will-chip ${willWasHit ? 'will-lost' : ''}`} title="Will"><img src={publicAsset('icons/will.png')} alt="Will" /><b>{game.will}<small>/{game.maxWill}</small></b></div>
                <div className="resource-chip" title="Thread"><img src={publicAsset('icons/thread.png')} alt="Thread" /><b>{game.thread}</b></div>
                <div className="resource-chip" title="Favor"><img src={publicAsset('icons/favor.png')} alt="Favor" /><b>{game.favor}</b></div>
                <div className="resource-chip" title="Burden"><img src={publicAsset('icons/burden.png')} alt="Burden" /><b>{game.burden}</b></div>
                <button className="rules-icon-button" aria-label="How to play" title="How to play" onClick={() => setShowRules(true)}>?</button>
              </div>
            <div className="hand-row">
              <div className="hand-zone">
                <div className="hand-zone-title">
                  <button className="gift-info" onClick={() => setShowRules(true)}>{game.difficulty} · {game.gifts.length} ✦{game.difficulty === 'Nemesis' && game.rescued && ' · Rescue spent'}</button>
                  <button className="gift-info cycle" title="Trade a selected card for a new draw once per round"
                    disabled={game.cycled || !selectedCard || !(game.drawPile.length || game.discard.length)}
                    onClick={() => update(cycleCard)}>↻ Cycle</button>
                </div>
                <div className="hand-cards">
                  {game.hand.map((id) => {
                    const card = cardById(id);
                    return <button key={id} className={`hand-card ${game.selectedCard === id ? 'hand-card-selected' : ''}`} onClick={() => update((state) => selectHandCard(state, id))} title={`${card.ability}: ${card.description}`}>
                      <img src={characterImage(id, game.rareSkins)} alt={`${card.name} tarot card`} />
                      <span className="hand-card-type">{game.stars?.includes(id)&&!game.invoked?.includes(id)?'★ ':''}{card.ability}</span>
                    </button>;
                  })}
                </div>
              </div>
              <div className="card-action-panel">
                <div className="selected-action-copy">
                  <span className="action-category">{selectedCard ? selectedCard.epithet : 'Your move'}</span>
                  <strong>{selectedCard ? selectedCard.ability : 'Choose a card'}</strong>
                  {selectedCard && <p>{selectedCardOutOfRange ? `Move ${selectedCard.name} within ${cardRange(selectedCard)} spaces of a foe.` : `${selectedCard.description}${game.stars?.includes(selectedCard.id)&&!game.invoked?.includes(selectedCard.id)?' · Star: +1 Ward':''}${cardNeedsTarget(selectedCard) ? ` · Range ${cardRange(selectedCard)}` : ` · Target a foe to add 2 damage (range ${cardRange(selectedCard)})`}`}</p>}
                </div>
                <button className="play-card-button" disabled={!selectedCard || game.actions < 1 || selectedCardOutOfRange} onClick={() => update(playSelectedCard)}><span>Play Card</span><b>↗</b></button>
                <button className="end-turn-button" onClick={() => update(endPlayerTurn)}><span>End Turn</span><small>↵</small></button>
              </div>
              <aside className="enemy-ledger" aria-label="Enemy status">
                <div className="enemy-ledger-list">
                  {game.enemies.filter((enemy) => enemy.hp > 0).map((enemy) => <div className="enemy-ledger-card" key={enemy.id}>
                    <img className="enemy-ledger-portrait" src={enemyImage(enemy.id, game.chapter)} alt="" />
                    <div className="enemy-ledger-copy"><b>{enemy.name}</b><span>{enemy.hp}/{enemy.maxHp} HP{enemy.range === 2 ? " · R2" : ""}{enemy.ward > 0 ? ` · ${enemy.ward} WARD` : ''}</span><div className="foe-health-bar"><i style={{ width: `${Math.max(0, (enemy.hp / enemy.maxHp) * 100)}%` }} /></div><small>{enemy.stunned ? 'STUNNED' : enemy.exposed ? `EXPOSED · ${enemyIntent(enemy)}` : enemyIntent(enemy)}</small></div>
                  </div>)}
                  {game.enemies.every((enemy) => enemy.hp <= 0) && <div className="enemy-field-clear">THE FIELD IS QUIET</div>}
                </div>
              </aside>
            </div>
            </div>
          </footer>
        </section>
      )}

      {game.screen === 'choice' && (
        <section className="story-choice-screen">
          <div className="choice-art"><img src={cardImage(game.descent ? depths[game.chapter].portrait : ['oedipus', 'medea', 'ariadne', 'athena', 'cassandra', 'persephone'][Math.min(game.chapter, chapters.length - 1)])} alt="" /></div>
          <div className="choice-copy"><Pearl n={15}/> · Act reward
            <div className="screen-kicker">THE FIELD IS QUIET <i>✦</i> ACT {act} COMPLETE</div>
            <h1>{chapter.choiceTitle}</h1>
            <p>{game.descent ? chapter.subtitle : chapter.opening}</p>
            <div className="choice-options">{storyChoices.map((choice) => <button key={choice.kind} className="choice-option" onClick={() => update((state) => resolveStoryChoice(state, choice.kind as 'mercy' | 'defiance' | 'reckoning' | 'rewrite' | 'accept'))}><span className="choice-sigil">✦</span><span><b>{choice.title}</b><small>{choice.text}</small></span><i>→</i></button>)}</div>
          </div>
        </section>
      )}

      {game.screen === 'recruit' && game.offers.length > 0 && (
        <section className="run-pick">
          <div className="screen-kicker">ACT {act} · {game.difficulty} · {game.will}/{game.maxWill} WILL</div>
          <h1>Choose a blessing</h1>
          <p>{game.bequest ? 'Your recruit inherits +4 damage. Choose a gift first.' : 'Keep one gift for this reading. Then recruit a companion.'}</p>
          <div className="run-options">
            {game.offers.map(id => <button key={id} onClick={() => update(state => takeGift(state,id))}>
              <img className="run-icon" src={`./icons/run/${id}.png`} alt="" /><b>{gifts[id][0]}</b><p>{gifts[id][1]}</p>
            </button>)}
          </div>
          <p>{game.gifts.map(id => gifts[id][0]).join('  ·  ')}</p>
        </section>
      )}
      {game.screen === 'recruit' && !game.offers.length && (
        <section className="recruit-screen">
          <div className="screen-kicker">BETWEEN THE ACTS <i>✦</i> A NEW NAME SURFACES</div>
          <h1>Who joins your reading?</h1>
          <p className="screen-intro">The next story asks for a different voice. Choose one character card to add to your circle.</p>
          <div className="recruit-grid">{game.recruitOptions.map((id) => {
            const card = cardById(id);
            return <button key={id} className="recruit-card" onClick={() => update((state) => recruitCard(state, id))}><img src={cardImage(id)} alt={`${card.name}, ${card.epithet}`} /><span className="recruit-copy"><b>Take {card.name}</b><small>{card.fate}</small><i>ADD TO THE CIRCLE →</i></span></button>;
          })}</div>
        </section>
      )}

      {game.screen === 'ending' && (
        <section className="ending-screen">
          <div className="ending-card"><img src={cardImage(game.destiny ?? 'apollo')} alt="Your first fate card" /><div className="ending-card-caption">THE CARD THAT BEGAN IT</div></div>
          <div className="ending-copy">
            <div className="screen-kicker">THE THREAD IS YOURS <i>✦</i> EPILOGUE</div>
            <h1>{game.endingTitle}</h1>
            <p>{game.endingText}</p>
            <div className="ending-ledger"><div><small>THREADS REWRITTEN</small><b>{game.rewrites}</b></div><div><small>FATES ACCEPTED</small><b>{game.acceptances}</b></div><div><small>FAVOR WON</small><b>{game.favor}</b></div><div><small>BURDEN CARRIED</small><b>{game.burden}</b></div></div>
            <div className="ending-actions"><button className="primary-action" onClick={()=>{setDown(!!game.descent);begin()}}><span>Begin Another Reading</span><b>↗</b></button><button className="quiet-action" onClick={() => openArchive('title')}>Visit the Card Archive <span>→</span></button></div>
          </div>
        </section>
      )}

      {game.screen === 'archive' && (
        <section className="archive-screen">
          <div className="archive-heading"><div><div className="screen-kicker">THE ILLUSTRATED DECK <i>✦</i> {archiveCardCount} CARDS</div><h1>The Card Archive</h1><p>Gods and tragic lives, the classic arcana of the old deck, the small cards of the everyday, and the echoes that answer from before Olympus.</p></div><button className="back-button" onClick={closeArchive}>← <span>RETURN</span></button></div>
          <div className="archive-grid">{cards.map((card) => <button key={card.id} className="archive-card" onClick={() => setArchiveCard(card)}><img src={characterImage(card.id, game.rareSkins)} alt={card.name} /><span>{card.name}</span></button>)}</div>
          <div className="minor-archive-heading"><small>THE MINOR ARCANA</small><span>Twenty nine illustrated signs of the everyday: will, bond, truth and keeping.</span></div>
          <div className="archive-grid minor-archive-grid">{minorArcana.map((card) => <article key={card.id} className="archive-card minor-archive-card"><img src={worn[card.id] ?? card.image} alt={card.name} /><span>{card.name}</span></article>)}</div>
          <div className="minor-archive-heading"><small>THE CLASSIC ARCANA</small><span>Twenty two old cards, I to XXII. The deck the world never stopped copying.</span></div>
          <div className="archive-grid minor-archive-grid">{classicArcana.map((card) => <button key={card.id} className="archive-card echo-archive-card" onClick={() => setArchiveClassic(card)}><img src={worn[card.id] ?? card.image} alt={card.name} /><span>{card.name}</span></button>)}</div>
          <div className="minor-archive-heading echo-archive-heading"><small>THE ANCIENT ECHOES <i>·</i> DLC</small><span>A power older than the gods. Twenty four cards that answer from before Olympus.</span></div>
          {echoHouses.map((house) => (
            <Fragment key={house.id}>
              <div className="echo-house-heading"><b>{house.title}</b><span>{house.blurb}</span></div>
              <div className="archive-grid minor-archive-grid echo-archive-grid">{ancientEchoes.filter((card) => card.house === house.id).map((card) => <button key={card.id} className="archive-card echo-archive-card" onClick={() => setArchiveEcho(card)}><img src={worn[card.id] ?? card.image} alt={card.name} /><span>{card.name}</span></button>)}</div>
            </Fragment>
          ))}
        </section>
      )}

      {archiveCard && game.screen === 'archive' && <div className="modal-backdrop" onClick={() => setArchiveCard(null)}><div className="card-detail-modal" onClick={(event) => event.stopPropagation()}><img src={characterImage(archiveCard.id, game.rareSkins)} alt={archiveCard.name} /><div className="card-detail-copy"><div className="screen-kicker">CHARACTER ARCANA</div><h2>{archiveCard.name}</h2><span>{archiveCard.epithet}</span><blockquote>“{archiveCard.fate}”</blockquote><div className="detail-ability"><small>{archiveCard.ability.toUpperCase()}</small><p>{archiveCard.description}</p></div><button className="quiet-action" onClick={() => setArchiveCard(null)}>Return to the deck <span>→</span></button></div><button className="close-modal" onClick={() => setArchiveCard(null)}>×</button></div></div>}

      {archiveEcho && game.screen === 'archive' && <div className="modal-backdrop" onClick={() => setArchiveEcho(null)}><div className="card-detail-modal echo-detail-modal" onClick={(event) => event.stopPropagation()}><img src={archiveEcho.image} alt={archiveEcho.name} /><div className="card-detail-copy"><div className="screen-kicker">ANCIENT ECHO <i>✦</i> {echoHouse(archiveEcho.house).title.toUpperCase()}</div><h2>{archiveEcho.name}</h2><span>{echoHouse(archiveEcho.house).blurb}</span><div className="echo-voice"><small>UPRIGHT</small><p>{archiveEcho.upright}</p></div><div className="echo-voice is-reversed"><small>REVERSED</small><p>{archiveEcho.reversed}</p></div><button className="quiet-action" onClick={() => setArchiveEcho(null)}>Return to the deck <span>→</span></button></div><button className="close-modal" onClick={() => setArchiveEcho(null)}>×</button></div></div>}

      {archiveClassic && game.screen === 'archive' && <div className="modal-backdrop" onClick={() => setArchiveClassic(null)}><div className="card-detail-modal echo-detail-modal" onClick={(event) => event.stopPropagation()}><img src={worn[archiveClassic.id] ?? archiveClassic.image} alt={archiveClassic.name} /><div className="card-detail-copy"><div className="screen-kicker">CLASSIC ARCANA <i>✦</i> {archiveClassic.numeral}</div><h2>{archiveClassic.name}</h2><span>The old deck, kept whole.</span><div className="echo-voice"><small>UPRIGHT</small><p>{archiveClassic.upright}</p></div><div className="echo-voice is-reversed"><small>REVERSED</small><p>{archiveClassic.reversed}</p></div><button className="quiet-action" onClick={() => setArchiveClassic(null)}>Return to the deck <span>→</span></button></div><button className="close-modal" onClick={() => setArchiveClassic(null)}>×</button></div></div>}

      {paused && game.screen !== 'archive' && (
        <div className="modal-backdrop pause-backdrop"><div className="pause-modal"><p>The moment holds. Your progress is saved between turns.</p><button className="primary-action" onClick={() => setPaused(false)}><span>Return to the Board</span><b>→</b></button><button className="quiet-action" onClick={() => setShowRules(true)}>Read the rules <span>?</span></button><button className="quiet-action" onClick={() => openArchive('pause')}>Open the card archive <span>⌘</span></button><button className="quiet-action return-title" onClick={() => { setGame(returnToTitle()); setPaused(false); }}>Return to title <span>↗</span></button></div></div>
      )}

      {showRules && <div className="modal-backdrop" onClick={() => setShowRules(false)}><div className="rules-modal" onClick={(event) => event.stopPropagation()}><button className="close-modal" onClick={() => setShowRules(false)}>×</button><div className="rules-prose"><h3>{game.difficulty} · Act {act}</h3>
          {game.gifts.map(id => <p key={id}><img className="gift-mini" src={`./icons/run/${id}.png`} alt="" /><strong>{gifts[id][0]}</strong> · {gifts[id][1]}</p>)}
          <p>Once per round, select a card and use Cycle to exchange it for a fresh draw for free if a spare card exists. On Nemesis, only one rescue is allowed per act.</p>
          <p>Each round grants two actions, plus one on Story and one from Act IV onward. Every card belongs to its named ally. Strike reaches 2 spaces; Bind and Rewrite reach 3; Oedipus reaches 4; Electra strikes at 2. Ward, Mend and other Insight cards can also strike for 2 damage at range 4 when you select a foe, while still using their support power. Play them without a target to focus on support.</p><p>Move one space or swap with a neighboring ally for one action. Select the same ally again to cancel. Move a card’s ally closer when its foe is out of range. Move a marked ally out of range when a foe is about to strike; the foe must spend its turn advancing instead.</p><p>At the end of your turn, each foe advances toward its marked ally or strikes within range. Bow Guards, Sun Seers and Ash Oracles reach two spaces. Other foes must be adjacent. A strike drains your Will by the damage shown beside the foe’s portrait. Your allies have no separate health bars; you are protecting your Will.</p><p>The foe draws one Oracle card for the whole reading. Its portrait and power stay visible above the board. Foes have more health now, and their Oracle may grant extra damage, Ward, healing, faster movement or added Burden.</p><p>Wards absorb damage. At zero Will, Thread saves you first, then Favor; each rescue adds Burden. If both are gone, the reading ends. Clear the board to choose how the story continues.</p></div><button className="primary-action" onClick={() => setShowRules(false)}><span>Understood</span><b>→</b></button></div></div>}
    </div>
  );
}

export default App;
