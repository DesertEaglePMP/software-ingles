"""Prueba del camino y de todas las lecciones. Uso: python tests/camino.py [carpeta del sitio] [carpeta de salida]"""
import sys,json,threading,http.server,functools,os
from playwright.sync_api import sync_playwright
SITE=os.path.abspath(sys.argv[1] if len(sys.argv)>1 else 'site');OUT=sys.argv[2] if len(sys.argv)>2 else '/tmp';EXE=os.environ.get('CHROME')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=SITE));threading.Thread(target=srv.serve_forever,daemon=True).start();U=f'http://127.0.0.1:{srv.server_port}/'
STUB="""(()=>{const s=window.speechSynthesis;s.speak=u=>setTimeout(()=>{u.onstart&&u.onstart();u.onend&&u.onend()},1);s.cancel=()=>{}})();"""
# Resuelve la pantalla actual tocando los botones, como lo haría una persona.
SOLVE="""async()=>{const {now}=await import('./js/leccion.js');const Q=(s,r=document)=>[...r.querySelectorAll(s)];
window.__tap=(right=true)=>{const m=now();if(!m)return 'fin';const s=m.step,c=()=>document.querySelector('#jc').click();
 if(s.t==='tip'||s.t==='word'||s.t==='speak'){(document.querySelector('#jn')||document.querySelector('#jk')).click();return s.t}
 if(s.t==='pairs'){const a=Q('.par>div:first-child .opt'),b=Q('.par>div:last-child .opt');a[0].click();b.find(x=>x.dataset.w!==a[0].dataset.w).click();for(const x of a){x.click();b.find(y=>y.dataset.w===x.dataset.w).click()}}
 else{if(s.t==='mc'){const t=document.createElement('p');const os=Q('.opt span');const ok=s.md?null:s.o[0];const strip=x=>x.replace(/\\*/g,'');const w=os.filter(x=>x.textContent===strip(s.o[0]));if(w.length!==1)return 'ERROR opciones '+JSON.stringify(s.o);(right?w[0]:os.find(x=>x!==w[0])).closest('.opt').click()}
  else if(s.t==='type'){const i=document.querySelector('#ji');i.value=right?s.a:'zzz';i.dispatchEvent(new Event('input',{bubbles:true}))}
  else if(s.t==='build'){const w=s.a.split(/\\s+/).map(x=>x.replace(/^[^\\p{L}\\p{N}£$]+|[^\\p{L}\\p{N}%]+$/gu,'')).filter(Boolean);for(const x of right?w:w.slice(0,1)){const b=Q('[data-b] button:not(:disabled)').find(y=>y.textContent===x);if(!b)return 'ERROR falta '+x;b.click()}}
  c();const f=document.querySelector('#jf').className;if(f!==(right?'ok':'bad'))return 'ERROR '+s.t+' '+s.a+' '+(s.o||'')+' '+f}
 document.querySelector('#jn').click();return s.t};
window.__all=(n=80,right=true)=>{const o=[];while(n--){const r=__tap(right);if(r==='fin')return o;o.push(r);if(r.startsWith('ERROR'))return o}return o.concat('ERROR sin fin')}}"""
fails=[]
def ck(c,m):
    print(('ok   ' if c else 'FALLA ')+m,flush=True)
    if not c:fails.append(m)
