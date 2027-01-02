// Lecciones cortas: genera los ejercicios desde el curso y los presenta uno por uno.
import {voice,speak,stopSpeak,canSpeak} from './platform.js';
import {$,$$,esc,md,ic,norm,same,shuf,D,S,wordOf,addErr,hitErr,alive,similarity,simHTML,toast,addCard,grade,sayBtn} from './core.js';
import {practice,sayable} from './hablar.js';
import {canCheck,cancelRec} from './voz.js';
import {beep} from './juego.js';

/* ---------- generar ejercicios ---------- */
const toks=s=>s.split(/\s+/).map(x=>x.replace(/^[^\p{L}\p{N}£$]+|[^\p{L}\p{N}%]+$/gu,'')).filter(Boolean);
const mean=w=>String(w.es).toLowerCase().split(/[^\p{L}]+/u).filter(x=>x.length>2);
const clash=(a,b)=>a.id===b.id||mean(a).some(x=>mean(b).includes(x));
const rivals=(w,seed)=>{const near=D.words.filter(x=>x.l===w.l&&!clash(x,w)),all=near.length>3?near:D.words.filter(x=>!clash(x,w));const o=[];for(const x of shuf(all,w.id+seed)){if(!o.some(y=>clash(x,y)))o.push(x);if(o.length===3)break}return o};
export const askWord=(w,kind,seed='')=>{const r=rivals(w,seed);
  return kind==='en'?{t:'mc',w,q:'¿Cómo se dice en inglés?',big:w.es,o:[w,...r].map(x=>x.w),en:1,after:w.w}:kind==='oye'?{t:'mc',w,q:'Escucha y elige el significado',say:w.w,need:'voz',o:[w,...r].map(x=>x.es)}:{t:'mc',w,q:'¿Qué significa?',big:w.w,bigEn:1,say:w.w,o:[w,...r].map(x=>x.es)}};
const typeWord=w=>({t:'type',w,q:'Escríbelo en inglés',big:w.es,hint:w.d,a:w.w});
const voz=canSpeak;
export function wordSteps(ws,{old=[],seed=''}={}){const k=voz()?['es','oye','en','oye']:['es','en'];const o=[];
  for(let i=0;i<ws.length;i+=2){const p=ws.slice(i,i+2);p.forEach(w=>o.push({t:'word',w}));p.forEach((w,j)=>o.push(askWord(w,k[(i+j)%k.length],seed)))}
  if(ws.length>2)o.push({t:'pairs',ws});
  return[...o,...old.map(w=>askWord(w,'en',seed)),...shuf(ws,seed+'t').map(typeWord)]}
