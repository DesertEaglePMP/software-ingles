// Piezas comunes de los simulacros. La opción correcta va siempre primera; la app las mezcla al mostrarlas.
// e = evidencia: frase literal del texto o del audio. build.mjs comprueba que exista.
export const m=(q,o,e,x)=>({t:'mc',q,o,e,x});
export const g=(q,a,e)=>({t:'gap',q,a,e});
export const s=(q,a,e,x)=>({t:'sel',q,a,e,x}); // a = índice en las opciones del grupo
export const ctw=(title,p)=>({k:'ctw',title,p});
export const rd=(k,title,text,qs)=>({k,title,text,qs});
export const L=(k,title,lines,qs)=>({k,title,lines,qs});
export const r=(s,o,x)=>({k:'lcr',s,o,x});
