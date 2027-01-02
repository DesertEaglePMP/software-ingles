import fs from 'fs';import path from 'path';
import {dictionary as cmu} from 'cmu-pronouncing-dictionary';
const S=new URL('src/',import.meta.url).pathname,O=new URL('site/data/',import.meta.url).pathname;fs.mkdirSync(O,{recursive:true});
const err=[];
// ---- IPA from the CMU Pronouncing Dictionary (General American)
const V={AA:'ɑ',AE:'æ',AH:'ʌ',AO:'ɔ',AW:'aʊ',AY:'aɪ',EH:'ɛ',ER:'ɝ',EY:'eɪ',IH:'ɪ',IY:'i',OW:'oʊ',OY:'ɔɪ',UH:'ʊ',UW:'u'};
const C={B:'b',CH:'tʃ',D:'d',DH:'ð',F:'f',G:'ɡ',HH:'h',JH:'dʒ',K:'k',L:'l',M:'m',N:'n',NG:'ŋ',P:'p',R:'r',S:'s',SH:'ʃ',T:'t',TH:'θ',V:'v',W:'w',Y:'j',Z:'z',ZH:'ʒ'};
const ON=new Set('b tʃ d ð f ɡ h dʒ k l m n p r s ʃ t θ v w j z ʒ pl pr bl br tr dr kl kr ɡl ɡr fl fr θr sp st sk sl sw sm sn str spr skr spl kw tw pj bj kj fj mj hj vj'.split(' '));
const us={realise:'realize',summarise:'summarize',emphasise:'emphasize',behaviour:'behavior',labour:'labor',sceptical:'skeptical',apologise:'apologize',enquiry:'inquiry',organise:'organize'};
function ipa(w){return w.split(/[ -]/).map(x=>{const a=cmu[us[x]||x.toLowerCase()];if(!a)return null;const ps=a.split(' '),n=ps.filter(p=>/\d/.test(p)).length;let out=[];
 for(const p of ps){const b=p.replace(/\d/,''),st=p.match(/\d/)?.[0];if(V[b]){let v=V[b];if(b=='AH'&&st=='0')v='ə';if(b=='ER'&&st=='0')v='ɚ';
   if(n>1&&st!='0'){let k=out.length;while(k>0&&!out[k-1].v){const c=out.slice(k-1).map(o=>o.s).join('');if(ON.has(c))k--;else break}out.splice(k,0,{s:st=='1'?'ˈ':'ˌ',m:1})}
   out.push({s:v,v:1})}else out.push({s:C[b]})}
 return out.map(o=>o.s).join('')}).reduce((a,b)=>a===null||b===null?null:a+(a?' ':'')+b,'')}
// ---- course
const levels=[];let u=null,sec='',q=null;const miss=[];
const split=(l,n,where)=>{const p=l.split(' | ').map(s=>s.trim());if(p.length!==n)err.push(where+': '+l);return p};
for(const f of['u1.txt','u2.txt','u3.txt'])for(const raw of fs.readFileSync(S+f,'utf8').split('\n')){const l=raw.trimEnd();if(!l)continue;
 if(l.startsWith('@level ')){const[id,n,d]=split(l.slice(7),3,'level');levels.push({id,n,d,units:[]});continue}
 if(l.startsWith('@unit ')){const[id,t,o]=split(l.slice(6),3,'unit');u={id,t,o,learn:[],ex:[],trap:[],vocab:[],quiz:[],task:null};levels.at(-1).units.push(u);continue}
 if(l.startsWith('@task ')){const[k,p]=split(l.slice(6),2,'task');u.task={k,p};continue}
 if(l[0]=='@'){sec=l.slice(1);continue}
 if(sec=='learn')u.learn.push(l);
 else if(sec=='ex')u.ex.push(split(l,2,u.id));
 else if(sec=='trap')u.trap.push(split(l,3,u.id));
 else if(sec=='vocab')u.vocab.push(split(l,4,u.id));
 else if(sec=='quiz'){const c=l[0],r=l.slice(2);
  if(c=='?'){q={t:'mc',q:r,o:[]};u.quiz.push(q)}else if(c=='*')q.o.unshift(r);else if(c=='-')q.o.push(r);else if(c=='!')q.x=r;
  else if(c=='='){const[a,b,x]=split(r,3,u.id);u.quiz.push({t:'gap',q:a,a:b.split('/').map(s=>s.trim()),x})}
  else if(c=='#'){const[a,x]=split(r,2,u.id);u.quiz.push({t:'order',a,x})}else err.push('quiz '+l)}}
