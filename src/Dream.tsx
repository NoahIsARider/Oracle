import {cover,rotating,issues} from './covers'
import {Pearl as Coin} from './Sigil';
import { scoped,prior } from './profile';
import {costume} from './loom';
import { useState } from 'react';
import { cardById, minorArcana, classicArcana } from './data';
import newSets from './newSets.json';
const signs = new Map([...minorArcana, ...classicArcana].map(c => [c.id, c]));
export const lookup = (id: string) => signs.get(id) ?? cardById(id);

import { cardImage as original } from './game';
import theophany from './theophany.json';
import phosphor from './phosphor.json';
import eclipse from './eclipse.json';
import evergreen from './evergreen.json';
import dream from './dream.json';
import cinema from './cinema.json';

import kallisti from './kallisti.json';

// Keep each character's first skin as the default for Equip Set.
function byCharacter<T extends { id: string }>(skins: T[]) {
  return [...skins].sort((a, b) => lookup(a.id).name.localeCompare(lookup(b.id).name, 'en'));
}

import grandTour from './grandtour.json';
import anima from './anima.json';
import vesper from './vesper.json';
import palimpsest from './palimpsest.json';
import deus from './deus.json';

import pentimento from './pentimento.json';
import primordial from './primordial.json';
import gossip from './gossip.json';
import trioditis from './trioditis.json';
import latent from './latent.json';
import penumbra from './penumbra.json';
import deadAir from './deadAir.json';
import highScore from './highScore.json';
import holidays from './holidays.json';
import realms from './realms.json';
import atelier from './atelier.json';
import vanguard from './vanguard.json';
import rhapsody from './rhapsody.json';
const relics = ['apollo','athena','hades','medea','hermes','cassandra'].map(id=>{
 const future=['apollo','hades','hermes'].includes(id)
 return {id,film:future?'Neon Oracle':'Ash Sanctuary',line:cardById(id).fate,image:'./skins/'+id+'-'+(future?'cyberpunk':'wasteland')+'.png'}
})
const themes: Record<string, string> = {
  Gossip: 'Six names in the spotlight. Listen closely to the shadows.',
  Trioditis: 'One goddess at the crossroads. Three lunar forms in Story and on the six paths.',
  Latent: 'Eighteen peel-apart prints from a forgotten casting call.',
  Penumbra: 'Eighteen faces caught between light and shadow.',
  'Dead Air': 'One red cable runs through eighteen lives on the night shift.',
  Noël: 'Snow outside, firelight within. There is room for one more at the hearth.',
  Masquerade: 'At midnight the gates of Hades open for trick-or-treaters.',
  'High Score': 'One coin buys three lives. The gods have been queuing since dawn.',
  'Fool’s Parade': 'On the first of April, even the king of the dead must wear the ears.',
  'Dolce Estate': 'Six postcards from the long, bright afternoon before the gods went home.',
  Bonbon: 'The gods have taken over a little pastry shop in Paris.',
  Duat: 'The sun crosses the kingdom of the dead in twelve hours. Six voices meet it there.',
  Yggdrasil: 'Between the roots and the crown, six lives hold a world together.',
  Babylon: 'Six strangers enter the blue gates beside the Euphrates.',
  Avalon: 'Six travelers find the island where old wounds come to rest.',
  Camelot: 'Six vows sworn by the lake. One thread leads out of the court.',
  Pandemonium: 'Beneath the burning vault, even the judges must confess.',
  Arcanum: 'The salon opens at midnight. Leave your shadow at the door.',
  Metamorphosis: 'What we endure becomes what we are.',
  'Grand Tour': 'Six travelers at the edge of the known world. Each took a different road home.',
  Relics: 'Six rare portraits from the arcade and the ash sanctuary.',
  'Blue Blood': 'Nobility lies in the command of oneself.',
  Bestiarium: 'A field guide to six impossible creatures and the people they chose.',
  Lacrimosa: 'Twelve transmissions from a future of brass, magnetic tape and distant stars.',
  MUSE: 'Five issues · 42 covers. Orpheus, Aphrodite and Zagreus change covers in Story and on the six paths.',
  Opus: 'Six paintings, six lives caught in the instant before the story changes.',
  Eden: 'The gods are gone. At dawn and dusk, the living write the first lines of a new epic.',
  Apocrypha: 'Six forbidden gospels survived in the margins of a single prayer book.',
  Wunderkammer: 'Twelve trades, twelve silhouettes. A private showing after the museum closes.',
  Vanguard: 'The Titans power the engines below. Above the clouds, their children learn to fly.',
  Rhapsody: 'Nine stages. In two of them, a white lily rests on an empty chair.',
  Pentimento: 'Six watercolours. Beneath each face, a life the city tried to paint over.',
  Primordial: 'Before the first temples, the earth itself wore their faces.',
  'Anima Mundi': 'Feather, coral, velvet moss. The living world dresses its gods.',
  Vesper: 'The palace falls. Each guest wears what remains of a sacred relic.',
  Palimpsest: 'Above them, the old stories in pigment. Below, the same hands in silk.',
  'Mourning Star': "The gods have gone ahead of their light.",
  'Mayfair': "Six stories from the first days of May.",
  'Hallowtide': "A Halloween edition. Six tales best read after dark.",
  'Chroma': "Six classic arcana in vermilion and ultramarine.",
  'Deus Ex Machina': 'The gods were dead. For centuries, the machines received our prayers in silence. Then we offered flesh, and the statues drew breath.',
};

