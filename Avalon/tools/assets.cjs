const {PNG}=require('pngjs'),fs=require('fs')
for(const [src,out] of [['matte','frame'],['marks','icons']]){
 const png=PNG.sync.read(fs.readFileSync('tools/'+src+'.png')),d=png.data
 for(let i=0;i<d.length;i+=4){
 const r=d[i],g=d[i+1],b=d[i+2]
 if(src==='marks'){
 d[i+3]=Math.min(255,Math.max(0,(r-45)*1.5))
 d[i]=255;d[i+1]=220;d[i+2]=151
 }else if(g>Math.max(r,b)+18){
 d[i+3]=Math.max(0,255-(g-Math.max(r,b)-18)*3)
 d[i+1]=Math.max(r,b)
 }
 }
 fs.writeFileSync('game/art/'+out+'.png',PNG.sync.write(png))
}