const units=levels.flatMap(l=>l.units);
for(const x of units){if(x.ex.length!=5||x.trap.length!=3||x.vocab.length!=8||x.quiz.length!=8||!x.task)err.push(`${x.id} ex${x.ex.length} tr${x.trap.length} v${x.vocab.length} q${x.quiz.length}`);
 for(const k of x.quiz)if(k.t=='mc'&&(k.o.length!=4||!k.x||new Set(k.o).size!=4))err.push(x.id+' mc '+k.q)}
// ---- vocabulary
const words=[],seen=new Set;const add=(w,lv,un)=>{const k=w[0].toLowerCase();if(seen.has(k)){return}seen.add(k);const p=ipa(k);if(!p)miss.push(k);words.push({id:k.replace(/[^a-z]+/g,'-'),w:w[0],es:w[1],d:w[2],e:w[3],p:p?'/'+p+'/':'',l:lv,u:un})};
for(const l of levels)for(const x of l.units)for(const w of x.vocab)add(w,l.id,x.id);
for(const l of fs.readFileSync(S+'words.txt','utf8').trim().split('\n'))add(split(l,4,'words'),'AC','');
for(const x of units)x.vocab=x.vocab.map(w=>w[0].toLowerCase().replace(/[^a-z]+/g,'-'));
// ---- audiobooks (public domain texts, Project Gutenberg)
const G=S+'libros/';const books=[];
const paras=t=>t.replace(/\r/g,'').split(/\n\s*\n/).map(p=>p.replace(/\s+/g,' ').replace(/--/g,' — ').replace(/_/g,'').replace(/\s+—\s+/g,' — ').trim()).filter(p=>p&&!/^\*[ *]*$/.test(p));
const book=(id,t,a,y,lv,d,ch)=>{ch=ch.map(([n,p])=>({n,p}));const w=ch.reduce((s,c)=>s+c.p.join(' ').split(' ').length,0);fs.writeFileSync(O+`book-${id}.json`,JSON.stringify(ch));books.push({id,t,a,y,lv,d,ch:ch.map(c=>c.n),w})};
const tc=s=>s.toLowerCase().replace(/(^|[\s-])([a-z])/g,(m,a,b)=>a+b.toUpperCase()).replace(/ (And|The|Of|To|In|A|How|Is|For) /g,m=>m.toLowerCase());
{const T=fs.readFileSync(G+'bryant-stories.txt','latin1'),H=[...T.matchAll(/^([A-Z][A-Z ',.-]{8,})\r?$/gm)];const want=['THE LITTLE RED HEN','THE GINGERBREAD MAN','THE COUNTRY MOUSE AND THE CITY MOUSE','HOW BROTHER RABBIT FOOLED THE WHALE AND THE ELEPHANT','THE SUN AND THE WIND','THE ELVES AND THE SHOEMAKER','THE TALKATIVE TORTOISE','THE GOLD IN THE ORCHARD','MARGARET OF NEW ORLEANS','THE NIGHTINGALE','HOW THE SEA BECAME SALT'];
 book('stories','Stories to Tell to Children','Sarah Cone Bryant',1907,'A2','Cuentos cortos con frases repetidas. El mejor punto de partida para escuchar y repetir.',want.map(n=>{const i=H.findIndex(h=>h[1]==n);if(i<0){err.push('story '+n);return[n,[]]}return[tc(n),paras(T.slice(H[i].index+n.length,H[i+1]?.index)).map(p=>p.replace(/\[\d+\]/g,'').trim()).filter(p=>p&&!/^\[/.test(p)&&!/^\d+ /.test(p))]}))}
{const T=fs.readFileSync(G+'burgess-busterbrown.txt','latin1');const P=T.split(/\n([IVX]+)\r?\n\s*\n/);const ch=[];for(let i=1;i<P.length;i+=2){const p=paras(P[i+1]);if(/^[A-Z ',.!?-]+$/.test(p[0]))ch.push([tc(p[0]),p.slice(1).filter(x=>x!='THE END')])}book('buster','The Adventures of Buster Bear','Thornton W. Burgess',1920,'B1','Novela corta de animales. Vocabulario cotidiano y mucho diálogo en pasado.',ch)}
{const T=fs.readFileSync(G+'carroll-alice.txt','latin1').replace(/^\s*CHAPTER XII\s+(\S.*)$/m,'\nCHAPTER XII. $1');const P=T.split(/^CHAPTER [IVX]+\. (.+)$/m);const ch=[];for(let i=1;i<P.length;i+=2)ch.push([P[i].trim(),paras(P[i+1]).filter(x=>x!='THE END')]);book('alice',"Alice's Adventures in Wonderland",'Lewis Carroll',1865,'B2','Clásico lleno de juegos de palabras, modales y diálogo rápido.',ch)}
{const T=fs.readFileSync(G+'chesterton-brown.txt','latin1');const P=T.split(/^([IVX]+\. .+)$/m);const ch=[];for(let i=1;i<P.length;i+=2)ch.push([P[i].replace(/^[IVX]+\. /,'').trim(),paras(P[i+1])]);book('brown','The Wisdom of Father Brown','G. K. Chesterton',1914,'C1','Relatos de detectives con sintaxis compleja, comparable a la lectura más exigente.',ch.filter(([n])=>/Absence|Passage|Machine|Purple/.test(n)))}
// ---- exams
const exams=[];for(const e of['toefl','ielts'])for(const n of['','-2','-3'])exams.push([e+n,e,(await import(S+e+n+'.mjs')).default]);
// Cada respuesta debe tener evidencia literal y cada forma, la misma estructura que el examen real
const SHAPE={reading:{stage1:'ctw ctw daily2 daily3 academic5',lower:'ctw daily2 daily3 daily2 daily3',upper:'ctw academic5 academic5'},listening:{stage1:'lcr '.repeat(8)+'conv2 conv2 conv2 ann2 ann2 talk4',lower:'lcr '.repeat(11)+'conv2 conv2 ann2 ann2 ann2 talk4',upper:'lcr '.repeat(7)+'conv2 conv2 ann2 talk4 talk4 talk4'}};
const sortK=x=>x.trim().split(' ').sort().join(' ');
for(const[f,e,X]of exams){const bad=x=>err.push(f+': '+x);
 const q1=(q,src,opts,n)=>{if(!src.some(t=>t.includes(q.e)))bad('sin evidencia: '+q.q+' | '+q.e);
  if(q.t==='mc'&&(q.o.length!==n||new Set(q.o).size!==n))bad('opciones: '+q.q);if(q.t==='sel'&&!opts?.[q.a])bad('clave fuera de rango: '+q.q);
  if(q.t==='gap'&&(q.q.split('___').length!==2||/\s/.test(q.a.split('|')[0])))bad('hueco: '+q.q)};
 if(e==='toefl'){for(const s in SHAPE)for(const k in SHAPE[s]){const got=X[s][k].map(i=>i.k+(i.qs?i.qs.length:'')).join(' ');if(sortK(got)!==sortK(SHAPE[s][k]))bad(`${s} ${k}: ${got}`);
   for(const i of X[s][k]){if(i.k==='ctw'){const c=[...i.p.matchAll(/(\w+)\{(\w+)\}/g)].length;if(c!==10||i.p.split('{').length!==11)bad(`${i.title}: ${c} huecos`)}else if(i.k==='lcr'){if(new Set(i.o).size!==4)bad(i.s)}else for(const q of i.qs)q1(q,i.text?[i.text]:i.lines.map(l=>l[1]),null,4)}}
  if(X.writing.build.length!==10||X.speaking.repeat.length!==7||X.speaking.interview.length!==4||X.writing.email.points.length!==3||X.writing.disc.posts.length!==2)bad('writing o speaking incompletos');
  for(const b of X.writing.build)for(const x of b.x)if((' '+b.a.toLowerCase().replace(/[.?!]$/,'')+' ').includes(' '+x.toLowerCase()+' '))bad('pieza sobrante repetida: '+b.a)}
 else{for(const s of['listening','reading']){const all=X[s].flatMap(p=>p.groups.flatMap(g=>g.qs));if(all.length!==40||X[s].length!==(s==='reading'?3:4))bad(`${s}: ${all.length} preguntas`);
   for(const p of X[s]){const src=p.text?[p.text]:p.lines.map(l=>l[1]);for(const g of p.groups)for(const q of g.qs){q1(q,src,g.opts,s==='reading'?4:3);if(s==='reading'&&q.t==='gap'&&!q.a.split('|').some(a=>q.e.toLowerCase().includes(a.toLowerCase())))bad('la clave no está en la evidencia: '+q.q)}
    for(const l of p.lines||[])if(!['W','M','M2'].includes(l[0]))bad('voz '+l[0])}}
  const w=X.reading.reduce((a,p)=>a+p.text.split(/\s+/).length,0);if(w<2100||w>2750)bad('palabras de Reading: '+w);if(X.speaking.p1.length!==4||X.speaking.p3.length!==4)bad('speaking')}}
fs.writeFileSync(O+'course.json',JSON.stringify(levels));fs.writeFileSync(O+'words.json',JSON.stringify(words));fs.writeFileSync(O+'books.json',JSON.stringify(books));for(const[f,,X]of exams)fs.writeFileSync(O+f+'.json',JSON.stringify(X));
console.log('units',units.length,'quiz',units.length*8,'words',words.length,'no ipa',miss.join(', '));console.log(books.map(b=>`${b.t}: ${b.ch.length} ch ${b.w} w`).join('\n'));console.log('ERR',err);
console.log(['improve','research','photograph','development','unlikely','environment'].map(w=>w+' '+ipa(w)).join('  '));
if(err.length)process.exit(1);
