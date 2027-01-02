// Carga el motor y analiza en segundo plano, para que la página no se trabe.
import {Analyzer,parseDict} from './analisis.js';
const at=f=>new URL(f,import.meta.url).href;
async function motor(){
  const o={defaultModel:null,locateFile:()=>at('motor.wasm')};
  try{return await (await import('./motor.js')).default({...o})}catch{return await (await import('./motor-js.js')).default({...o})}
}
let ready;
const load=()=>ready??=(async()=>{
  const[M,ref,dict]=await Promise.all([motor(),fetch(at('en/referencia.json')).then(r=>r.ok?r.json():{}).catch(()=>({})),fetch(at('en/dict.txt')).then(r=>{if(!r.ok)throw Error('dict');return r.text()})]);
  const d=new M.Decoder({loglevel:'FATAL',samprate:16000,featparams:at('en/rasgos.json'),mdef:at('en/mdef.bin'),mean:at('en/means.bin'),var:at('en/variances.bin'),sendump:at('en/sendump.bin'),tmat:at('en/transition_matrices.bin'),dict:at('en/base.txt'),fdict:at('en/ruido.txt')});
  d.init_feat=async()=>M._decoder_init_feat_s3file(d.cdecoder,0);
  await d.initialize();return new Analyzer(M,d,parseDict(dict),ref);
})().catch(e=>{ready=null;throw e});
let fila=Promise.resolve();
onmessage=({data:{id,pcm,text}})=>{fila=fila.then(async()=>{try{const a=await load();postMessage({id,r:pcm?a.analyze(pcm,text):{status:'listo'}})}catch(e){postMessage({id,error:String(e?.message||e)})}})};
