// El camino: unidades en orden, con seis paradas cada una.
import {installName,installed} from './export.js';
import {$,$$,esc,ic,toast,D,S,put,prof,day,DAY,streak,due,errDue,learned,shuf} from './core.js';
import {resumeCard} from './exam.js';
import {lesson,LES,unitSteps,quizSteps,plant} from './leccion.js';
import {MIS,today,totalXP,earn} from './juego.js';
export const mastered=id=>(S.units[id]?.best||0)>=.8;
const idx=id=>D.units.findIndex(u=>u.id===id);
// Hasta dónde se abrió el camino: por la prueba de nivel o por un salto.
const base=()=>Math.max(0,D.units.findIndex(u=>u.lv===(prof('level')||'A1')),prof('open')||0);
export const isOpen=i=>{const u=D.units[i];return u.lv==='EX'||i<=base()||mastered(u.id)||mastered(D.units[i-1].id)||[0,1,2,3,4].some(k=>S.les[u.id+'.'+k])};
export const nextUnit=()=>D.units.find((u,i)=>i>=base()&&!mastered(u.id))||D.units.find(u=>!mastered(u.id));
const done=(u,k)=>k===5?mastered(u.id):mastered(u.id)||!!S.les[u.id+'.'+k];
const nextK=u=>[0,1,2,3,4,5].find(k=>!done(u,k))??-1;
const can=(u,k)=>isOpen(idx(u.id))&&(k===5||k===0||done(u,k)||done(u,k-1));
export const nextHref=()=>{const u=nextUnit();return u?`#l-${u.id}.${Math.max(0,nextK(u))}`:'#examenes'};

/* ---------- carretera ---------- */
const X=[160,236,222,112,76,160],STEP=112;
function road(u,i,cur){const n=LES.length,h=n*STEP+30,Y=k=>56+k*STEP;let d=`M160 0V${Y(0)-30}`,px=160,py=Y(0)-30;for(let k=0;k<n;k++){const m=(py+Y(k))/2;d+=`C${px} ${m} ${X[k]} ${m} ${X[k]} ${Y(k)}`;px=X[k];py=Y(k)}d+=`V${h}`;const nk=nextK(u),open=isOpen(i);
  return`<div class="via ${open?'':'cer'}" style="height:${h}px"><svg viewBox="0 0 320 ${h}" width="320" height="${h}" aria-hidden="true"><path d="${d}" class="asf"/><path d="${d}" class="raya"/></svg><ol>${LES.map(([t,c],k)=>{const f=done(u,k),ok=can(u,k),now=u.id===cur&&k===nk;const st=f?'hecha':now?'actual':ok?'abierta':'cerrada';
    const perf=S.les[u.id+'.'+k]?.best===1||k===5&&S.units[u.id]?.best===1;
    return`<li style="left:${X[k]}px;top:${Y(k)}px" class="${X[k]>160?'izq':'der'}"><a class="nodo ${st} ${k===5?'reto':''}" ${ok?`href="#l-${u.id}.${k}"`:`role="link" aria-disabled="true" tabindex="0" data-cer="${open?1:0}"`} ${now?'id="aqui"':''} aria-label="${esc(t)}, ${{hecha:'completada',actual:'siguiente',abierta:'disponible',cerrada:'cerrada'}[st]}">${ic(f?'check':ok?c:'lock')}</a><span class="rot"><b>${t}</b>${now?'<em>Sigue aquí</em>':perf?'<small>Sin errores</small>':f?'<small>Completada</small>':''}</span></li>`}).join('')}</ol></div>`}
const unitHTML=(u,n,cur)=>{const i=idx(u.id),o=isOpen(i);const c=[0,1,2,3,4,5].filter(k=>done(u,k)).length;
  return`<section class="uni" id="uni-${u.id}"><div class="cartel ${o?'':'cer'}"><div><p class="small">Unidad ${n}, ${c} de 6</p><h3>${esc(u.t)}</h3><p>${esc(u.o)}</p></div><div class="row"><a class="btn sm" href="#u-${u.id}">${ic('book')} Guía</a>${o?'':`<a class="btn sm" href="#salto-${u.id}">Saltar aquí</a>`}</div></div>${road(u,i,cur)}</section>`};
const STOP={A2:['stories','Cuentos cortos'],B1:['buster','Las aventuras de un oso'],B2:['alice','Alicia en inglés original'],C1:['brown','Relatos de detectives']};
const stopHTML=l=>`<section class="parada"><h3>${l.id==='EX'?'Última parada: el simulacro':`Fin de ${l.id}: úsalo de verdad`}</h3><div class="row">${l.id==='EX'?'<a class="btn pri" href="#examenes">TOEFL e IELTS completos</a>':`<a class="btn" href="#hablar">${ic('mic')} Conversar</a>${STOP[l.id]?`<a class="btn" href="#libro-${STOP[l.id][0]}">${ic('ear')} ${STOP[l.id][1]}</a>`:''}`}</div></section>`;

