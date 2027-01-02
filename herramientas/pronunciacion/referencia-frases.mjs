import fs from 'fs';import {dictionary as c} from 'cmu-pronouncing-dictionary';import {tokens} from '../../site/voz/analisis.js';
import {SON,GUION} from '../../site/js/sonidos.js';
const C=JSON.parse(fs.readFileSync(new URL('../../site/data/course.json',import.meta.url)));
const P=[...Object.values(SON).flatMap(s=>s.f),...GUION.flatMap(g=>g.t.flatMap(t=>t[1]))];
const S=[...new Set([...C.flatMap(l=>l.units.flatMap(u=>u.ex.map(e=>e[0]))),...P])].filter(s=>!/\d/.test(s)&&tokens(s).length<=18);
const miss=new Set;const J=[];let q=0;fs.mkdirSync('cal',{recursive:true});
S.forEach((s,k)=>{const t=tokens(s);const m=t.filter(w=>!c[w]);if(m.length){m.forEach(x=>miss.add(x));return}const ph=t.map(w=>c[w].split(' '));
 for(let i=0;i<10;i++){const m=i===0?'lessac':i===1?'ryan':'libritts_r';J.push({m,spk:(i*83+k*7)%450,rate:.95+(i%4)*.1,ph,t,s,err:null,f:`cal/${q++}.raw`})}});
fs.writeFileSync('cal.json',JSON.stringify(J));console.log(S.length,J.length,'sin fonética:',[...miss].join(' '))
