import {P,cap,local,speak,stopSpeak,listen,stopListen,canListen,canSpeak,voice,wait} from './platform.js';
export const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const md=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<i class="en">$1</i>');
export const DAY=864e5;
export const day=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export const norm=s=>String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9%£$' -]/g,' ').replace(/\s+/g,' ').trim();
const exp={"n't":' not',"'re":' are',"'ll":' will',"'m":' am',"'ve":' have'};
export const same=(a,b)=>{const f=s=>norm(s).replace(/can't/g,'cannot').replace(/won't/g,'will not').replace(/n't|'re|'ll|'m|'ve/g,m=>exp[m]).replace(/can not/g,'cannot').replace(/-/g,' ').replace(/\s+/g,' ').trim();return f(a)===f(b)};
export const shuf=(a,seed)=>{a=[...a];let h=2166136261;for(const c of String(seed??Math.random()))h=Math.imul(h^c.charCodeAt(0),16777619);for(let i=a.length-1;i>0;i--){h=Math.imul(h^(h>>>15),2246822507)>>>0;const j=h%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
let tt;export const toast=m=>{$('#toast').textContent=m;clearTimeout(tt);tt=setTimeout(()=>$('#toast').textContent='',4200)};
const IC={check:'M2 9l2.200-2.200L7 9.600 13.800 3 16 5.200 7 14z',x:'M3 5l2-2 4 4 4-4 2 2-4 4 4 4-2 2-4-4-4 4-2-2 4-4z',lock:'M4 8V6a5 5 0 0 1 10 0v2h1v8H3V8zM6.200 8h5.600V6a2.800 2.800 0 0 0-5.600 0z',flag:'M3 1h2v1h10l-3 4 3 4H5v7H3z',words:'M2 5h9v11H2zM7 1h9v11h-3.500V3.500H7z',say:'M2 2h14v10H8l-4 4v-4H2z',ear:'M2 10a7 7 0 0 1 14 0v6h-4v-6h2a5 5 0 0 0-10 0h2v6H2z',book:'M1 3h7v12H1zM10 3h7v12h-7z',road:'M6 1h6l4 16H2zM8 3v3h2V3zM8 8v3h2V8zM8 13v3h2v-3z',dots:'M1 7h4v4H1zM7 7h4v4H7zM13 7h4v4h-4z',flame:'M9 1c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 2 1.500 2C8 7 7 4 9 1z',star:'M9 1l2.400 5 5.600.700-4.100 3.800 1.100 5.500L9 13.300 4 16l1.100-5.500L1 6.700 6.600 6z',cup:'M4 1h10v2h3v3a4 4 0 0 1-3.500 4A5 5 0 0 1 10 12.500V15h3v2H5v-2h3v-2.500A5 5 0 0 1 4.500 10 4 4 0 0 1 1 6V3h3z',down:'M7.5 2h3v6H14l-5 5-5-5h3.5zM3 14h12v2H3z',play:'M4 2l12 7-12 7z',stop:'M3 3h12v12H3z',mic:'M9 1a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V4a3 3 0 0 1 3-3zM3 9h1.6a4.4 4.4 0 0 0 8.8 0H15a6 6 0 0 1-5.2 5.9V17H8.2v-2.1A6 6 0 0 1 3 9z',pause:'M3 2h4v14H3zM11 2h4v14h-4z'};
export const ic=n=>`<svg class="i" viewBox="0 0 18 18" aria-hidden="true"><path fill-rule="evenodd" d="${IC[n]}"/></svg>`;
export const sayBtn=(t,l='Escuchar')=>`<button class="ic" data-say="${esc(t)}" aria-label="${l}">${ic('play')}</button>`;
export const enS=t=>`<button class="say en" data-say="${esc(t)}" title="Escuchar">${esc(t)}</button>`;

/* ---------- datos ---------- */
export const D={};
const load=n=>fetch(`data/${n}.json`).then(r=>{if(!r.ok)throw Error(n);return r.json()});
export async function loadData(){const[l,w,b,...x]=await Promise.all(['course','words','books','toefl','toefl-2','toefl-3','ielts','ielts-2','ielts-3'].map(load));D.levels=l;D.words=w;D.books=b;D.toefl=x.slice(0,3);D.ielts=x.slice(3);D.units=D.levels.flatMap(l=>l.units.map(u=>({...u,lv:l.id})));D.unit=Object.fromEntries(D.units.map(u=>[u.id,u]));D.word=Object.fromEntries(D.words.map(w=>[w.id,w]));D.form={};for(const w of D.words)D.form[w.w.toLowerCase()]=w.id}
const bc={};export const loadBook=id=>bc[id]??=load('book-'+id).catch(e=>{delete bc[id];throw e});
export const wordOf=id=>D.word[id]||S.my[id];

/* ---------- estado: cada registro lleva t; al unir gana el más reciente ---------- */
const SEC=['prof','units','cards','errs','att','days','my','pos','work','son','les','xp'];
export const S=Object.fromEntries(SEC.map(k=>[k,{}]));
S.sync='local';
const dirty=new Set;let col=null,saving=false,timer;
const mergeInto=(k,src)=>{for(const[i,v]of Object.entries(src||{})){const c=S[k][i];if(k==='xp'){const o=S.xp[i]={...c,t:Math.max(c?.t||0,v.t||0)};for(const f of['x','l','r','h'])o[f]=Math.max(c?.[f]||0,+v[f]||0)}else if(k==='days'){if(!c||v.m>c.m)S[k][i]={...v}}else if(!c||(v.t||0)>(c.t||0))S[k][i]=structuredClone(v)}};
export const put=(k,i,v)=>{S[k][i]={...v,t:Date.now()};dirty.add(k);prune(k);local.set(k,S[k]);clearTimeout(timer);timer=setTimeout(flush,2500)};
function prune(k){const lim={errs:250,att:80,work:60}[k];if(!lim)return;const e=Object.entries(S[k]);if(e.length>lim)for(const[i]of e.sort((a,b)=>a[1].t-b[1].t).slice(0,e.length-lim))delete S[k][i]}
export const prof=(k,v)=>v===undefined?S.prof[k]?.v:put('prof',k,{v});
export function initLocal(){for(const k of SEC)mergeInto(k,local.get(k))}
export async function initRemote(){const db=cap('db'),u=cap('user');if(!db||!u)return;const id=await u.id().catch(()=>null);if(!id)return;const c=db.collection('data/users/'+id);
  try{for(const k of SEC){const s=await c.doc(k).get();if(s.exists)mergeInto(k,s.data().v);local.set(k,S[k])}col=c;S.sync='cloud';for(const k of SEC)if(Object.keys(S[k]).length)dirty.add(k);flush()}catch{S.sync='error'}}
export async function flush(){if(!col||saving||!dirty.size)return;saving=true;const ks=[...dirty];
  for(const k of ks){dirty.delete(k);try{const s=await col.doc(k).get();if(s.exists)mergeInto(k,s.data().v);prune(k);await col.doc(k).set({v:JSON.parse(JSON.stringify(S[k]))});S.sync='cloud'}catch(e){dirty.add(k);S.sync='error'}}
  saving=false;if(dirty.size)timer=setTimeout(flush,15000)}
export const exportState=()=>Object.fromEntries(SEC.map(k=>[k,S[k]]));
export const importState=o=>{if(!o||typeof o!=='object'||!SEC.some(k=>o[k]&&typeof o[k]==='object'))throw Error('formato');for(const k of SEC)if(o[k]&&typeof o[k]==='object'){mergeInto(k,o[k]);dirty.add(k);local.set(k,S[k])}flush()};

/* ---------- tiempo de estudio: cuenta solo minutos con actividad ---------- */
let last=Date.now();for(const e of['pointerdown','keydown','scroll'])addEventListener(e,()=>last=Date.now(),{passive:true,capture:true});export const alive=()=>last=Date.now();
setInterval(()=>{if(document.hidden||Date.now()-last>9e4)return;const d=day();put('days',d,{m:(S.days[d]?.m||0)+.5})},30000);
export const streak=()=>{const on=d=>S.days[day(d)]?.m>=1||S.xp[day(d)]?.l>0;let n=0,d=new Date();if(!on(d))d=new Date(+d-DAY);while(on(d)){n++;d=new Date(+d-DAY)}return n};

/* ---------- repaso espaciado (variante de SM-2) ---------- */
export const due=()=>{const n=Date.now();return Object.entries(S.cards).filter(([i,c])=>!c.off&&c.d<=n&&wordOf(i)).sort((a,b)=>a[1].d-b[1].d).map(e=>e[0])};
export const addCard=i=>{if(!S.cards[i]||S.cards[i].off)put('cards',i,{d:Date.now(),i:0,e:2.5,r:0,l:0})};
export const nextInt=(c,g)=>{const e=Math.max(1.3,c.e+[-.2,-.15,0,.12][g]);let i;if(g===0)i=0;else if(!c.r)i=[0,1,1,4][g];else if(c.r===1)i=[0,2,4,7][g];else i=Math.max(c.i+1,Math.round(c.i*[0,1.2,e,e*1.3][g]));return{e,i:Math.min(i,365)}};
export const grade=(id,g)=>{const c=S.cards[id],n=nextInt(c,g);put('cards',id,{d:Date.now()+(n.i?n.i*DAY-36e5*4:6e5),i:n.i,e:n.e,r:g?c.r+1:0,l:c.l+(g?0:1)})};
export const learned=()=>Object.values(S.cards).filter(c=>!c.off&&c.i>=21).length;

/* ---------- errores ---------- */
export const addErr=(key,o)=>put('errs',key,{...o,n:0,due:Date.now()+DAY*2,at:day()});
export const errDue=()=>Object.entries(S.errs).filter(([,e])=>e.n<3&&e.due<=Date.now());
export const hitErr=(key,ok)=>{const e=S.errs[key];if(!e)return;const n=ok?e.n+1:0;put('errs',key,{...e,n,due:Date.now()+DAY*[2,7,21,0][n]})};

/* ---------- voz en la página ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(!b)return;e.preventDefault();play([{s:'N',t:b.dataset.say}])});
export const play=async(lines,o)=>{alive();try{return await speak(lines,o)}catch(e){toast(e?.code==='rate_limited'?'La voz llegó a su límite por ahora. Cambia a una voz del dispositivo en Enlaces.':'Este dispositivo no pudo reproducir la voz. Prueba otra voz en Enlaces.');throw e}};

/* ---------- cuadro para hablar: voz a texto, siempre editable ---------- */
export function speakBox(el,{secs=0,auto=false,id='sp',onEnd,ph='Tu voz aparecerá aquí como texto. También puedes escribir.'}={}){
  const ok=canListen();el.innerHTML=`<div class="row" style="margin-bottom:10px">${ok?`<button type="button" class="pri" data-m>${ic('mic')}<span>Hablar</span></button>`:''}<b class="clock" data-c ${secs?'':'hidden'}></b>${ok?'':'<span class="small mut">Aquí no hay reconocimiento de voz: di tu respuesta en voz alta y escríbela tal como la dijiste. Chrome o Edge en computadora sí lo tienen.</span>'}</div><textarea id="${id}" style="min-height:110px" lang="en" aria-label="Transcripción de tu respuesta" placeholder="${ph}"></textarea>`;
  const ta=$('textarea',el),b=$('[data-m]',el),c=$('[data-c]',el);let on=false,left=secs,iv,base='',ended=false;
  const show=()=>c.textContent=`${left} s`;if(secs)show();
  const stop=async()=>{if(!on)return;on=false;if(b){b.classList.remove('rec');$('span',b).textContent='Hablar otra vez'}await stopListen()};
  const tick=()=>{if(!secs||iv)return;iv=setInterval(async()=>{alive();left--;show();if(left<=0){clearInterval(iv);if(!ended){ended=true;await stop();onEnd?.(ta.value.trim())}}},1000)};
  const start=()=>{if(on)return stop();stopSpeak();on=true;base=ta.value?ta.value+' ':'';b.classList.add('rec');$('span',b).textContent='Detener';tick();
    listen(t=>{ta.value=base+t;ta.dispatchEvent(new Event('input'))},code=>{on=false;b.classList.remove('rec');$('span',b).textContent='Hablar otra vez';if(code&&code!=='stopped')toast(/not/.test(code)?'El micrófono no está permitido aquí. Puedes escribir tu respuesta.':'No se pudo usar el micrófono. Puedes escribir tu respuesta.')})};
  b?.addEventListener('click',start);
  return{get text(){return ta.value.trim()},set text(v){ta.value=v},start:()=>ok?start():tick(),tick,async done(){clearInterval(iv);ended=true;await stop();return ta.value.trim()},ta}
}
export const similarity=(ref,hyp)=>{const f=s=>norm(s).replace(/[-']/g,' ').split(/\s+/).filter(Boolean),a=f(ref),b=f(hyp);const m=[...Array(a.length+1)].map((_,i)=>[i,...Array(b.length).fill(0)]);for(let j=0;j<=b.length;j++)m[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  const hit=new Set;let i=a.length,j=b.length;while(i>0&&j>0){if(a[i-1]===b[j-1]&&m[i][j]===m[i-1][j-1]){hit.add(i-1);i--;j--}else if(m[i][j]===m[i-1][j-1]+1){i--;j--}else if(m[i][j]===m[i-1][j]+1)i--;else j--}
  return{score:a.length?Math.max(0,1-m[a.length][b.length]/a.length):0,words:a.map((w,k)=>[w,hit.has(k)])}};
export const simHTML=r=>r.words.map(([w,ok])=>ok?esc(w):`<b class="hl">${esc(w)}</b>`).join(' ');

/* ---------- cuestionario con respuesta inmediata ---------- */
export const gapHTML=(q,inp)=>esc(q).replace('___',inp);
export function quiz(el,items,{src='',onDone,errors=true,keyOf}={}){
  let i=0,right=0;const miss=[];
  const next=()=>{if(i>=items.length)return onDone({right,total:items.length,miss});
    const it=items[i],key=keyOf?keyOf(it,i):`${src}.${i}`;const seed=key+day();
    el.innerHTML=`<div class="row sp small mut" style="margin-bottom:8px"><span>Pregunta ${i+1} de ${items.length}</span><span>${right} correctas</span></div><div class="bar" style="margin-bottom:20px"><i style="width:${i/items.length*100}%"></i></div><div class="q"></div>`;
    const q=$('.q',el);let answered=false;
    const answer=(ok,you)=>{if(answered)return;answered=true;alive();if(ok)right++;else{miss.push(it)}
      const good=it.t==='mc'?it.o[0]:it.t==='gap'?it.a.join(' / '):it.a;
      if(errors){if(!ok)addErr(key,{it,you,src:it.src||src});else if(S.errs[key])hitErr(key,true)}
      const f=document.createElement('div');f.className='fb '+(ok?'ok':'bad');f.innerHTML=`<b>${ok?'Correcto.':'No es correcto.'}</b> ${ok?'':`Respuesta: <b class="en">${esc(good)}</b>. `}${md(it.x||'')}${it.e?`<br><span class="small">Evidencia en el texto: <span class="en hl">${esc(it.e)}</span></span>`:''}`;
      const b=document.createElement('button');b.className='pri';b.textContent=i+1<items.length?'Siguiente':'Ver resultado';b.onclick=()=>{i++;next()};q.append(f,b);b.focus()};
    if(it.t==='mc'){const os=shuf(it.o,seed);q.innerHTML=`<p class="t">${md(it.q)}</p><div class="opts">${os.map(o=>`<button class="opt">${md(o)}</button>`).join('')}</div>`;
      $$('.opt',q).forEach((b,k)=>b.onclick=()=>{const ok=os[k]===it.o[0];$$('.opt',q).forEach((x,j)=>{x.disabled=true;if(os[j]===it.o[0])x.classList.add('ok')});if(!ok)b.classList.add('bad');answer(ok,os[k])})}
    else if(it.t==='gap'){q.innerHTML=`<form><p class="t en">${gapHTML(it.q,'<input id="gapin" size="14" autocomplete="off" autocapitalize="off" spellcheck="false" lang="en" aria-label="Palabra que falta">')}</p><button class="pri">Comprobar</button></form>`;const f=$('form',q);f.onsubmit=e=>{e.preventDefault();const v=$('input',f).value.trim();if(!v)return;$('input',f).disabled=true;$('button',f).hidden=true;answer(it.a.some(a=>same(a,v)),v)};$('input',f).focus({preventScroll:true})}
    else{const end=it.a.match(/[.?!]$/)?.[0]||'';const ws=it.a.replace(/[.?!]$/,'').split(' ');const low=(w,k)=>k===0&&!/^(I|I'm|I've|I'd)$/.test(w)?w.toLowerCase():w;const pool=shuf(ws.map(low),seed);const sel=[];
      q.innerHTML=`<p class="t">Ordena la oración.</p><div class="toks" data-a aria-label="Tu oración"></div><div class="toks" data-b style="border:0"></div><button class="pri" data-ok>Comprobar</button>`;
      const draw=()=>{$('[data-a]',q).innerHTML=sel.map((p,k)=>`<button class="en" data-k="${k}">${esc(pool[p])}</button>`).join('')+(sel.length===pool.length?esc(end):'');$('[data-b]',q).innerHTML=pool.map((w,k)=>sel.includes(k)?'':`<button class="en" data-k="${k}">${esc(w)}</button>`).join('')};draw();
      q.onclick=e=>{const b=e.target.closest('[data-k]');if(!b||answered)return;const k=+b.dataset.k;b.parentNode.hasAttribute('data-a')?sel.splice(k,1):sel.push(k);draw()};
      $('[data-ok]',q).onclick=e=>{if(sel.length<pool.length)return toast('Usa todas las palabras.');e.target.hidden=true;const v=sel.map(k=>pool[k]).join(' ');const ok=v===ws.map(low).join(' ');$$('.toks button',q).forEach(b=>b.disabled=true);answer(ok,v)}}
  };next()}