/* ---------- inicio ---------- */
let tab=null;
export function home(){const u=nextUnit(),m=S.days[day()]?.m||0,goal=+prof('mins')||45,lv=prof('level'),started=lv||Object.keys(S.les).length||Object.keys(S.units).length;const shown=D.levels.find(l=>l.id===tab)||D.levels.find(l=>l.units.some(x=>x.id===u?.id))||D.levels[5];
  const mon=(new Date().getDay()+6)%7,wk=[...'LMXJVSD'].map((c,i)=>{const d=day(new Date(Date.now()+(i-mon)*DAY)),on=S.days[d]?.m>=1||S.xp[d]?.l;return`<li class="${on?'on':''} ${i===mon?'hoy':''}"><span aria-hidden="true">${c}</span><i>${on?ic('check'):''}</i></li>`}).join('');
  const dc=due().length,er=errDue().length,b=S.pos.last?.v,bk=b&&D.books.find(x=>x.id===b),T=today(),k=u?Math.max(0,nextK(u)):0;
  $('#main').innerHTML=`<section class="band"><div class="wrap cab"><div><h1>${m>=goal?'Meta de hoy cumplida':`Hoy: ${Math.max(1,Math.round(goal-m))} minutos`}</h1>${started?`<p>${u?`Sigue <b>${LES[k][0]}</b>, de «${esc(u.t)}».`:'Terminaste las 40 unidades. Ahora, simulacros.'}</p><div class="row"><a class="btn pri" id="sigue" href="${nextHref()}">Continuar</a>${lv?'':'<a class="btn" href="#nivel">Hacer prueba de nivel</a>'}</div>`:`<p>Empieza por la prueba de nivel. Toma unos diez minutos y te ahorra repetir lo que ya sabes.</p><div class="row"><a class="btn pri" href="#nivel">Hacer prueba de nivel</a><a class="btn" id="sigue" href="${nextHref()}">Empezar desde cero</a></div>`}</div>
  <div><ul class="sem" aria-label="Días activos de esta semana">${wk}</ul>${installed()?'':`<p class="inst"><a class="btn" href="#instalar">${ic('down')} Descargar e instalar en ${installName()}</a></p>`}</div></div></section>
  <div class="wrap dos"><div class="ruta"><nav class="steps" id="et" aria-label="Etapas">${D.levels.map(l=>`<button data-l="${l.id}" aria-pressed="${l===shown}">${l.id==='EX'?'Examen':l.id}</button>`).join('')}</nav><div id="cam"></div></div>
  <section class="mises"><h2>Misiones de hoy</h2><div>${MIS.map(([q,n,t])=>{const v=Math.min(n,T[q]||0);return`<div class="mis"><div class="row sp"><span>${t}</span><b>${v===n?ic('check')+'<span class="vh">Cumplida</span>':`${v}/${n}`}</b></div><div class="bar"><i style="width:${v/n*100}%"></i></div></div>`}).join('')}</div></section>
  <section class="hoy2"><h2>También hoy</h2><ul class="list">${resumeCard()}<li><div><a class="t" href="#repaso">Repasar palabras</a><div class="mut small">${dc?`${dc} pendientes`:'Nada pendiente ahora'}</div></div>${dc?`<span class="tag y">${Math.ceil(dc/5)} min</span>`:''}</li>${er?`<li><div><a class="t" href="#errores">Corregir tus errores</a><div class="mut small">${er} preguntas que fallaste antes</div></div><span class="tag y">${Math.ceil(er/2)} min</span></li>`:''}<li><div><a class="t" href="#hablar">Habla con tu asistente</a><div class="mut small">Conversa y corrige tu pronunciación</div></div><span class="tag">10 min</span></li><li><div><a class="t" href="#${bk?'libro-'+bk.id:'libros'}">${bk?esc(bk.t):'Escuchar un audiolibro'}</a><div class="mut small">${bk?'Sigue donde lo dejaste':'Elige uno de tu nivel'}</div></div><span class="tag">10 min</span></li></ul></section></div>`;
  const draw=l=>{$('#cam').innerHTML=`<p class="mut">${esc(l.n)}. ${esc(l.d)}</p>${l.units.map((x,i)=>unitHTML(D.unit[x.id],i+1,u?.id)).join('')}${stopHTML(l)}`;$$('[data-cer]').forEach(a=>{const f=()=>toast(a.dataset.cer==='1'?'Primero completa la parada anterior. Si ya sabes el tema, pasa directo al reto.':'Esta unidad está cerrada. Termina la anterior o toca «Saltar aquí».');a.onclick=f;a.onkeydown=e=>{if(e.key==='Enter')f()}})};draw(shown);
  $('#et').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;tab=b.dataset.l;$$('#et button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw(D.levels.find(l=>l.id===tab))}}
// Al volver de una lección, el camino se abre en la parada siguiente.
let jump=false;export const land=()=>{if(!jump)return false;jump=false;tab=null;return true};
export const toHere=()=>$('#aqui')?.scrollIntoView({block:'center'});

/* ---------- jugar ---------- */
export function finish({h,p,stats,next}){$('#main').innerHTML=`<div class="wrap narrow fin"><div class="sello">${ic('star')}</div><h1>${h}</h1><p>${p}</p><dl>${stats.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><div class="row">${next}</div></div>`;$('.fin .pri')?.focus({preventScroll:true})}
const pct=r=>r.total?r.right/r.total:1;
export function playLesson(ref){const m=ref.match(/^(.+)\.(\d)$/),u=m&&D.unit[m[1]],k=m&&+m[2];if(!u||!LES[k]){location.hash='inicio';return}if(!can(u,k)){toast('Esa parada todavía está cerrada.');location.hash='inicio';return}
  const id=`${u.id}.${k}`,old=S.les[id],seed=id+(old?.n||0),was=mastered(u.id);
  return lesson({title:`${u.t}: ${LES[k][0]}`,steps:unitSteps(u,k,seed),retry:k!==5,onDone:r=>{const p=pct(r),pass=k!==5||p>=.8;jump=true;
    if(k===5){const s=S.units[u.id]||{best:0,n:0};put('units',u.id,{best:Math.max(s.best,p),last:p,n:s.n+1})}else put('les',id,{n:(old?.n||0)+1,best:Math.max(old?.best||0,p)});
    const v=u.vocab.map(x=>D.word[x]).filter(Boolean),h=Math.ceil(v.length/2);if(k===0)plant(v.slice(0,h),r.miss);if(k===2)plant(v.slice(h),r.miss);if(k===5)plant(v,r.miss);
    const x=!pass?5:(k===5?20:10)*(old||k===5&&was?.5:1)+(p===1?5:0);earn({x,l:pass?1:0,r:r.words});
    const nu=nextUnit(),nx=nextHref(),up=k===5&&pass&&!was;
    finish({h:k!==5?p===1?'Lección perfecta':'Lección completada':pass?'Unidad superada':'Casi. Te falta poco',p:k!==5?LES[k][1]==='words'?'Estas palabras volverán mañana en tu repaso, antes de que las olvides.':`Avanzas en «${esc(u.t)}».`:pass?up?`Dominas «${esc(u.t)}».${nu?` Se abrió «${esc(nu.t)}».`:''}`:`Sigues dominando «${esc(u.t)}».`:'Necesitas 80 % para superar la unidad. Lo que fallaste volverá en dos días en «Corregir tus errores».',
      stats:[['Puntos',`+${x}`],['Aciertos',Math.round(p*100)+' %'],['Días seguidos',streak()]],next:`${!pass?`<button class="pri" id="otra">Intentar otra vez</button>`:`<a class="btn pri" href="${nx}">Siguiente lección</a>`}<a class="btn" href="#inicio">Volver al camino</a>${k===5?`<a class="btn" href="#u-${u.id}-4">Hacer la tarea</a>`:''}`});
    $('#otra')?.addEventListener('click',()=>dispatchEvent(new HashChangeEvent('hashchange')))}})}
export function playJump(id){const i=idx(id);if(i<1||isOpen(i)){location.hash='inicio';return}const from=D.units.slice(0,i).filter((u,j)=>u.lv!=='EX'&&j>=i-5&&!mastered(u.id)),seed=Math.random();
  const per=Math.ceil(10/from.length),qs=from.flatMap(u=>shuf(u.quiz.map((q,j)=>({...q,key:`${u.id}.${j}`,src:u.id})),u.id+seed).slice(0,per));
  return lesson({title:'Prueba para saltar',steps:quizSteps(shuf(qs,seed).slice(0,10)),retry:false,onDone:r=>{const ok=pct(r)>=.8,u=D.units[i];jump=true;if(ok)prof('open',Math.max(prof('open')||0,i));earn({x:ok?20:5});
    finish({h:ok?`Se abrió «${esc(u.t)}»`:'Todavía no',p:ok?'Puedes seguir desde aquí. Las unidades anteriores quedan abiertas.':'Necesitas 80 % para saltar. Sigue por el camino o inténtalo otra vez.',stats:[['Puntos',`+${ok?20:5}`],['Aciertos',Math.round(pct(r)*100)+' %'],['Días seguidos',streak()]],next:ok?`<a class="btn pri" href="#l-${id}.0">Empezar la unidad</a><a class="btn" href="#inicio">Volver al camino</a>`:`<a class="btn pri" href="#inicio">Volver al camino</a>`})}})}
