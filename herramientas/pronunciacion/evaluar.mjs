import {load} from './motor.mjs';import fs from 'fs';const [,,f,i,n,noise='0']=process.argv;const J=JSON.parse(fs.readFileSync(f));const a=await load();
const R=[];let t0=Date.now();for(let q=+i;q<J.length;q+=+n){const j=J[q];const b=fs.readFileSync(j.f);let au=new Float32Array(b.buffer,b.byteOffset,b.length/4);if(+noise)au=au.map(x=>x+(Math.random()+Math.random()+Math.random()-1.5)*noise);
 const r=a.analyze(au,j.s);const o={q,err:j.err,st:r.status};if(r.words){o.fa=r.words.flatMap((w,k)=>j.err&&k===j.err.k?[]:w.errs.map(e=>[w.w,e.r,e.sure]));o.hit=j.err?r.words[j.err.k].errs.map(e=>[e.r,e.sure]):null}R.push(o)}
fs.writeFileSync(`${f}.ev${i}`,JSON.stringify(R));console.log('ms',(Date.now()-t0)/R.length);