with sync_playwright() as pw:
    b=pw.chromium.launch(**({'executable_path':EXE} if EXE else {}))
    def new(w,h,**k):
        c=b.new_context(viewport={'width':w,'height':h},service_workers='block',**k);c.add_init_script(STUB);p=c.new_page();p.errs=[];p.on('pageerror',lambda e:p.errs.append(str(e)));p.on('console',lambda m:m.type=='error' and p.errs.append(m.text));p.goto(U);p.wait_for_selector('.nodo');p.evaluate(SOLVE);return p
    nov=lambda p,n:ck(p.evaluate('document.documentElement.scrollWidth<=innerWidth'),n+': sin desborde')
    go=lambda p,h:(p.evaluate(f"location.hash='{h}'"),p.wait_for_timeout(60))
    shot=lambda p,n,**k:p.screenshot(path=f'{OUT}/{n}.png',**k)
    # 1. principiante en celular: la primera unidad, parada por parada
    p=new(375,740,device_scale_factor=2);nov(p,'camino');shot(p,'camino-nuevo-375');ck(p.locator('.nodo.actual').count()==1 and p.locator('.nodo.abierta').count()==1,'empieza con la primera parada y el reto abiertos')
    go(p,'l-a1-1-1');ck('#inicio' in p.url,'una parada cerrada no se abre por enlace')
    p.click('#sigue');p.wait_for_selector('.jue');seen=set()
    for _ in range(40):
        t=p.evaluate("import('./js/leccion.js').then(m=>m.now()?.step.t+(m.now()?.step.say?'-voz':''))")
        if t.startswith('undefined'):break
        if t not in seen:seen.add(t);nov(p,'ejercicio '+t);shot(p,'ej-'+t)
        r=p.evaluate('__tap()');
        if r.startswith('ERROR'):ck(False,r);break
    ck('Lección perfecta' in p.inner_text('h1'),'lección de palabras perfecta');nov(p,'final');shot(p,'final-375')
    ck(p.evaluate("Object.values(JSON.parse(localStorage['rutac1.cards'])).filter(c=>c.i===1&&c.d>Date.now()+6e7).length")==4,'las 4 palabras vuelven mañana')
    p.click('.fin .pri');p.wait_for_selector('.jue');r=p.evaluate('__tap(true)');p.evaluate('__tap(false)');e=p.evaluate('__all()');ck('Lección completada' in p.inner_text('h1') and not any(x.startswith('ERROR') for x in e),f'el ejercicio fallado vuelve al final {len(e)}')
    p.click('.fin >> text=Volver al camino');p.wait_for_selector('#aqui');p.wait_for_timeout(100);y=p.evaluate("document.querySelector('#aqui').getBoundingClientRect().y");ck(0<y<640,f'el camino se abre en la parada siguiente ({y:.0f})');shot(p,'camino-375')
    ck(p.locator('.nodo.hecha').count()==2,'dos paradas completadas')
    # salir a mitad
    p.click('#aqui');p.wait_for_selector('.jue');p.evaluate('__tap()');p.click('#jx');ck('Salir' in p.inner_text('#jf'),'pide confirmar antes de salir');shot(p,'salir-375');p.click('#jq');ck('Continuar' in p.inner_text('#jf') or 'Comprobar' in p.inner_text('#jf'),'sigue donde estaba');p.evaluate('__tap()');p.click('#jx');p.click('#jy');p.wait_for_selector('.nodo');ck(not p.evaluate("document.body.classList.contains('foco')"),'vuelve al camino')
    # reto: fallar y luego superar
    go(p,'l-a1-1-5');p.evaluate('__all(80,false)');ck('Casi' in p.inner_text('h1') and p.evaluate("Object.keys(JSON.parse(localStorage['rutac1.errs'])).length")==8,'reto fallado: 8 errores para repasar')
    p.click('#otra');p.wait_for_selector('.jue');p.evaluate('__all()');ck('Unidad superada' in p.inner_text('h1') and 'Presente simple' in p.inner_text('.fin'),'reto superado abre la unidad 2');p.click('.fin .pri');ck('l-a1-2-0' in p.url,'sigue en la unidad 2')
    # saltar
    go(p,'inicio');ck(p.locator('a[href="#salto-a1-4"]').count()==1,'unidad cerrada ofrece saltar');go(p,'salto-a1-4');p.evaluate('__all()');ck('Se abrió' in p.inner_text('h1'),'el salto abre la unidad 4');p.click('.fin .pri');ck('l-a1-4-0' in p.url,'empieza la unidad 4')
    # palabras
    p.evaluate("()=>{const c=JSON.parse(localStorage['rutac1.cards']);Object.values(c).forEach((x,i)=>{x.d=1;x.i=[0,3,9,30][i%4];x.r=2});localStorage['rutac1.cards']=JSON.stringify(c)}");p.goto(U+'#palabras');p.reload();p.wait_for_selector('.jardin');p.evaluate(SOLVE);nov(p,'palabras');shot(p,'palabras-375')
    go(p,'repaso');e=p.evaluate('__all()');ck('Repaso terminado' in p.inner_text('h1') and 'type' in e and 'mc' in e,f'repaso mixto {e}');ck(p.evaluate("Object.values(JSON.parse(localStorage['rutac1.cards'])).every(c=>c.d>Date.now())"),'las palabras repasadas se reprograman')
    go(p,'aprende');p.evaluate('__all()');ck('5 palabras más' in p.inner_text('h1'),'aprende 5 palabras nuevas')
    go(p,'veloz');p.click('#st');nov(p,'contrarreloj');shot(p,'veloz-375')
    for _ in range(3):p.evaluate("async()=>{const D=(await import('./js/core.js')).D;const w=document.querySelector('.vel').textContent,es=D.words.find(x=>x.w===w).es;[...document.querySelectorAll('#z .opt')].find(x=>x.textContent!==es).click()}");p.wait_for_timeout(1250)
    ck('Acertaste 0' in p.inner_text('.fin'),'contrarreloj termina con tres fallos')
    go(p,'mas');ck(p.evaluate('document.documentElement.dataset.gama')=='agua' and p.locator('.gamas input').count()==7,'empieza en verde agua, con siete gamas');p.click('label:has(#g-cielo)');p.reload();p.wait_for_selector('.gamas');ck(p.evaluate('document.documentElement.dataset.gama')=='cielo' and p.is_checked('#g-cielo'),'la gama elegida se conserva');p.click('label:has(#g-agua)');p.evaluate(SOLVE)
    for r in('mas','progreso','ruta','u-a1-1-4'):go(p,r);nov(p,r);shot(p,r+'-375')
    ck(not p.errs,f'celular sin errores {p.errs[:3]}')
    # 2. teclado en computadora
    p=new(1280,860);shot(p,'camino-1280');go(p,'l-a1-1-0');p.keyboard.press('Enter');p.keyboard.press('Enter');p.keyboard.press('2');p.keyboard.press('Enter');ck(p.evaluate("document.querySelector('#jf').className")in('ok','bad'),'se juega con el teclado');shot(p,'teclado-1280')
    # 3. las 240 lecciones se pueden resolver
    r=p.evaluate("""async()=>{const {D}=await import('./js/core.js'),{LES,unitSteps,lesson}=await import('./js/leccion.js');const bad=[],len=[];let n=0;for(const u of D.units)for(let k=0;k<6;k++)for(const seed of['a','b']){const st=unitSteps(u,k,seed);len.push(st.length);if(st.length<6)bad.push(u.id+'.'+k+' corta '+st.length);let end=null;lesson({title:'t',steps:st,onDone:r=>end=r});const o=__all();n+=o.length;const e=o.filter(x=>x.startsWith('ERROR'));if(e.length||!end||end.right!==end.total)bad.push(u.id+'.'+k+' '+e.join())}return{n,bad,min:Math.min(...len),max:Math.max(...len)}}""")
    ck(not r['bad'],f"240 lecciones: {r['n']} ejercicios, de {r['min']} a {r['max']} por lección {r['bad'][:6]}");ck(not p.errs,f'computadora sin errores {p.errs[:3]}')
    b.close()
print('FALLAS:',fails);sys.exit(bool(fails))
