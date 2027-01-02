// uso: node jobs.mjs salida.json nFrases semilla
import fs from 'fs';import {dictionary as cmu} from 'cmu-pronouncing-dictionary';
import {errorsFor,tokens} from '../../site/voz/analisis.js';
const [,,out,n,seed]=process.argv;let h=+seed*7919;const rnd=()=>{h=(h*1103515245+12345)%2147483648;return h/2147483648};const pick=a=>a[Math.floor(rnd()*a.length)];
const C=JSON.parse(fs.readFileSync(new URL('../../site/data/course.json',import.meta.url)));
const S=C.flatMap(l=>l.units.flatMap(u=>u.ex.map(e=>e[0]))).filter(s=>{const t=tokens(s);return t.length>=3&&t.length<=14&&!/\d/.test(s)&&t.every(w=>cmu[w])});
const dir=out.replace('.json','');fs.mkdirSync(dir,{recursive:true});const J=[];const byRule={};
const voice=()=>{const r=rnd();return r<.15?{m:'lessac',spk:0}:r<.3?{m:'ryan',spk:0}:{m:'libritts_r',spk:Math.floor(rnd()*900)}};
const FUN=new Set('a an the of to and in on at for is it i you he she we they that this was are be as with or but not have has had do can will would from his her my your our their if so by me him us them than then there these those could should were been am did does just when what'.split(' '));
const cand=[];for(const s of S){const t=tokens(s),ph=t.map(w=>cmu[w].split(' '));t.forEach((w,k)=>{const b=ph[k].map(p=>p.replace(/\d/,''));for(const e of errorsFor(w,b)){
  if(FUN.has(w)&&!/^(DH|TH|HH)/.test(e.r))continue;
  // conserva el acento de las vocales al sustituir
  const st=ph[k][e.i].match(/\d/)?.[0];if(st==='0'&&/^(AH|IH|ER|IY|AE|UH)/.test(e.r))continue;
  const p0=ph[k];const q=[...p0.slice(0,e.i)];const to=e.p.slice(e.i,e.p.length-(b.length-e.i-1));to.forEach(x=>q.push(/^(AA|AE|AH|AO|AW|AY|EH|ER|EY|IH|IY|OW|OY|UH|UW)$/.test(x)?x+(st??'0'):x));q.push(...p0.slice(e.i+1));
  cand.push({s,t,ph,k,e,q})}})}
const g={};for(const c of cand)(g[c.e.r]??=[]).push(c);
for(const[r,l] of Object.entries(g))for(let i=0;i<+n;i++){const c=pick(l),v=voice();const ph=c.ph.map((p,k)=>k===c.k?c.q:p);J.push({...v,rate:.95+rnd()*.3,ph,s:c.s,t:c.t,err:{k:c.k,r,i:c.e.i},f:`${dir}/${J.length}.raw`})}
for(let i=0;i<+n*8;i++){const s=pick(S),t=tokens(s);J.push({...voice(),rate:.95+rnd()*.3,ph:t.map(w=>cmu[w].split(' ')),s,t,err:null,f:`${dir}/${J.length}.raw`})}
fs.writeFileSync(out,JSON.stringify(J));console.log(J.length,S.length,Object.entries(g).map(([k,v])=>k+':'+v.length).join(' '));
