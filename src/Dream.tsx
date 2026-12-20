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
    <button className="dream-open" onClick={() => document.querySelector<HTMLDialogElement>('#dream')?.showModal()}>✧ 捕梦网 · DREAMCATCHER</button>
    <dialog id="dream" onClose={() => { show(null); search(''); }}>
      <header>
        <strong>捕梦网 · {Object.keys(worn).length}/49</strong>
        <input value={query} placeholder="搜索片名或角色名" onChange={e => search(e.target.value)} />
        <button onClick={() => equip(Object.fromEntries([...films].reverse().map(f => [f.id, f.image])))}>全套穿戴</button>
        <button onClick={() => equip({})}>恢复默认</button>
        <form method="dialog"><button>返回</button></form>
      </header>
      <div className="dream-grid">
        {films.filter(f => (f.film + f.name + cardById(f.id).name).toLowerCase().includes(query.trim().toLowerCase())).map(f =>
          <article key={f.image}>
            <button onClick={() => show(f)}><img loading="lazy" src={f.image} alt={cardById(f.id).name} />
              <small>{f.name}</small>{f.film}</button>
            <button aria-pressed={worn[f.id] === f.image} onClick={() => toggle(f)}>{worn[f.id] === f.image ? '✓ 已穿戴' : '穿戴'}</button>
          </article>)}
      </div>
      {preview && <div className="dream-preview" onClick={() => show(null)}>
        <div className="dream-pair">
          <img src={original(preview.id)} alt={preview.name + ' · 原画'} />
          <img src={preview.image} alt={preview.film} />
        </div>
        <strong>{preview.name} · 《{preview.film}》</strong>
        <p>{preview.line}</p>
        <button onClick={e => { e.stopPropagation(); toggle(preview); }}>{cardById(preview.id).name} · {preview.film} · {worn[preview.id] === preview.image ? '卸下' : '穿戴'}</button>
        <button>返回展厅</button>
      </div>}
    </dialog>
  </>;
}
