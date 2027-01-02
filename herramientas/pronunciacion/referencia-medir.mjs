import {load} from './motor.mjs';import fs from 'fs';const[,,i,n]=process.argv;const a=await load();const J=JSON.parse(fs.readFileSync('cal.json'));const o=[];
for(let q=+i;q<J.length;q+=+n){const j=J[q];const b=fs.readFileSync(j.f);const au=new Float32Array(b.buffer,b.byteOffset,b.length/4);const al=a.align(au,j.t);if(!al.words){o.push([q,'FALLO',j.s]);continue}al.words.forEach((x,k)=>{for(const e of a.word(au,al,k))o.push([x.w,e.r+e.i,e.llr])})}
fs.writeFileSync('calr'+i+'.out',JSON.stringify(o))
