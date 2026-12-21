import { useState } from 'react';
import { cardById } from './data';

import { cardImage as original } from './game';
import films from './dream.json';

type Wardrobe = Record<string, string>;
const key = 'oracle.dream.v1';
export function loadDream(): Wardrobe {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '{}');
    return Object.fromEntries(films.filter(f => saved[f.id] === f.image).map(f => [f.id, f.image]));
  } catch { return {}; }
}

export function Dream({ worn, change }: { worn: Wardrobe; change: (next: Wardrobe) => void }) {
  const [bonus, setBonus] = useState(false);
  const [query, search] = useState('');
  const [preview, show] = useState<typeof films[number] | null>(null);
  function equip(next: Wardrobe) {
    change(next);
    localStorage.setItem(key, JSON.stringify(next));
  }
  function toggle({id, image}: typeof films[number]) {
    const next = {...worn};
    if (next[id] === image) delete next[id];
    else next[id] = image;
    equip(next);
  }
  return <>
    <button className="dream-open" onClick={() => document.querySelector<HTMLDialogElement>('#dream')?.showModal()}>✧ DREAMCATCHER</button>
    <dialog id="dream" onClose={() => { show(null); search(''); setBonus(false); }}>
      <header>
        <strong>Dreamcatcher · {Object.keys(worn).length}/49</strong>
        <button aria-pressed={bonus} onClick={() => setBonus(!bonus)}>Bonus Films</button>
        <input value={query} placeholder="Film or character" onChange={e => search(e.target.value)} />
        <button onClick={() => equip(bonus
          ? {...worn, ...Object.fromEntries(films.filter(f => f.bonus).map(f => [f.id, f.image]))}
          : Object.fromEntries([...films].reverse().map(f => [f.id, f.image])))}>
          {bonus ? 'Equip Bonus Set' : 'Equip Set'}</button>
        <button onClick={() => equip({})}>Restore Defaults</button>
        <form method="dialog"><button>Back</button></form>
      </header>
      <div className="dream-grid">
        {films.filter(f => (!bonus || f.bonus) && (f.film + cardById(f.id).name).toLowerCase().includes(query.trim().toLowerCase())).map(f =>
          <article key={f.image}>
            <button onClick={() => show(f)}><img loading="lazy" src={f.image} alt={cardById(f.id).name} />
              <small>{f.bonus && '✧ '}{cardById(f.id).name}</small>{f.film}</button>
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
