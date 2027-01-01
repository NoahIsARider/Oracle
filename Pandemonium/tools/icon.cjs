const fs=require('fs'),{PNG}=require('pngjs')
const src=PNG.sync.read(fs.readFileSync('docs/seal.png'))
const sizes=[16,24,32,48,64,128,256]
let hdr=Buffer.alloc(6+sizes.length*16),offset=hdr.length
hdr[2]=1;hdr[4]=sizes.length
let parts=sizes.map((n,i)=>{
 let p=new PNG({width:n,height:n})
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
 let sum=[0,0,0,0],count=0
 for(let j=Math.floor(y*src.height/n);j<Math.floor((y+1)*src.height/n);j++)
 for(let k=Math.floor(x*src.width/n);k<Math.floor((x+1)*src.width/n);k++){
 let a=(j*src.width+k)*4
 for(let c=0;c<3;c++)sum[c]+=src.data[a+c]*src.data[a+3]
 sum[3]+=src.data[a+3];count++
 }
 sum.forEach((v,c)=>p.data[4*(x+y*n)+c]=Math.round(v/(c===3?count:sum[3]||1)))
 }
 let data=PNG.sync.write(p),a=6+16*i
 if(n===256)fs.writeFileSync('docs/icon.png',data)
 hdr[a]=hdr[a+1]=n;hdr[a+4]=1;hdr[a+6]=32
 hdr.writeUInt32LE(data.length,a+8);hdr.writeUInt32LE(offset,a+12);offset+=data.length
 return data
})
fs.writeFileSync('game/art/pandemonium.ico',Buffer.concat([hdr,...parts]))