const collections = {
  Gossip: gossip,
  Trioditis: trioditis,
  Latent: latent,
  Penumbra: penumbra,
  'Dead Air': deadAir,
  'High Score': highScore,
  ...holidays,
  ...realms,
  Metamorphosis: atelier.Metamorphosis,
  'Grand Tour': grandTour,
  'Blue Blood': atelier['Blue Blood'],
  Bestiarium: atelier.Bestiarium,
  Lacrimosa: atelier.Lacrimosa,
  MUSE: atelier.MUSE,
  Relics: byCharacter(relics),
  Opus: atelier.Opus,
  Eden: atelier.Eden,
  Apocrypha: byCharacter(atelier.Apocrypha),
  Wunderkammer: atelier.Wunderkammer,
  Vanguard: byCharacter(vanguard),
  Rhapsody: byCharacter(rhapsody),
  Pentimento: byCharacter(pentimento),
  Primordial: byCharacter(primordial),
  'Mourning Star': byCharacter(newSets['Mourning Star']),
  'Mayfair': byCharacter(newSets['Mayfair']),
  'Hallowtide': byCharacter(newSets['Hallowtide']),
  'Chroma': byCharacter(newSets['Chroma']),
  Dreamcatcher: byCharacter(dream),
  Afterimage: byCharacter(cinema),
  Kallisti: byCharacter(kallisti),
  Eclipse: byCharacter(eclipse),
  Evergreen: byCharacter(evergreen),
  Theophany: byCharacter(theophany),
  Phosphor: byCharacter(phosphor),
  'Anima Mundi': byCharacter(anima),
  Vesper: byCharacter(vesper),
  Palimpsest: byCharacter(palimpsest),
  'Deus Ex Machina': byCharacter(deus),
};
type Skin = (typeof collections)[keyof typeof collections][number];
export const skins: Skin[] = Object.values(collections).flat();

const formNames=(skin:Skin)=>skin.id==='hecate'?['Waxing','Full Moon','Waning']:issues
const museTitles = ['L’ALLURE', 'FIN DE SIÈCLE', ...issues.map(name => name.toUpperCase())]
const millennium = new Set(['thetis','ismene','pasiphae','deianira','pylades','helios'])
const museRows: {label:string; phase:number; skins:Skin[]}[] = museTitles.map((title, index) => ({
  label: `MUSE ${['I','II','III','IV','V'][index]} · ${title}`,
  phase: Math.max(0, index - 2),
  skins: atelier.MUSE.filter(skin => {
    if (rotating(skin.image)) return index >= 2
    const theme = issues.indexOf(skin.film)
    return index === (theme >= 0 ? theme + 2 : millennium.has(skin.id) ? 1 : 0)
  }),
}))
function issueName(skin: Skin, phase: number) {
  if (seriesOf.get(skin) !== 'MUSE') return ''
  return museRows.find(row => row.phase === phase && row.skins.some(item => item === skin))?.label
}

