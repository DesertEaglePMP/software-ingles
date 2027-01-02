// Graba, corta en silencio y pide al corrector que revise la pronunciación. El audio no sale del dispositivo.
import {P,local} from './platform.js';
let w,n=0;const wait={};
const fail=()=>{for(const k in wait){wait[k].no(Error('motor'));delete wait[k]}w=null};
function call(m){if(!w){w=new Worker(new URL('../voz/trabajador.js',import.meta.url),{type:'module'});w.onmessage=({data})=>{const p=wait[data.id];delete wait[data.id];data.error?p?.no(Error(data.error)):p?.ok(data.r)};w.onerror=fail}
  return new Promise((ok,no)=>{const id=++n;wait[id]={ok,no};w.postMessage({...m,id})})}
export const warm=()=>call({}).then(()=>true,()=>false);
export const check=(pcm,text)=>call({pcm,text});
export const canCheck=()=>!!navigator.mediaDevices?.getUserMedia&&'MediaRecorder'in window&&'Worker'in window;
// En el celular el reconocimiento de voz y la grabación no pueden usar el micrófono a la vez.
export const canBoth=()=>canCheck()&&!P.native&&!/Android|iPhone|iPad|Mobile/.test(navigator.userAgent)&&!(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)&&(!P.inClaude||local.get('mic')===true);
export const micErr=e=>/NotFound|Devices/.test(e?.name)?'No encontré un micrófono en este equipo.':/NotAllowed|Security/.test(e?.name)?P.inClaude?'El micrófono no está permitido aquí. Si acabas de dar permiso, pulsa Grabar otra vez. En la app móvil de Claude no está disponible: usa la página web.':'El micrófono está bloqueado. Permítelo en el candado de la barra de direcciones o en los ajustes de la app.':'No se pudo usar el micrófono. Cierra otras apps que lo estén usando.';
let now=null;
export const cancelRec=()=>{const r=now;now=null;r?.kill()};
// onLevel(0..1) mientras se habla; onSilence() una vez, cuando hubo voz y luego silencio.
export async function startRec({onLevel,onSilence,hold=1500,max=45}={}){
  cancelRec();const me={kill(){this.dead=true}};now=me;
  const s=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:false,autoGainControl:true}});
  const off=()=>s.getTracks().forEach(t=>t.stop());if(me.dead){off();throw{name:'Abort'}}
  local.set('mic',true);
  const C=new(window.AudioContext||window.webkitAudioContext)();C.resume?.();const an=C.createAnalyser();an.fftSize=1024;C.createMediaStreamSource(s).connect(an);
  const m=new MediaRecorder(s),b=[];m.ondataavailable=e=>e.data.size&&b.push(e.data);m.start(250);
  const buf=new Float32Array(1024);let floor=.01,loud=0,quiet=0,t0=Date.now(),fired=false;
  const iv=setInterval(()=>{an.getFloatTimeDomainData(buf);let e=0;for(const x of buf)e+=x*x;e=Math.sqrt(e/1024);floor=Math.min(.03,e<floor?e*.5+floor*.5:floor*1.01);const on=e>Math.max(.012,floor*3);if(on){loud+=50;quiet=0}else quiet+=50;onLevel?.(Math.min(1,e*7));
    if(!fired&&((loud>250&&quiet>hold)||Date.now()-t0>max*1000)){fired=true;onSilence?.()}},50);
  const end=()=>{clearInterval(iv);off();C.close?.().catch(()=>{});if(now===me)now=null};
  me.kill=()=>{me.dead=true;try{m.stop()}catch{}end()};
  return{async stop(){if(me.dead)return null;await new Promise(r=>{m.onstop=r;try{m.stop()}catch{r()}});const blob=new Blob(b,{type:m.mimeType});
    try{const a=await C.decodeAudioData(await blob.arrayBuffer());const O=new OfflineAudioContext(1,Math.max(1,Math.ceil(a.duration*16000)),16000),q=O.createBufferSource();q.buffer=a;q.connect(O.destination);q.start();const pcm=(await O.startRendering()).getChannelData(0);return{pcm,url:URL.createObjectURL(blob)}}finally{end()}},kill:me.kill}
}
