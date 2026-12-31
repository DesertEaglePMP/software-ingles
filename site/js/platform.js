// Una sola capa para tres entornos: artefacto de Claude, web/PWA y app nativa (Capacitor).
const native=()=>window.Capacitor?.isNativePlatform?.()?window.Capacitor.Plugins:null;
const inClaude=!!window.claude?.use;
const use=n=>inClaude?Promise.race([window.claude.use(n).catch(()=>null),new Promise(r=>setTimeout(()=>r(null),15000))]):Promise.resolve(null);
export const P={inClaude,ready:{},get native(){return !!native()}};
export const wait=ms=>new Promise(r=>setTimeout(r,ms));
const caps={};
export async function initCaps(){
  await Promise.all(['db','user','sample','tts','dictation','downloads','mcp'].map(async n=>{caps[n]=await use(n);P.ready[n]=!!caps[n]}));
}
export const cap=n=>caps[n];

/* ---------- almacenamiento ---------- */
const LK='rutac1.';
export const local={get(k){try{return JSON.parse(localStorage.getItem(LK+k))}catch{return null}},set(k,v){try{localStorage.setItem(LK+k,JSON.stringify(v));return true}catch{return false}},del(k){try{localStorage.removeItem(LK+k)}catch{}}};

/* ---------- voz: lectura ---------- */
export const voice={accent:'en-US',rate:1};
let token=0;
const CV={W:'airy',M:'rounded',M2:'buttery',N:undefined};
export const chunks=(t,n)=>{const s=t.match(/[^.!?;]+[.!?;]*["'”’)]*\s*|\S+/g)||[t];const o=[];let c='';for(let x of s){while(x.length>n){const k=x.lastIndexOf(' ',n);const at=k>0?k:n;if(c){o.push(c);c=''}o.push(x.slice(0,at));x=x.slice(at)}if((c+x).length>n&&c){o.push(c);c=''}c+=x}if(c.trim())o.push(c);return o};
let sysV=[];const loadV=()=>{try{sysV=speechSynthesis.getVoices()}catch{}};if('speechSynthesis'in window){loadV();speechSynthesis.addEventListener?.('voiceschanged',loadV)}
function pick(sp){const a=voice.accent;const m=sysV.filter(v=>v.lang.replace('_','-').startsWith(a)),e=m.length?m:sysV.filter(v=>v.lang.startsWith('en'));if(!e.length)return null;const good=[...e].sort((x,y)=>/natural|google|premium|enhanced|siri/i.test(y.name)-/natural|google|premium|enhanced|siri/i.test(x.name));const fem=/female|samantha|zira|aria|jenny|sonia|karen|hazel|libby|natasha|victoria|susan|google us english/i,mas=/\bmale|daniel|david|guy|ryan|james|george|mark|william|alex|fred/i;const w=sp==='W'||sp==='N'?fem:mas;const c=good.filter(v=>w.test(v.name));return(sp==='M2'?c[1]:c[0])||good[sp==='W'||sp==='N'?0:Math.min(1,good.length-1)]}
export const canSpeak=()=>!!caps.tts||!!native()?.TextToSpeech||'speechSynthesis'in window;
export async function stopSpeak(){token++;try{caps.tts?.stop()}catch{}try{speechSynthesis.cancel()}catch{}try{await native()?.TextToSpeech?.stop()}catch{}}
// lines: [{s:'W'|'M'|'M2'|'N', t:'texto'}]; onLine(i) al empezar cada línea. Devuelve true si terminó.
export async function speak(lines,{rate=voice.rate,onLine}={}){
  if(typeof lines==='string')lines=[{s:'N',t:lines}];
  await stopSpeak();const me=token;
  const n=native()?.TextToSpeech;
  if(caps.tts&&voice.accent==='claude'||caps.tts&&!('speechSynthesis'in window&&sysV.length)){
    for(let i=0;i<lines.length;i++){
      for(const c of chunks(lines[i].t,1500)){if(me!==token)return false;onLine?.(i);
        try{await caps.tts.speak(c,{voice:CV[lines[i].s],rate:Math.min(1.5,Math.max(.7,rate)),language:'en'})}catch(e){if(me!==token)return false;if(e?.code==='viewer_stopped')return false;throw e}}}
    return me===token;
  }
  if(n){for(let i=0;i<lines.length;i++)for(const c of chunks(lines[i].t,400)){if(me!==token)return false;onLine?.(i);await n.speak({text:c,lang:voice.accent==='claude'?'en-US':voice.accent,rate,pitch:lines[i].s==='M'?.85:lines[i].s==='M2'?.95:1.05,volume:1,category:'playback'})}return me===token}
  if(!('speechSynthesis'in window))throw{code:'no_voice'};
  for(let i=0;i<lines.length;i++){const v=pick(lines[i].s);for(const c of chunks(lines[i].t,190)){if(me!==token)return false;onLine?.(i);
    await new Promise((ok,no)=>{const u=new SpeechSynthesisUtterance(c.trim());u.lang=v?.lang||'en-US';if(v)u.voice=v;u.rate=rate;u.pitch=lines[i].s==='M'?.85:lines[i].s==='M2'?.75:1;let on=0;const t=setTimeout(()=>{if(!on&&!speechSynthesis.speaking)no({code:'no_voice'})},5000);u.onstart=()=>on=1;u.onend=()=>{clearTimeout(t);ok()};u.onerror=e=>{clearTimeout(t);me!==token||/interrupt|cancel/.test(e.error)?ok():no({code:e.error})};speechSynthesis.speak(u)})}}
  return me===token;
}

/* ---------- voz: dictado ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
export const canListen=()=>!!caps.dictation||!!native()?.SpeechRecognition||(!inClaude&&!!SR&&!/Electron/.test(navigator.userAgent));
let stopFn=null;
export const stopListen=async()=>{const f=stopFn;stopFn=null;if(f)await f()};
// Llamar directamente desde un clic. on(texto) recibe el texto acumulado; end(code) al terminar.
export function listen(on,end){
  let done='';const d=caps.dictation;const fin=c=>{stopFn=null;end?.(c)};
  if(d){let started=false,offs=[];const off=()=>offs.forEach(f=>{try{f?.()}catch{}});offs=[d.onPartial(({text})=>on((done+' '+text).trim())),d.onFinal(({text})=>{done=(done+' '+text).trim();on(done)}),d.onState(({state})=>{if(state==='idle'&&started){off();fin()}})];
    stopFn=async()=>{try{await d.stop()}catch{}off();end?.()};
    d.start().then(()=>started=true).catch(e=>{off();fin(e?.code||'error')});return}
  const n=native()?.SpeechRecognition;
  if(n){(async()=>{try{const p=await n.requestPermissions();if(p.speechRecognition!=='granted')return fin('not_granted');await n.removeAllListeners();await n.addListener('partialResults',r=>{if(r.matches?.[0])on(r.matches[0])});stopFn=async()=>{try{await n.stop()}catch{}await wait(350);n.removeAllListeners();end?.()};await n.start({language:'en-US',partialResults:true,popup:false})}catch(e){fin(String(e?.message||'error'))}})();return}
  if(!SR){fin('unavailable');return}
  const r=new SR();r.lang=voice.accent.startsWith('en')?voice.accent:'en-US';r.continuous=true;r.interimResults=true;let live=true;
  r.onresult=e=>{let f='',p='';for(let i=0;i<e.results.length;i++)(e.results[i].isFinal?f+=e.results[i][0].transcript+' ':p+=e.results[i][0].transcript);on((done+' '+f+p).replace(/\s+/g,' ').trim());r._f=f};
  r.onerror=e=>{if(e.error==='not-allowed'||e.error==='audio-capture'||e.error==='network'){live=false;fin(e.error)}};
  r.onend=()=>{if(live){done=(done+' '+(r._f||'')).trim();r._f='';try{r.start()}catch{fin()}}};
  stopFn=async()=>{live=false;try{r.stop()}catch{}await wait(350);end?.()};
  try{r.start()}catch{fin('error')}
}
/* grabarse y escucharse (web y app; no en el artefacto) */
export const canRecord=()=>!inClaude&&!!navigator.mediaDevices?.getUserMedia&&'MediaRecorder'in window;
export async function record(){const s=await navigator.mediaDevices.getUserMedia({audio:true});const m=new MediaRecorder(s),b=[];m.ondataavailable=e=>b.push(e.data);m.start();return()=>new Promise(r=>{m.onstop=()=>{s.getTracks().forEach(t=>t.stop());r(URL.createObjectURL(new Blob(b,{type:m.mimeType})))};m.stop()})}

/* ---------- IA ---------- */
export const canAI=()=>!!caps.sample||!!local.get('key');
export async function ask(input,{json,onText,signal}={}){
  let text='';
  if(caps.sample){const r=await caps.sample(input,{onText:onText?({text})=>onText(text):undefined,signal,modelTier:'default',cache:false});text=r.text}
  else{const key=local.get('key');if(!key)throw{code:'no_ai'};
    const messages=typeof input==='string'?[{role:'user',content:input}]:input;
    const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',signal,headers:{'content-type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:local.get('model')||'claude-sonnet-5-6',max_tokens:6000,messages})});
    const j=await r.json().catch(()=>({}));if(!r.ok)throw{code:r.status===401?'bad_key':r.status===429?'rate_limited':'error',message:j.error?.message};text=(j.content||[]).filter(c=>c.type==='text').map(c=>c.text).join('');onText?.(text)}
  if(!json)return text;
  const a=text.indexOf('{'),b=text.lastIndexOf('}');try{return JSON.parse(text.slice(a,b+1))}catch{throw{code:'bad_json'}}
}
export const aiErr=e=>({not_granted:'No diste permiso para usar Claude en esta página.',rate_limited:'Llegaste al límite de uso por ahora. Espera unos minutos y vuelve a intentar.',bad_key:'La clave de API no es válida. Revísala en Enlaces.',no_ai:'Aquí no hay conexión con la IA. Agrega una clave en Enlaces o copia el texto para revisarlo en claude.ai.',bad_json:'La respuesta llegó incompleta. Intenta otra vez.'}[e?.code]||'No se pudo completar la revisión. Tu respuesta sigue guardada; intenta otra vez.');

/* ---------- archivos ---------- */
export async function save(filename,data){
  if(inClaude){if(!caps.downloads)throw{code:'unavailable'};await caps.downloads.save({filename,data});return}
  const blob=data instanceof Blob?data:new Blob([data]);const n=native();
  if(n?.Filesystem&&n?.Share){const b64=await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result.split(',')[1]);f.readAsDataURL(blob)});const w=await n.Filesystem.writeFile({path:filename,data:b64,directory:'CACHE'});await n.Share.share({title:filename,files:[w.uri]});return}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);
}
