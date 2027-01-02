export const issues=['After Dark','Noir','New Romantics']
export const models=['orpheus','aphrodite','zagreus']
export type Editions=Record<string,number>
export function rotating(image:string){
  return image==='./skins/trioditis/hecate.png' || models.some(id=>image==='./skins/muse/'+id+'.png')
}
export function cover(image:string,phase=0){
  return phase && rotating(image) ? image.replace('.png','-'+phase+'.png') : image
}
export function advance(previous:Editions={},ids:string[],first=1){
  const next={...previous}
  for(const id of ids)if(id==='hecate'||models.includes(id))next[id]=id in next?(next[id]+1)%3:first
  return next
}
