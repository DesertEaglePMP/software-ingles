// Corrector de pronunciación. Compara la grabación con la pronunciación correcta y con los
// errores típicos de un hispanohablante, sonido por sonido. Todo ocurre en el dispositivo.
// Cada regla: sonido, lo que se suele decir en su lugar, posición y t:[claro, quizá], los umbrales
// que dan cerca de 1 % y 3 % de falsas alarmas por sonido revisado (herramientas/pronunciacion).
const SR=16000;
const VOW=new Set('AA AE AH AO AW AY EH ER EY IH IY OW OY UH UW'.split(' '));
const PH='AA AE AH AO AW AY B CH D DH EH ER EY F G HH IH IY JH K L M N NG OW OY P R S SH T TH UH UW V W Y Z ZH'.split(' ');
const FIT=4.5; // encaje mínimo por cuadro: una frase bien alineada da 14 o más; otra frase suele dar negativo
const vow=p=>VOW.has(p);
export const RULES=[
 {id:'TH-T',t:[183,48],on:'TH',to:['T']},{id:'TH-S',t:[20,0],on:'TH',to:['S']},
 {id:'SH-CH',t:[208,147],on:'SH',to:['CH']},
 {id:'JH-Y',t:[20,0],on:'JH',to:['Y']},
 {id:'Y-JH',t:[70,51],on:'Y',to:['JH'],when:(p,i)=>i===0},
 {id:'HH-',t:[90,59],on:'HH',to:[]},
 {id:'W-GW',t:[145,45],on:'W',to:['G','W'],when:(p,i)=>i===0},
 {id:'IH-IY',t:[151,45],on:'IH',to:['IY'],when:(p,i)=>p[i+1]!=='R'&&p[i+1]!=='NG'},
 {id:'IY-IH',t:[205,54],on:'IY',to:['IH'],when:(p,i)=>i<p.length-1&&p[i+1]!=='R'},
 {id:'AE-AA',t:[48,15],on:'AE',to:['AA'],when:(p,i)=>p[i+1]!=='R'},
 {id:'AH-AA',t:[109,45],on:'AH',to:['AA']},
 {id:'UH-UW',t:[45,20],on:'UH',to:['UW'],when:(p,i)=>p[i+1]!=='R'},
 {id:'ER-EHR',t:[128,54],on:'ER',to:['EH','R']},{id:'ER-AOR',t:[45,15],on:'ER',to:['AO','R']},
 {id:'esC',t:[255,158],at:(p,i)=>i===0&&p[0]==='S'&&p[1]&&!vow(p[1]),to:['EH','S']},
 {id:'S-',t:[278,161],on:'S',to:[],when:(p,i)=>i===p.length-1&&i>0},{id:'Z-',t:[448,279],on:'Z',to:[],when:(p,i)=>i===p.length-1&&i>0},
 {id:'ed',t:[200,25],at:(p,i,w)=>/[^aeiou]ed$|[aeiou]yed$|ied$/.test(w)&&i===p.length-1&&p.length>2&&(p[i]==='T'||p[i]==='D')&&!['IH','AH','EH','T','D'].includes(p[i-1]),to:['EH','D']},
];
// Palabras gramaticales: se reducen al hablar normal, así que solo se revisa su TH.
export const WEAK=new Set("a an the of to and in on at for from with by as is it i you he she we they that this these those was were are am be been do does did have has had can could will would should must not his her him me my your our their its us them than then there or but if so just what when who how where i'm it's that's he's she's there's what's i'll you'll we'll i've you've we've i'd you're they're we're don't".split(' '));
export const errorsFor=(w,p)=>{const o=[];p.forEach((x,i)=>{for(const r of RULES){if(WEAK.has(w)&&!r.id.startsWith('TH'))continue;if(r.on?r.on!==x:!r.at(p,i,w))continue;if(r.when&&!r.when(p,i,w))continue;const q=[...p.slice(0,i),...r.to,...p.slice(i+1)];if(q.length)o.push({r:r.id,t:r.t,i,p:q})}});return o};
export const parseDict=t=>{const d=new Map;for(const l of t.split('\n')){const k=l.indexOf(' ');if(k<1)continue;const w=l.slice(0,k).replace(/\(\d+\)$/,'').toLowerCase(),p=l.slice(k+1).trim().split(/\s+/);if(!d.has(w))d.set(w,[]);d.get(w).push(p)}return d};
export const tokens=s=>s.toLowerCase().replace(/[’‘]/g,"'").split(/[^a-z']+/).map(w=>w.replace(/^'+|'+$/g,'')).filter(Boolean);

export class Analyzer{
  constructor(M,dec,dict,ref={}){this.ref=ref;this.M=M;this.d=dec;this.dict=dict;this.added=new Set;this.ptr=M._malloc(4)}
  // En el diccionario del motor, cada variante es una palabra propia: así sabemos cuál eligió.
  name(p){const n='x_'+p.join('_');if(!this.added.has(n)){this.d.add_words([n,p.join(' ')]);this.added.add(n)}return n}
  run(audio,slots){
    this.d.set_grammar('#JSGF V1.0;\ngrammar g;\npublic <s> = '+slots.map(s=>'( '+s.join(' | ')+' )').join(' ')+' ;');
    this.d.start();this.d.process_audio(audio,false,true);this.d.stop();
    this.M._decoder_hyp(this.d.cdecoder,this.ptr);
    let al=null;try{al=this.d.get_alignment({align_level:0})}catch{}
    const w=(al?.w||[]).filter(x=>x.t.startsWith('x_'));
    return{score:this.M.HEAP32[this.ptr>>2],w,ok:w.length===slots.length};
  }
  // Alinea la frase completa. Devuelve cada palabra con su tiempo y la pronunciación correcta más cercana.
  align(audio,words){
    const pr=words.map(w=>this.dict.get(w));const miss=words.filter((w,i)=>!pr[i]);if(miss.length)return{miss};
    const r=this.run(audio,pr.map(p=>p.map(x=>this.name(x))));
    if(!r.ok)return{fail:true};
    return{score:r.score,words:r.w.map((x,i)=>({w:words[i],p:x.t.slice(2).split('_'),b:x.b,e:x.b+x.d}))};
  }
  // Compara una palabra con sus errores típicos usando solo el audio de alrededor.
  word(audio,al,k,only){
    const A=al.words,i=Math.max(0,k-1),j=Math.min(A.length-1,k+1);
    const cut=audio.subarray(Math.max(0,Math.floor((A[i].b-.1)*SR)),Math.min(audio.length,Math.ceil((A[j].e+.1)*SR)));
    const sl=A.slice(i,j+1).map(x=>[this.name(x.p)]);const r0=this.run(cut,sl);if(!r0.ok)return[];
    return errorsFor(A[k].w,A[k].p).filter(e=>!only||only(e)).map(e=>{const s=sl.slice();s[k-i]=[this.name(e.p)];const r=this.run(cut,s);return{...e,llr:r.ok?r.score-r0.score:-9999}});
  }
  // Umbrales [claro, quizá]. Si hay voces de referencia para esa palabra, se exige superar lo que
  // esas voces, que la dicen bien, obtienen por casualidad (site/voz/en/referencia.json).
  limits(w,e){const v=this.ref[w]?.[e.r+e.i];if(v!==undefined)return[Math.max(v+80,40),Math.max(v+30,10)];
    return e.r==='esC'&&!e.pv?[40,0]:e.t}
  // Un bucle libre de sonidos da la referencia: si la frase encaja peor que él, se dijo otra cosa.
  loop(audio){this.d.set_grammar('#JSGF V1.0;\ngrammar l;\npublic <s> = ( '+PH.map(p=>this.name([p])).join(' | ')+' )+ ;');this.d.start();this.d.process_audio(audio,false,true);this.d.stop();this.M._decoder_hyp(this.d.cdecoder,this.ptr);return this.M.HEAP32[this.ptr>>2]}
  // Resultado: {status, words:[{w,level,errs:[{r,sure}],checked:[reglas]}]}
  analyze(audio,text){
    const ws=tokens(text);if(!ws.length||ws.length>60)return{status:'text'};
    let top=0;for(const x of audio)top=Math.max(top,Math.abs(x));
    if(audio.length<SR*.35||top<.01)return{status:'quiet'};
    const au=audio.map(x=>x/top*.6),guess=new Set;
    for(const w of ws)if(!this.dict.has(w)){guess.add(w);this.dict.set(w,[spell(w)])}
    const done=r=>{for(const w of guess)this.dict.delete(w);return r};
    const al=this.align(au,ws);if(!al.words)return done({status:'other'});
    const fit=(al.score-this.loop(au))/(au.length/160);if(fit<(ws.length<3?8:FIT))return done({status:'other',fit});
    const words=al.words.map((x,k)=>{const c=guess.has(x.w)?[]:this.word(au,al,k);const at={},pv=k>0&&vow(al.words[k-1].p.at(-1));
      for(const e of c){const[t1,t2]=this.limits(x.w,{...e,pv}),m=e.llr-t2;if(m>0&&(!at[e.i]||m>at[e.i].m))at[e.i]={r:e.r,i:e.i,sure:e.llr>t1,m}}
      const errs=Object.values(at).sort((a,b)=>b.sure-a.sure||b.m-a.m).slice(0,2);
      return{w:x.w,p:x.p,b:x.b,e:x.e,skip:guess.has(x.w),errs,checked:[...new Set(c.map(e=>e.r))],level:errs.some(e=>e.sure)?'bad':errs.length?'maybe':'ok'}});
    return done({status:'ok',fit,words});
  }
}
// Lectura aproximada de nombres propios que no están en el diccionario; solo sirve para alinear.
const LT={a:'AE',b:'B',c:'K',d:'D',e:'EH',f:'F',g:'G',h:'HH',i:'IH',j:'JH',k:'K',l:'L',m:'M',n:'N',o:'OW',p:'P',q:'K',r:'R',s:'S',t:'T',u:'UW',v:'V',w:'W',x:'K S',y:'IY',z:'Z'};
const spell=w=>w.replace(/[^a-z]/g,'').split('').flatMap(c=>LT[c].split(' ')).filter((p,i,a)=>p!==a[i-1]).concat([]);
