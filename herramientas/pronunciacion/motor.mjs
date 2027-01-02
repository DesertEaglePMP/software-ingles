// Abre en Node el mismo corrector que usa la página. Requiere: npm i --no-save soundswallower@0.6.3
import createModule from 'soundswallower';
import fs from 'fs';import {fileURLToPath} from 'url';
import {parseDict,Analyzer} from '../../site/voz/analisis.js';
const E=f=>fileURLToPath(new URL('../../site/voz/en/'+f,import.meta.url));
export async function load(){
  const M=await createModule({defaultModel:null});
  const d=new M.Decoder({loglevel:'FATAL',samprate:16000,featparams:E('rasgos.json'),mdef:E('mdef.bin'),mean:E('means.bin'),var:E('variances.bin'),sendump:E('sendump.bin'),tmat:E('transition_matrices.bin'),dict:E('base.txt'),fdict:E('ruido.txt')});
  d.init_feat=async()=>M._decoder_init_feat_s3file(d.cdecoder,0);await d.initialize();
  const r=E('referencia.json');return new Analyzer(M,d,parseDict(fs.readFileSync(E('dict.txt'),'utf8')),fs.existsSync(r)?JSON.parse(fs.readFileSync(r)):{});
}
