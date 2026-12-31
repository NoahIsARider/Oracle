const {app,BrowserWindow}=require('electron')
const path=require('path')
app.setName('Oracle Avalon')
app.setPath('userData',path.join(app.getPath('appData'),'Oracle Avalon'))
app.setAppUserModelId('games.avalon.oracle2')
app.whenReady().then(()=>{
const w=new BrowserWindow({show:!process.argv.includes('--smoke'),icon:path.join(__dirname,'game/art/avalon.ico'),width:1500,height:960,minWidth:1050,minHeight:700,backgroundColor:'#101d1d',autoHideMenuBar:true,webPreferences:{sandbox:true,contextIsolation:true,nodeIntegration:false}})
w.webContents.setWindowOpenHandler(()=>({action:'deny'}))
w.loadFile('game/index.html').then(async()=>{
 if(process.argv.includes('--smoke')){
 const ok=await w.webContents.executeJavaScript(`(async()=>{document.querySelector('[data-i="deck"]').click();await Promise.all([...document.images].map(i=>i.decode()));return document.querySelectorAll('.card').length===48})()`)
 app.exit(ok?0:1)
 }
}).catch(()=>app.exit(2))
})
app.on('window-all-closed',()=>app.quit())
