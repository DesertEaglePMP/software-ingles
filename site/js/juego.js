// Puntos, misiones del día y sonidos de acierto.
import {local} from './platform.js';
import {S,put,day,toast} from './core.js';
export const MIS=[['l',2,'Completa 2 lecciones'],['r',10,'Acierta 10 palabras'],['h',3,'Di 3 frases en voz alta']];
export const today=()=>S.xp[day()]||{};
export const totalXP=()=>Object.values(S.xp).reduce((a,d)=>a+(d.x||0),0);
// Suma puntos (x), lecciones (l), palabras (r) y frases dichas (h). Cada misión cumplida da 10 puntos más.
export function earn(o){const a=today(),b={x:0,l:0,r:0,h:0,...a};for(const k in o)b[k]+=o[k];for(const[k,n,t]of MIS)if((a[k]||0)<n&&b[k]>=n){b.x+=10;toast(`Misión cumplida: ${t}. Ganaste 10 puntos más.`)}put('xp',day(),b);dispatchEvent(new Event('puntos'));return b}
let ac;export function beep(ok){if(local.get('sonidos')===false)return;try{ac??=new AudioContext;ac.resume?.();(ok?[660,880]:[230,180]).forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.1;o.type=ok?'sine':'triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.14,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.2)})}catch{}}