const collectionNames = Object.keys(collections) as (keyof typeof collections)[];
const grades:Record<string,string[]>={
 Divine:[...Object.keys(realms),'Gossip','Trioditis','Latent','Penumbra','MUSE','Blue Blood','Metamorphosis','Anima Mundi','Wunderkammer'],
 Chosen:['Dead Air','High Score',...Object.keys(holidays),'Lacrimosa','Bestiarium','Grand Tour','Eden','Apocrypha','Vanguard','Mourning Star','Deus Ex Machina','Vesper','Palimpsest','Kallisti'],
 Favored:['Opus','Rhapsody','Primordial','Pentimento','Afterimage','Phosphor','Theophany','Eclipse'],
 Mortal:['Evergreen','Dreamcatcher','Relics']
}
export const grade=(series:string)=>Object.keys(grades).find(k=>grades[k].includes(series))

export const seriesOf = new Map<Skin, string>();
const portraits = new Map<string, Skin[]>();
for (const title of collectionNames) {
  for (const skin of collections[title]) {
    seriesOf.set(skin, title);
    if (signs.has(skin.id)) continue;
    if (!portraits.has(skin.id)) portraits.set(skin.id, []);
    portraits.get(skin.id)!.push(skin);
  }
}
export const exclusive=(f:Skin)=>[...Object.keys(realms),'Gossip','Trioditis','Latent','Penumbra',"Blue Blood","MUSE","Kallisti","Vanguard","Eclipse","Anima Mundi","Mourning Star"].includes(seriesOf.get(f)!)
const characters = [...portraits.keys()].sort((a,b) => lookup(a).name.localeCompare(lookup(b).name, 'en'));

type Wardrobe = Record<string, string>;
const key = 'oracle.dream.v1';
export function loadDream(): Wardrobe {
  try {
    const saved = JSON.parse(prior(key) || '{}');
    return Object.fromEntries(skins.filter(f => saved[f.id] === f.image).map(f => [f.id, f.image]));
  } catch { return {}; }
}

