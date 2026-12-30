/// <reference types="vite/client" />
import {paths,all,fresh,type Book} from './loom'

const studio=import.meta.env.DEV && import.meta.env.VITE_ORACLE_STUDIO==='1'
// Preserve the last ordinary chronicle without mixing collections or Studio data.
const priorSlot=localStorage.getItem('oracle.loom.active.player')
const slot=studio?'Studio':priorSlot==='II'||priorSlot==='III'?priorSlot:'I'
export const testing=studio
export const scoped=(id:string)=>'oracle.loom.v1.'+slot+'.'+id
export function prior(key:string){
 return localStorage.getItem(scoped(key))??(slot==='I'?localStorage.getItem(key):null)
}
const key=scoped('book')
export function readBook():Book{
 const raw=localStorage.getItem(key)
 if(raw){
   const book=JSON.parse(raw)
   if(book.version!==1)throw Error('Unknown save version')
   // Before The Last Thread the fourth guardian's card was the only persistent Mythic trophy.
   book.paths.forEach((p:Book['paths'][number],i:number)=>{
     p.mythic ??= p.wins>0 && book.owned.includes(paths[i][4].split(' ')[3])
   })
   if(testing) for(const hero of all) {
     if(!book.owned.includes(hero)){book.owned.push(hero);book.deck.push(hero)}
     if(!book.stars.includes(hero))book.stars.push(hero)
   }
   return {pearls:0,...book}
 }
 const b=fresh(testing)
 if(testing){b.pearls=500;b.stars=[...b.owned];b.paths.forEach(p=>{p.xp=36})}
 if(slot==='I'){
   for(const id of ['oracle.abyss.v1','oracle.the-thread-of-thebes.save.v1']){
     try{
       const run=JSON.parse(localStorage.getItem(id)??'null')
       for(const hero of [...(run?.collection??[]),...(run?.chosen??[])]){
         if(!b.owned.includes(hero)){b.owned.push(hero);b.deck.push(hero)}
       }
     }catch{/* An invalid legacy run must not block the other route. */}
   }
   try{b.skins=Object.values(JSON.parse(localStorage.getItem('oracle.dream.v1')??'{}'))}catch{/* keep originals */}
 }
 return b
}
export function saveBook(book:Book){localStorage.setItem(key,JSON.stringify(book))}

