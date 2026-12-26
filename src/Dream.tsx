import { useState } from 'react';
import { cardById } from './data';

import { cardImage as original } from './game';
import eclipse from './eclipse.json';
import dream from './dream.json';
import cinema from './cinema.json';

import kallisti from './kallisti.json';

// Keep each character's first skin as the default for Equip Set.
function byCharacter<T extends { id: string }>(skins: T[]) {
  return [...skins].sort((a, b) => cardById(a.id).name.localeCompare(cardById(b.id).name, 'en'));
}

const collections = {
  Dreamcatcher: byCharacter(dream),
  Afterimage: byCharacter(cinema),
  Kallisti: byCharacter(kallisti),
  Eclipse: byCharacter(eclipse),
};
const films = Object.values(collections).flat();

const collectionNames = Object.keys(collections) as (keyof typeof collections)[];

type Wardrobe = Record<string, string>;
const key = 'oracle.dream.v1';
export function loadDream(): Wardrobe {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '{}');
    return Object.fromEntries(films.filter(f => saved[f.id] === f.image).map(f => [f.id, f.image]));
  } catch { return {}; }
}

export function Dream({ worn, change }: { worn: Wardrobe; change: (next: Wardrobe) => void }) {
  const [collection, select] = useState<keyof typeof collections>('Afterimage');
  const [aspect, setAspect] = useState('');
  const current = collection === 'Eclipse' && aspect
    ? collections.Eclipse.filter(skin => skin.aspect === aspect)
    : collections[collection];
  const [query, search] = useState('');
  const [preview, show] = useState<typeof films[number] | null>(null);
  function equip(next: Wardrobe) {
    change(next);
    localStorage.setItem(key, JSON.stringify(next));
  }
  function equipSet() {
    const next: Wardrobe = {};
    for (const { id, image } of current) {
      if (!next[id] || worn[id] === image) next[id] = image;
    }
    equip({ ...worn, ...next });
  }
  function toggle({id, image}: typeof films[number]) {
    const next = {...worn};
    if (next[id] === image) delete next[id];
    else next[id] = image;
    equip(next);
  }
  return <>
    <button className="dream-open" onClick={() => document.querySelector<HTMLDialogElement>('#dream')?.showModal()}>✧ CARD SKINS</button>
    <dialog id="dream" onClose={() => { show(null); search(''); }}>
      <header>
        {collectionNames.map(key =>
          <button key={key} aria-pressed={collection === key}
            onClick={() => { select(key); search(''); setAspect(''); }}>{key}</button>)}
        <strong>{current.length} skins · {current.filter(f => worn[f.id] === f.image).length}/{new Set(current.map(f => f.id)).size} equipped</strong>
        <input value={query} placeholder={collection === 'Eclipse' ? 'Title or character' : 'Film or character'} onChange={e => search(e.target.value)} />
        <button onClick={equipSet}>Equip Set</button>
        <button onClick={() => equip({})}>Reset All Skins</button>
        <form method="dialog"><button>Back</button></form>
      </header>
      {collection === 'Eclipse' && <div className="afterimage-credit eclipse-credit">
        <small>ONE SUN · TWO VERDICTS</small><h2>Eclipse</h2>
        <p>Above the clouds they weighed the cost of peace. In the streets below they paid it.</p>
        {['', 'Reason', 'Vengeance'].map(side => <button key={side} aria-pressed={side === aspect}
          onClick={() => { setAspect(side); search(''); }}>{side || 'All'}</button>)}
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
          <small>ORACLE × ICONS</small>
          <h2>Kallisti</h2>
          <p>Two Golden Apple editions honoring the winning Afterimage portraits and their stories.</p>
        </div>
      )}
      <div className={collection === 'Kallisti' ? 'dream-grid kallisti-grid' : 'dream-grid'}>
        {current.filter(f => (f.film + cardById(f.id).name).toLowerCase().includes(query.trim().toLowerCase())).map(f =>
          <article key={f.image}>
            <button onClick={() => show(f)}><img loading="lazy" src={f.image} alt={cardById(f.id).name} />
              <small>{cardById(f.id).name}</small>{f.film}</button>
            <button aria-pressed={worn[f.id] === f.image} onClick={() => toggle(f)}>{worn[f.id] === f.image ? '✓ Equipped' : 'Equip'}</button>
          </article>)}
      </div>
      {preview && <div className="dream-preview" onClick={() => show(null)}>
        <div className="dream-pair">
          <img src={original(preview.id)} alt={cardById(preview.id).name + ' · Original'} />
          <img src={preview.image} alt={preview.film} />
        </div>
        <strong>{cardById(preview.id).name} · {preview.film}</strong>
        <p>{preview.line}</p>
        <button onClick={e => { e.stopPropagation(); toggle(preview); }}>{worn[preview.id] === preview.image ? 'Remove' : 'Equip'}</button>
        <button>Back to Collection</button>
      </div>}
    </dialog>
  </>;
}