export function Dream({ worn, change, gold, owns, purchase }: { gold:number; owns:(image:string)=>boolean; purchase:(image:string)=>boolean; worn: Wardrobe; change: (next: Wardrobe) => void }) {
  const [collection, select] = useState<keyof typeof collections>('Afterimage');
  const [hero, setHero] = useState('');
  const current: Skin[] = hero ? portraits.get(hero)! : collections[collection];
  const aspects = hero ? [''] : collection === 'Blue Blood' ? ['MEMENTO MORI','WILDLIFE'] : collection === 'Vanguard' ? ['Titan Depths', 'Sky Fleet']
    : collection === 'Eclipse' ? ['Reason', 'Vengeance'] : [''];
  const rows = !hero && collection === 'MUSE' ? museRows : aspects.map(label => ({
    label,
    phase: 0,
    skins: label ? current.filter(skin => 'aspect' in skin && skin.aspect === label) : current,
  }));
  const [query, search] = useState('');
  const matches = (skin: Skin, label: string) => {
    const issue = label || issueName(skin, 0) || ''
    const fields = [skin.film, lookup(skin.id).name, issue];
    if (issue === museRows[1].label) fields.push('Y2K')
    if (hero && rotating(skin.image)) fields.push(...formNames(skin))
    if (hero) fields.push(seriesOf.get(skin)!);
    if ('author' in skin) fields.push(skin.author);
    const normalize = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').replaceAll('’', "'").toLowerCase();
    return normalize(fields.join(' ')).includes(normalize(query.trim()));
  };
  const visibleRows = rows.map(row => ({
    ...row, skins: row.skins.filter(skin => matches(skin, row.label)),
  })).filter(row => row.skins.length)
  const [preview, show] = useState<Skin | null>(null);
  const [phase,setPhase]=useState(0)
  function equip(next: Wardrobe) {
    change(next);
    localStorage.setItem(scoped(key), JSON.stringify(next));
  }
  function equipSet() {
    const next: Wardrobe = {};
    for (const { id, image } of current) {
      if (owns(image) && (!next[id] || worn[id] === image)) next[id] = image;
    }
    equip({ ...worn, ...next });
  }
  function toggle({id, image}: Skin) {
    if(!owns(image) && (skins.some(f=>f.image===image&&exclusive(f)) || !purchase(image)))return;
    const next = {...worn};
    if (next[id] === image) delete next[id];
    else next[id] = image;
    equip(next);
  }
  return <>
    <button className="dream-open" onClick={() => document.querySelector<HTMLDialogElement>('#dream')?.showModal()}>✧ CARD SKINS</button>
    <dialog id="dream" onClose={() => { show(null); search(''); }}>
      <header>
        <button className="series-trigger" popoverTarget="series">✧　{hero ? 'Series' : collection}　▾</button>
        <button className="hero-trigger" popoverTarget="characters">♙　{hero ? lookup(hero).name : 'Character'}　▾</button>
        <div id="characters" popover="auto">
          <h3>Gods &amp; Heroes</h3>
          {characters.map(id => <button key={id} aria-pressed={hero === id} onClick={e => {
            setHero(id); search('');
            document.getElementById('characters')?.hidePopover();
            e.currentTarget.closest('dialog')?.scrollTo(0,0);
          }}>{lookup(id).name}<span>{portraits.get(id)!.length}</span></button>)}
        </div>
        <div id="series" popover="auto">
          {[false,true].map(divination => <section key={String(divination)}>
            <h3>{divination ? 'Divination' : 'Gods & Heroes'}</h3>
            {collectionNames.filter(k => signs.has(collections[k][0].id) === divination).map(k =>
              <button key={k} aria-pressed={!hero && collection === k} onClick={e => {
                setHero(''); select(k); search('');
                document.getElementById('series')?.hidePopover();
                e.currentTarget.closest('dialog')?.scrollTo(0,0);
              }}>{k}<span>{collections[k].length}</span></button>)}
          </section>)}
        </div>
        <strong><Coin n={gold}/> · {current.length} skins · {current.filter(f => worn[f.id] === f.image).length}/{new Set(current.map(f => f.id)).size} equipped</strong>
        <input value={query} placeholder={hero ? 'Series or title' : signs.has(current[0].id) ? 'Title or card' : collection in themes ? 'Title or character' : collection === 'Theophany' ? 'Deity or character' : collection === 'Phosphor' ? 'Series or character' : collection === 'Evergreen' ? 'Book, author or character' : collection === 'Eclipse' ? 'Title or character' : 'Film or character'} onChange={e => search(e.target.value)} />
        {hero ? <button disabled={!worn[hero]} onClick={() => {
          const next = {...worn}; delete next[hero]; equip(next);
        }}>Restore Original</button> : <button disabled={!current.some(f=>owns(f.image))} onClick={equipSet}>Equip Owned</button>}
        <button onClick={() => equip({})}>Reset All Skins</button>
        <form method="dialog"><button>Back</button></form>
      </header>
      {hero ? <div className="afterimage-credit theophany-credit">
        <small>ALL SERIES</small><h2>{lookup(hero).name}</h2>
      </div> : <>
      {themes[collection] && <div className="afterimage-credit theophany-credit">
        <small>{signs.has(current[0].id) ? 'SIX ARCANA' : collection === 'High Score' ? 'ORACLE × WhatTheDeck' : collection in holidays ? 'HOLIDAY · LIMITED EDITION' : collection === 'Blue Blood' ? 'THE LOOM OF STARS · LIMITED EDITION' : collection === 'Lacrimosa' ? 'ORACLE × PARABOLA' : collection === 'Vanguard' ? 'THE ABYSS · LIMITED EDITION' : current.length + ' PORTRAITS'}</small><h2>{collection}</h2>
        <p>{themes[collection]}</p>
      </div>}
      {collection === 'Phosphor' && <div className="afterimage-credit phosphor-credit">
        <small>TWELVE SERIES</small><h2>Phosphor</h2>
        <p>The last episode aired years ago. The glass is still lit.</p>
      </div>}
      {collection === 'Theophany' && <div className="afterimage-credit theophany-credit">
        <small>TWELVE DIVINE PORTRAITS</small><h2>Theophany</h2>
        <p>Under a stranger’s crown, what gives a god away?</p>
      </div>}
      {collection === 'Evergreen' && <div className="afterimage-credit evergreen-credit">
        <small>ORACLE × WILDFIRE</small><h2>Evergreen</h2>
        <p>Each guest left a book behind. Someone has signed the register in your name.</p>
      </div>}
      {collection === 'Eclipse' && <div className="afterimage-credit eclipse-credit">
        <small>ONE SUN · TWO VERDICTS</small><h2>Eclipse</h2>
        <p>Above the clouds they weighed the cost of peace. In the streets below they paid it.</p>
      </div>}
      {collection === 'Afterimage' && (
        <div className="afterimage-credit">
          <small>ORACLE × ICONS</small>
          <h2>Afterimage</h2>
          <p>When the screen goes dark, what stays with you?</p>
        </div>
      )}
      {collection === 'Kallisti' && (
        <div className="afterimage-credit">
          <small>GOLDEN APPLE AWARDS</small>
          <h2>Kallisti</h2>
          <p>Three award-winning portraits from Afterimage and Dreamcatcher.</p>
        </div>
      )}
      </>}
      {!visibleRows.length && <p role="status">No matching skins.</p>}
      {visibleRows.map(row => (
        <section key={row.label || collection} className="dream-row">
          {row.label && <h3 className="dream-row-title">{row.label}</h3>}
          <div className={hero ? 'dream-grid eclipse-grid' : collection === 'Kallisti' ? 'dream-grid kallisti-grid' : collection === 'Eclipse' || collection === 'Theophany' || collection in themes || collection === 'Phosphor' ? 'dream-grid eclipse-grid' : 'dream-grid'}>
            {row.skins.map(f =>
              <article key={f.image}>
                <button onClick={() => {setPhase(row.phase);show(f)}}><img loading="lazy" src={cover(f.image,row.phase)} alt={lookup(f.id).name} />
                  <small>{hero ? seriesOf.get(f) : lookup(f.id).name}</small>{f.film}
                  {grade(seriesOf.get(f)!) && <em className="book-author">{grade(seriesOf.get(f)!)}</em>}
                  {'author' in f && <em className="book-author">{f.author}</em>}</button>
                <button aria-pressed={worn[f.id] === f.image} disabled={!owns(f.image)&&(exclusive(f)||gold<costume)} onClick={() => toggle(f)}>{!owns(f.image)?exclusive(f)?"Merchant · Draw":<>Buy &amp; equip <Coin n={costume}/></>:worn[f.id] === f.image ? '✓ Equipped' : 'Equip'}</button>
              </article>)}
          </div>
        </section>
      ))}
      {preview && <div className="dream-preview" onClick={() => show(null)}>
        <div className="dream-pair">
          <img src={signs.get(preview.id)?.image ?? original(preview.id)} alt={lookup(preview.id).name + ' · Original'} />
          <img src={cover(preview.image,phase)} alt={preview.film} />
        </div>
        <strong>{[grade(seriesOf.get(preview)!),lookup(preview.id).name,issueName(preview,phase),issues.includes(preview.film) && seriesOf.get(preview)==='MUSE' ? '' : preview.film].filter(Boolean).join(' · ')}</strong>
        {rotating(preview.image)&&<div onClick={e=>e.stopPropagation()}>{formNames(preview).map((name,i)=><button key={name} aria-pressed={phase===i} onClick={()=>setPhase(i)}>{phase===i?'◆ ':''}{name}</button>)}</div>}
        {'author' in preview && <em className="book-author">{preview.author}</em>}
        <p>{preview.line}</p>
        <button disabled={!owns(preview.image)&&(exclusive(preview)||gold<costume)} onClick={e => { e.stopPropagation(); toggle(preview); }}>{!owns(preview.image)?exclusive(preview)?"Merchant · Draw":<>Buy &amp; equip <Coin n={costume}/> / {gold}</>:worn[preview.id] === preview.image ? 'Remove' : 'Equip'}</button>
        <button>{hero ? 'Back to Character' : 'Back to Collection'}</button>
      </div>}
    </dialog>
  </>;
}
