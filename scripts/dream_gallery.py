"""Generate the offline catalogue and README gallery from game data."""
import base64
import json
import re
from pathlib import Path

films = json.loads(Path('src/dream.json').read_text(encoding='utf8'))
names = dict(re.findall(r"id: '([^']+)', name: '([^']+)'", Path('src/data.ts').read_text(encoding='utf8')))
assert len(set(f['film'] for f in films)) == len(films) == 71
assert len(set(f['id'] for f in films)) == 49
page = ['''<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>捕梦网 · Oracle</title>
<style>
*{box-sizing:border-box}body{margin:auto;background:#0e1018;color:#f6e6ce;font:17px/1.7 Georgia,"Songti SC",serif;text-align:center}
header{background:radial-gradient(ellipse at top,#493047,transparent 75%);padding:50px 0 24px}
h1{font-size:52px;letter-spacing:.28em;margin:0}small,span,figcaption{color:#dcb87c;letter-spacing:.14em;font-size:13px}
nav{position:sticky;top:0;background:#10111bf5;padding:12px;z-index:2;border-block:1px solid #ad87514d}
input,button{color:inherit;font:inherit;background:#24202b;border:1px solid #947450;padding:.35em .8em}
input{width:min(55vw,350px);margin-right:16px}
main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr));max-width:1540px;gap:20px;margin:24px auto;padding:0 16px}
article{background:linear-gradient(#211f2b,#171821);border:1px solid #98765166;padding:20px 10px}
h2{font-size:23px;line-height:1.3;margin:.4em 0 .8em}section{display:flex;justify-content:center;gap:10px}
figure{margin:0}img{height:min(102vw,405px);display:block;cursor:zoom-in}p{margin:1em auto 0;max-width:19em}
dialog{background:#10111b;border:1px solid #af844b;color:inherit}dialog::backdrop{background:#04040aee}dialog img{height:min(80vh,105vw);cursor:zoom-out}button{margin-top:10px;cursor:pointer}
</style><header><small>ORACLE　✧　DREAMCATCHER</small><h1>捕梦网</h1>49 位角色　·　71 款电影皮肤　·　点击图片放大</header>
<nav><input type="search" placeholder="片名 / 角色中文名 / English" aria-label="搜索"><span>71 / 71</span></nav><main>''']
md = ['## Dreamcatcher · 捕梦网', '', 'Open **捕梦网** on the title screen or in the Card Archive. Choose a film, compare both portraits, and equip a look. The full set applies the first look for each character. Your choices persist across runs.', '', '[Download the offline gallery / 下载离线对照画册](https://github.com/NoahIsARider/Oracle/releases/download/v2.4.0/Dreamcatcher.html)', '', '| Character · 角色 | Original · 原皮 | Dreamcatcher · 捕梦网 | Film · 电影与配文 |','|---|:---:|:---:|---|']
for n,f in enumerate(films,1):
    i,cn,film,line = (f[k] for k in ['id','name','film','line'])
    name = names[i]
    a,b = f'public/cards/{i}.png','public/'+f['image'][2:]
    md.append(f'| {cn}<br>{name} | <img src="{a}" height="290" alt="{name}"> | <img src="{b}" height="290" alt="{film}"> | **{n:02} · {film}**<br>{line} |')
    page.append(f'<article><small>{n:02}　{cn} · {name}</small><h2>《{film}》</h2><section>')
    for file,label in [(a,'原皮'),(b,'捕梦网')]:
        data=base64.b64encode(Path(file).read_bytes()).decode()
        page.append(f'<figure><img loading="lazy" alt="{cn} {label}" src="data:image/png;base64,{data}"><figcaption>{label}</figcaption></figure>')
    page.append(f'</section><p>{line}</p></article>')
page.append('''</main><dialog><section></section><button>关闭</button></dialog><script>
const dialog=document.querySelector('dialog');
document.querySelector('main').onclick=e=>{
 if(e.target.tagName!=='IMG')return;
 dialog.querySelector('section').replaceChildren(...Array.from(e.target.closest('section').children,x=>x.cloneNode(true)));
 dialog.showModal()
};
dialog.onclick=()=>dialog.close();
document.querySelector('input').oninput=e=>{
 let count=0;
 for(const card of document.querySelectorAll('article')){
 card.hidden=!card.textContent.toLowerCase().includes(e.target.value.trim().toLowerCase());
 if(!card.hidden)count++
 }
 document.querySelector('nav span').textContent=count+' / 71'
};
</script></html>''')
Path('release').mkdir(exist_ok=True)
Path('release/Dreamcatcher.html').write_text('\n'.join(page),encoding='utf8')
readme=Path('README.md')
s=readme.read_text(encoding='utf8').replace('Oracle 2.3.0','Oracle 2.4.0')
if '## What 2.4 adds' not in s:
    s=s.replace('## What 2.3 adds','## What 2.4 adds\n\n[**Dreamcatcher · 捕梦网**](#dreamcatcher--捕梦网) brings 71 film-inspired costumes to all 49 character cards. Each has a Chinese vignette and a side-by-side preview.\n\n## What 2.3 adds')
readme.write_text(s.split('## Dreamcatcher · 捕梦网')[0].rstrip()+'\n\n'+'\n'.join(md)+'\n',encoding='utf8')
