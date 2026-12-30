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
import atelier from './atelier.json';
import vanguard from './vanguard.json';
import rhapsody from './rhapsody.json';
const relics = ['apollo','athena','hades','medea','hermes','cassandra'].map(id=>{
 const future=['apollo','hades','hermes'].includes(id)
 return {id,film:future?'Neon Oracle':'Ash Sanctuary',line:cardById(id).fate,image:'./skins/'+id+'-'+(future?'cyberpunk':'wasteland')+'.png'}
})
const themes: Record<string, string> = {
  Metamorphosis: 'What we endure becomes what we are.',
  'Grand Tour': 'Six travelers at the edge of the known world. Each took a different road home.',
  Relics: 'Six rare portraits from the arcade and the ash sanctuary.',
  'Blue Blood': 'Nobility lies in the command of oneself.',
  Bestiarium: 'A field guide to six impossible creatures and the people they chose.',
  Lacrimosa: 'Six transmissions from a future of brass, magnetic tape and distant stars.',
  MUSE: 'Four issues. Twenty-four portraits. A myth caught in the light.',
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

const collectionNames = Object.keys(collections) as (keyof typeof collections)[];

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
export const exclusive=(f:Skin)=>["Blue Blood","MUSE","Kallisti","Vanguard","Eclipse","Anima Mundi","Mourning Star"].includes(seriesOf.get(f)!)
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
  const rows = aspects.map(label => ({
    label,
    skins: label ? current.filter(skin => 'aspect' in skin && skin.aspect === label) : current,
  }));
  const [query, search] = useState('');
  const matches = (skin: Skin) => {
    const fields = [skin.film, lookup(skin.id).name];
    if (hero) fields.push(seriesOf.get(skin)!);
    if ('author' in skin) fields.push(skin.author);
    const normalize = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').replaceAll('’', "'").toLowerCase();
    return normalize(fields.join(' ')).includes(normalize(query.trim()));
  };
  const [preview, show] = useState<Skin | null>(null);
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
        <small>{signs.has(current[0].id) ? 'SIX ARCANA' : collection === 'Blue Blood' ? 'THE LOOM OF STARS · LIMITED EDITION' : collection === 'Lacrimosa' ? 'ORACLE × PARABOLA' : collection === 'Vanguard' ? 'THE ABYSS · LIMITED EDITION' : current.length + ' PORTRAITS'}</small><h2>{collection}</h2>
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
      {!current.some(matches) && <p role="status">No matching skins.</p>}
      {rows.map(row => (
        <section key={row.label || collection} className="dream-row">
          {row.label && <h3 className="dream-row-title">{row.label}</h3>}
          <div className={hero ? 'dream-grid eclipse-grid' : collection === 'Kallisti' ? 'dream-grid kallisti-grid' : collection === 'Eclipse' || collection === 'Theophany' || collection in themes || collection === 'Phosphor' ? 'dream-grid eclipse-grid' : 'dream-grid'}>
            {row.skins.filter(matches).map(f =>
              <article key={f.image}>
                <button onClick={() => show(f)}><img loading="lazy" src={f.image} alt={lookup(f.id).name} />
                  <small>{hero ? seriesOf.get(f) : lookup(f.id).name}</small>{f.film}
                  {'author' in f && <em className="book-author">{f.author}</em>}</button>
                <button aria-pressed={worn[f.id] === f.image} disabled={!owns(f.image)&&(exclusive(f)||gold<costume)} onClick={() => toggle(f)}>{!owns(f.image)?exclusive(f)?"Merchant · Draw":<>Buy &amp; equip <Coin n={costume}/></>:worn[f.id] === f.image ? '✓ Equipped' : 'Equip'}</button>
              </article>)}
          </div>
        </section>
      ))}
      {preview && <div className="dream-preview" onClick={() => show(null)}>
        <div className="dream-pair">
          <img src={signs.get(preview.id)?.image ?? original(preview.id)} alt={lookup(preview.id).name + ' · Original'} />
          <img src={preview.image} alt={preview.film} />
        </div>
        <strong>{lookup(preview.id).name} · {preview.film}</strong>
        {'author' in preview && <em className="book-author">{preview.author}</em>}
        <p>{preview.line}</p>
        <button disabled={!owns(preview.image)&&(exclusive(preview)||gold<costume)} onClick={e => { e.stopPropagation(); toggle(preview); }}>{!owns(preview.image)?exclusive(preview)?"Merchant · Draw":<>Buy &amp; equip <Coin n={costume}/> / {gold}</>:worn[preview.id] === preview.image ? 'Remove' : 'Equip'}</button>
        <button>{hero ? 'Back to Character' : 'Back to Collection'}</button>
      </div>}
    </dialog>
  </>;
}