const usable=u=>u.ex.filter(([e])=>!/\.\.\.|…|[—"]/.test(e)&&toks(e).length>2);
const extra=(u,a,seed)=>{const has=new Set(toks(a).map(x=>x.toLowerCase()));const pool=[...new Set(u.ex.flatMap(e=>toks(e[0]).slice(1)))].filter(x=>/^[a-z]{3,}$/.test(x)&&!has.has(x)&&!/^(the|that|this|and|very|now|too|also|just)$/.test(x));return shuf(pool,seed+a).slice(0,3)};
const build=(u,a,es,seed)=>({t:'build',q:'Traduce esta oración',es,a,x:'',more:extra(u,a,seed)});
const hear=(u,a,es,seed)=>({t:'build',q:'Arma lo que escuchas',say:a,need:'voz',a,es2:es,more:extra(u,a,seed)});
const gapHear=(a,es)=>{const w=toks(a).filter(x=>/^[a-z]{4,}$/.test(x)).sort((x,y)=>y.length-x.length)[0];return w?{t:'type',q:'Escucha y completa',say:a,need:'voz',line:a,a:w,es2:es}:null};
const meaning=(u,i,seed)=>{const e=usable(u),[a,es]=e[i];const r=shuf(e.filter((_,j)=>j!==i).map(x=>x[1]),seed+i).slice(0,3);return{t:'mc',q:'¿Qué significa?',big:a,bigEn:1,say:a,o:[es,...r]}};
const trap=(u,[a,b,x])=>{if(/["/]|\bUS\b/.test(a+b))return null;const c=a.match(/\(([^)]+)\)/)?.[1];return{t:'mc',q:(u.lv==='EX'&&!/^[A-Z].*[.?]$/.test(b)?'¿Qué conviene hacer en el examen?':'¿Cuál es la forma correcta?')+(c?` Contexto: ${c}.`:''),o:[b,a.replace(/\s*\([^)]*\)/,'')],en:u.lv!=='EX',x}};
const speakStep=(a,es)=>({t:'speak',a,es,need:'mic'});
export const LES=[['Palabras nuevas','words'],['La regla','say'],['Más palabras','words'],['Frases completas','say'],['Escucha y habla','ear'],['Reto de la unidad','flag']];
const vocab=u=>u.vocab.map(wordOf).filter(Boolean);
export function unitSteps(u,k,seed=''){const v=vocab(u),h=Math.ceil(v.length/2),e=usable(u),th=Math.ceil(u.learn.length/2),T=u.trap.map(t=>trap(u,t));let o;
  if(k===0)o=wordSteps(v.slice(0,h),{seed});
  else if(k===2)o=wordSteps(v.slice(h),{old:shuf(v.slice(0,h),seed).slice(0,2),seed});
  else if(k===1)o=[{t:'tip',p:u.learn[0]},meaning(u,0,seed),build(u,...e[0],seed),...u.learn.slice(1,th).map(p=>({t:'tip',p})),T[0],meaning(u,1,seed),build(u,...e[1],seed),hear(u,...e[0],seed),gapHear(...e[1])];
  else if(k===3){const r=u.learn.slice(th);o=[{t:'tip',p:r[0]},T[1],build(u,...e[2],seed),...r.slice(1).map(p=>({t:'tip',p})),T[2],build(u,...e[3],seed),e[4]&&meaning(u,4,seed),hear(u,...e[2],seed),e[4]&&build(u,...e[4],seed),gapHear(...e[3])]}
  else if(k===4){const s=e.filter(x=>sayable(x[0])),w=v.filter(x=>x.e&&toks(x.e).length>2&&toks(x.e).length<10),d=shuf(w,seed);o=[d[0]&&hear(u,d[0].e,d[0].es,seed),s[0]&&speakStep(...s[0]),gapHear(...e[2]),s[1]&&speakStep(...s[1]),d[1]&&hear(u,d[1].e,d[1].es,seed),{t:'type',q:'Escribe lo que escuchas',say:e[0][0],need:'voz',a:e[0][0],full:1,es2:e[0][1]},s[2]&&speakStep(...s[2]),d[2]&&hear(u,d[2].e,d[2].es,seed),build(u,...e[3],seed)].map(x=>x&&x.es2&&/^[^ ]+( [^ ]+)?$/.test(x.es2)?{...x,es2:''}:x)}
  else o=quizSteps(u.quiz.map((q,i)=>({...q,key:`${u.id}.${i}`,src:u.id})));
  return o.filter(Boolean)}
export const quizSteps=qs=>qs.map(q=>q.t==='mc'?{t:'mc',md:1,q:q.q,o:q.o,x:q.x,it:q}:q.t==='gap'?{t:'type',gap:q.q,q:'Completa la oración',a:q.a[0],alt:q.a,strict:1,x:q.x,it:q}:{t:'build',q:'Ordena la oración',a:q.a,more:[],x:q.x,it:q});
export const reviewSteps=ids=>ids.map((id,i)=>{const w=wordOf(id),c=S.cards[id];return{...(c.i<2?askWord(w,voz()&&i%2?'oye':'es',i):c.i<6?askWord(w,'en',i):typeWord(w)),card:id}});
// Una palabra recién aprendida vuelve mañana; si falló, en diez minutos.
export const plant=(ws,miss)=>ws.forEach(w=>{const c=S.cards[w.id];if(c&&(c.r||c.i))return;addCard(w.id);grade(w.id,miss.some(s=>s.w?.id===w.id)?0:2)});

/* ---------- presentar ---------- */
const lev1=(a,b)=>{if(Math.abs(a.length-b.length)>1||a===b)return false;let i=0;while(a[i]===b[i])i++;return a.slice(i+1)===b.slice(i+1)||a.slice(i)===b.slice(i+1)||a.slice(i+1)===b.slice(i)};
let L=null;export const now=()=>L;
export function lesson({title,steps,back='inicio',retry=true,onStep,onDone}){
  const q=steps.filter(s=>s.need!=='voz'||canSpeak()),me=L={q,i:0,step:null},graded=new Set,miss=[];let right=0,max=0,dead=false,words=0;
  document.body.classList.add('foco');toast('');
  $('#main').innerHTML=`<div class="jue"><div class="jtop"><button class="ic" id="jx" aria-label="Salir de la lección">${ic('x')}</button><div class="bar" role="progressbar" aria-label="Avance" aria-valuemin="0" aria-valuemax="100"><i></i></div></div><h1 class="vh">${esc(title)}</h1><section id="je"></section></div><div id="jf"></div>`;
  const je=$('#je'),jf=$('#jf');
  const say=async(t,rate)=>{alive();try{await speak([{s:me.i%2?'M':'W',t}],rate?{rate}:{})}catch(e){if(dead||me.step?.say!==t&&me.step?.w?.w!==t)return;
    if(voice.accent==='claude'&&'speechSynthesis'in window&&speechSynthesis.getVoices().length){voice.accent='en-US';return say(t,rate)}
    toast('No se pudo reproducir la voz. Elige otra en Enlaces.')}};
  const end=()=>{dead=true;if(L===me)L=null;removeEventListener('keydown',key);document.body.classList.remove('foco')};
  const bar=()=>{max=Math.max(max,me.i/q.length);$('.jtop i').style.width=Math.max(5,max*100)+'%';$('.jtop .bar').setAttribute('aria-valuenow',Math.round(max*100))};
  const foot=(h,c='')=>{jf.className=c;jf.innerHTML=`<div class="jfi">${h}</div>`};
  const next=()=>{stopSpeak();cancelRec();me.i++;draw()};
  const drop=n=>{for(let j=q.length-1;j>=me.i;j--)if(q[j].need===n)q.splice(j,1);stopSpeak();cancelRec();draw()};
  const go=()=>{foot('<button class="pri" id="jn">Continuar</button>');$('#jn').onclick=next;$('#jn').focus({preventScroll:true})};
  const result=(ok,{note='',good}={})=>{const s=me.step;me.done=true;stopSpeak();const first=!s.again;if(first){graded.add(s);if(ok)right++;else miss.push(s)}
    if(ok&&s.w)words++;if(first){onStep?.(s,ok);if(s.it){if(ok)S.errs[s.it.key]&&hitErr(s.it.key,true);else addErr(s.it.key,{it:{t:s.it.t,q:s.it.q,o:s.it.o,a:s.it.a,x:s.it.x},you:me.you||'',src:s.it.src})}}
    if(!ok&&retry)q.push({...s,again:1});beep(ok);
    foot(`<div class="jr" role="status"><b>${ok?first?'¡Correcto!':'¡Ahora sí!':'La respuesta correcta es:'}</b>${ok?'':`<p class="${s.t==='mc'&&!s.en&&!s.md?'':'en'} jg">${s.md?md(good):esc(good)}</p>`}${note}${s.x?`<p>${md(s.x)}</p>`:''}${s.es2?`<p class="mut">${esc(s.es2)}</p>`:''}</div><button class="pri" id="jn">Continuar</button>`,ok?'ok':'bad');$('#jn').onclick=next;$('#jn').focus({preventScroll:true});
    if(s.after||s.t==='build'&&!s.say||s.t==='type'&&s.w)say2(s.after||s.a)};
  const say2=t=>{if(canSpeak())speak([{s:'W',t}]).catch(()=>{})};
  const ready=f=>{const b=$('#jc');if(b){b.disabled=!f;me.check=f||null}};
  const ask=s=>{foot(`${s.need?`<button class="lnk" id="jk">${s.need==='mic'?'Ahora no puedo hablar':'Ahora no puedo escuchar'}</button>`:''}<button class="pri" id="jc" disabled>Comprobar</button>`);$('#jc').onclick=()=>me.check?.();$('#jk')?.addEventListener('click',()=>drop(s.need))};
  const sayRow=s=>`<div class="row jsay"><button class="pri gran" id="js" aria-label="Escuchar">${ic('play')}</button><button id="jl">Despacio</button></div>`;
  function draw(){if(dead)return;if(me.i>=q.length){end();$('#main').innerHTML='';return onDone({right,total:graded.size,miss,words})}
    const s=me.step=q[me.i];me.check=null;me.done=false;me.you='';bar();scrollTo(0,0);const H=t=>`${s.again?'<p class="tag y">Error anterior</p>':''}<h2>${s.md?md(t):esc(t)}</h2>`;
    if(s.t==='tip'){je.innerHTML=`<p class="tag y">Regla</p><div class="jtip">${md(s.p)}</div>`;return go()}
    if(s.t==='word'){const w=s.w;je.innerHTML=`<p class="tag y">Palabra nueva</p><div class="jw"><p class="en w">${esc(w.w)}</p><p class="mut">${esc(w.p||'')}</p>${canSpeak()?sayRow(s):''}<p class="es">${esc(w.es)}</p><p class="en">${esc(w.d||'')}</p>${w.e?`<p class="en ej">${esc(w.e)} ${canSpeak()?sayBtn(w.e,'Escuchar el ejemplo'):''}</p>`:''}</div>`;wire({say:w.w});return go()}
    if(s.t==='speak'){je.innerHTML=`${H('Dilo en voz alta')}<p class="en fr">${esc(s.a)}</p><p class="mut">${esc(s.es||'')}</p><div id="jp"></div>`;
      if(!canCheck()){$('#jp').innerHTML=`<button id="jo">${ic('play')} Escuchar</button>`;$('#jo').onclick=()=>say2(s.a);return go()}
      foot('<button class="lnk" id="jk">Ahora no puedo hablar</button>');$('#jk').onclick=()=>drop('mic');
      practice($('#jp'),s.a,{onResult:r=>{if(r&&!dead&&me.step===s){beep(true);go()}}});return}
    ask(s);
    const top=`${H(s.q)}${s.say&&!s.big?sayRow(s):''}${s.big?`<div class="jb">${s.say?sayBtn(s.say):''}<p class="${s.bigEn?'en':''}">${esc(s.big)}</p></div>`:''}`;
    if(s.t==='mc'){const os=shuf(s.o,me.i+s.o[0]+(s.again||''));je.innerHTML=`${top}<div class="opts">${os.map((o,k)=>`<button class="opt ${s.en?'en':''}" aria-pressed="false"><kbd>${k+1}</kbd><span>${s.md?md(o):esc(o)}</span></button>`).join('')}</div>`;let sel=-1;const B=$$('.opt',je);
      B.forEach((b,k)=>b.onclick=()=>{if(me.done)return;alive();sel=k;B.forEach((x,j)=>x.setAttribute('aria-pressed',j===k));ready(()=>{const ok=os[sel]===s.o[0];me.you=os[sel];B.forEach((x,j)=>{x.disabled=true;x.setAttribute('aria-pressed',false);if(j===sel)x.classList.add(ok?'ok':'bad')});result(ok,{good:s.o[0]})})});wire(s)}
    else if(s.t==='type'){const cut=s.line?esc(s.line).replace(new RegExp(`\\b${s.a}\\b`),'<input id="ji" size="12">'):s.gap?esc(s.gap).replace('___','<input id="ji" size="12">'):'';
      je.innerHTML=`${top}${s.hint?`<p class="en mut">${esc(s.hint)}</p><p class="small mut">Empieza con «${esc(s.a[0])}» y tiene ${s.a.replace(/[^a-z]/gi,'').length} letras.</p>`:''}<form id="jfm">${cut?`<p class="en fr">${cut}</p>`:s.full?'<textarea id="ji" rows="2"></textarea>':'<input id="ji" style="width:100%">'}</form>`;
      const i=$('#ji');for(const[k,v]of Object.entries({autocomplete:'off',autocapitalize:'off',autocorrect:'off',spellcheck:'false',lang:'en','aria-label':'Tu respuesta',maxlength:200}))i.setAttribute(k,v);
      const f=()=>{const v=i.value.trim();if(!v)return;me.you=v;i.disabled=true;if(s.full){const r=similarity(s.a,v);return result(r.score>=.9,{good:s.a,note:r.score<1&&r.score>=.9?`<p class="en">${simHTML(r)}</p>`:''})}
        const ok=(s.alt||[s.a]).some(a=>same(a,v)),typo=!ok&&!s.strict&&s.a.length>4&&!D.form[norm(v)]&&lev1(norm(s.a),norm(v));result(ok||typo,{good:(s.alt||[s.a]).join(' / '),note:typo?`<p>Cuida la ortografía: <b class="en">${esc(s.a)}</b></p>`:''})};
      i.oninput=()=>ready(i.value.trim()?f:null);$('#jfm').onsubmit=e=>{e.preventDefault();me.check?.()};i.focus({preventScroll:true});wire(s)}
    else if(s.t==='build'){const ws=toks(s.a),pool=shuf([...ws,...s.more],me.i+s.a+(s.again||'')),sel=[];
      je.innerHTML=`${top}${s.es?`<p class="jes">${esc(s.es)}</p>`:''}<div class="toks" data-a aria-label="Tu oración"></div><div class="toks" data-b></div>`;
      const pt=()=>{$('[data-a]',je).innerHTML=sel.map((p,k)=>`<button class="en" data-k="${k}">${esc(pool[p])}</button>`).join('');$('[data-b]',je).innerHTML=pool.map((w,k)=>`<button class="en" data-k="${k}" ${sel.includes(k)?'disabled':''}>${esc(w)}</button>`).join('');
        ready(sel.length?()=>{const v=sel.map(k=>pool[k]),ok=v.join(' ')===ws.join(' ');me.you=v.join(' ');$$('.toks button',je).forEach(b=>b.disabled=true);result(ok,{good:s.a,note:!ok&&[...v].sort().join()===[...ws].sort().join()?'<p>Usaste las palabras correctas, pero en otro orden.</p>':''})}:null)};
      $$('.toks',je).forEach(z=>z.onclick=e=>{const b=e.target.closest('[data-k]');if(!b||me.done||b.disabled)return;alive();const k=+b.dataset.k;z.hasAttribute('data-a')?sel.splice(k,1):sel.push(k);pt()});pt();wire(s)}
    else if(s.t==='pairs'){const A=shuf(s.ws,'a'+me.i),B=shuf(s.ws,'b'+me.i);je.innerHTML=`${H('Une las parejas')}<div class="par"><div>${A.map(w=>`<button class="opt en" data-w="${esc(w.id)}" aria-pressed="false">${esc(w.w)}</button>`).join('')}</div><div>${B.map(w=>`<button class="opt" data-w="${esc(w.id)}" aria-pressed="false">${esc(w.es)}</button>`).join('')}</div></div>`;foot('<span class="mut">Toca una palabra y luego su significado.</span>');
      let a=null,n=0,bad=0;const all=$$('.opt',je);all.forEach(b=>b.onclick=()=>{alive();if(b===a){b.setAttribute('aria-pressed',false);a=null;return}if(!a||a.parentNode===b.parentNode){a?.setAttribute('aria-pressed',false);a=b;b.setAttribute('aria-pressed',true);if(b.classList.contains('en'))say2(b.textContent);return}
        const x=a;a=null;x.setAttribute('aria-pressed',false);if(x.dataset.w===b.dataset.w){for(const y of[x,b]){y.disabled=true;y.classList.add('ok')}if(++n===s.ws.length){me.done=true;beep(true);go()}}else{bad++;for(const y of[x,b]){y.classList.add('bad');setTimeout(()=>y.classList.remove('bad'),600)}}})}
  }
  const wire=s=>{const t=s.say;if(!t||!canSpeak())return;$('#js')?.addEventListener('click',()=>say(t));$('#jl')?.addEventListener('click',()=>say(t,.65));say(t)};
  const key=e=>{if(dead||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;const inp=e.target.matches?.('input,textarea,select,audio');
    if(e.key==='Enter'&&(!e.target.closest?.('button,a')||e.target.matches('.opt,.toks button'))&&!(e.target.tagName==='INPUT')){if(me.check&&!me.done){e.preventDefault();me.check()}}
    else if(!inp&&/^[1-4]$/.test(e.key)&&me.step?.t==='mc')$$('.opt',je)[e.key-1]?.click()};
  addEventListener('keydown',key);
  $('#jx').onclick=()=>{if(!me.i){location.hash=back;return}const old=[jf.className,[...jf.childNodes]];jf.className='';const d=document.createElement('div');d.className='jfi';d.innerHTML='<div><b>¿Salir de la lección?</b><p>Perderás el avance de esta lección.</p></div><div class="row"><button id="jy">Salir</button><button class="pri" id="jq">Seguir</button></div>';jf.replaceChildren(d);$('#jx').disabled=true;
    $('#jy').onclick=()=>location.hash===`#${back}`?dispatchEvent(new HashChangeEvent('hashchange')):location.hash=back;$('#jq').onclick=()=>{$('#jx').disabled=false;jf.className=old[0];jf.replaceChildren(...old[1])};$('#jq').focus()};
  draw();return end}
