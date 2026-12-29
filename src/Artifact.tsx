import './boards.css'
export const names='Nightshade|Wand of Selene|Ember vessel|Grimoire|Nemean helm|Shield of Delphi|Olympic standard|Laurel|Crystal of Delphi|Eye of truth|Incense|Astrolabe|Argo|North star|Anchor of Ithaca|Triton’s call|Diadem|Sceptre|Seal of Minos|Throne|Golden lyre|Last feather|Reed pipes|Iliad|Sun|Moon|Owl|Bull|Fountain|Almond tree|Olive|Sacred fire'.split('|')
export function Artifact({id}:{id:number}){
 return <i className="artifact" title={names[id]} role="img" aria-label={names[id]} style={{backgroundImage:'url(./loom/r'+(id<16?1:2)+'.png)',backgroundPosition:(id%4)*100/3+'% '+(Math.floor(id/4)%4)*100/3+'%'}}/>
}
