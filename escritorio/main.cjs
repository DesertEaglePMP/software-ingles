// Ventana de escritorio: sirve la carpeta site desde un origen propio para que el progreso quede guardado.
const {app,BrowserWindow,protocol,net,session,shell}=require('electron');
const path=require('path'),{pathToFileURL}=require('url');
const ROOT=path.join(__dirname,'..','site');
protocol.registerSchemesAsPrivileged([{scheme:'rutac1',privileges:{standard:true,secure:true,supportFetchAPI:true,stream:true}}]);
const web=u=>{if(/^https:\/\//.test(u))shell.openExternal(u)};
function open(){
  const w=new BrowserWindow({width:1280,height:860,minWidth:360,minHeight:500,backgroundColor:'#ffd91a',autoHideMenuBar:true,webPreferences:{contextIsolation:true,nodeIntegration:false,sandbox:true}});
  w.webContents.setWindowOpenHandler(({url})=>{web(url);return{action:'deny'}});
  w.webContents.on('will-navigate',(e,url)=>{if(!url.startsWith('rutac1://app/')){e.preventDefault();web(url)}});
  w.loadURL('rutac1://app/index.html');
  return w;
}
if(!app.requestSingleInstanceLock())app.quit();
else{
  app.on('second-instance',()=>{const w=BrowserWindow.getAllWindows()[0];if(w){if(w.isMinimized())w.restore();w.focus()}});
  app.whenReady().then(()=>{
    protocol.handle('rutac1',r=>{const f=path.normalize(path.join(ROOT,decodeURIComponent(new URL(r.url).pathname)));if(!f.startsWith(ROOT+path.sep))return new Response('',{status:404});return net.fetch(pathToFileURL(f).toString())});
    const ok=(wc,p)=>['media','clipboard-sanitized-write'].includes(p)&&wc?.getURL().startsWith('rutac1://app/');
    session.defaultSession.setPermissionRequestHandler((wc,p,cb)=>cb(ok(wc,p)));
    session.defaultSession.setPermissionCheckHandler((wc,p)=>!!ok(wc,p));
    const w=open();
    if(process.env.RUTA_PRUEBA)w.webContents.once('did-finish-load',()=>setTimeout(async()=>{const t=await w.webContents.executeJavaScript("document.querySelectorAll('.map .cells a').length");console.log('UNIDADES',t);app.exit(t===40?0:1)},2500));
  });
  app.on('activate',()=>{if(!BrowserWindow.getAllWindows().length)open()});
  app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});
}
