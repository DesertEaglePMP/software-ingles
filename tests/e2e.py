"""Prueba de extremo a extremo. Uso: python tests/e2e.py [carpeta del sitio] [carpeta de salida]"""
import sys,json,threading,http.server,functools,os
from playwright.sync_api import sync_playwright
SITE=os.path.abspath(sys.argv[1] if len(sys.argv)>1 else 'site');OUT=sys.argv[2] if len(sys.argv)>2 else '/tmp';EXE=os.environ.get('CHROME');PART=os.environ.get('PARTE','')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=SITE));threading.Thread(target=srv.serve_forever,daemon=True).start();U=f'http://127.0.0.1:{srv.server_port}/'
STUB="""(()=>{const s=window.speechSynthesis;if(!s)return;s.speak=u=>setTimeout(()=>{u.onstart&&u.onstart();u.onend&&u.onend()},1);s.cancel=()=>{}})();"""
# Claude simulado: base de datos en memoria del navegador, IA y Notion
MOCK="""(()=>{const DB={};window.__calls=[];window.__DB=DB;const doc=p=>({get:async()=>({exists:p in DB,data:()=>DB[p],metadata:{}}),set:async v=>{JSON.stringify(v);DB[p]=structuredClone(v)}});
const NS={db:{doc,collection:p=>({doc:i=>doc(p+'/'+i)})},user:{id:async()=>'u1'},sample:async(t)=>{const s=typeof t==='string'?t:t[0].content;if(s.includes('examiner'))return{text:'```json\\n'+JSON.stringify({score:3.5,max:5,criteria:[{n:'Task <b>',s:3.5,c:'bien'}],errors:[{bad:'I has',good:'I have',why:'x'},{bad:'inventado no existe',good:'y',why:'z'}],better:'Better',next:'Practica'})+'\\n```'};if(s.includes('"questions"')){const T='Honey bees dance to tell others where food is. The dance shows both direction and distance. Scientists learned this in the twentieth century. The angle of the dance matters a great deal to the colony.';return{text:JSON.stringify({title:'Bees',text:T,questions:[{q:'Why do bees dance?',o:['To share the location of food','To rest','To fight','To sleep'],e:'dance to tell others where food is',x:'ok'},{q:'What does it show?',o:['Direction and distance','Colour','Weather','Age'],e:'shows both direction and distance',x:''},{q:'FAKE',o:['a1','b1','c1','d1'],e:'this sentence is not there',x:''}]})}}return{text:'Nice! What else? Corrección: I have.'}},
downloads:{save:async f=>{window.__calls.push(['save',f.filename])}},mcp:{callTool:async(s,t,i)=>{window.__calls.push([t,i]);if(t==='notion-query-data-sources')return{payload:{results:window.__units.map(c=>({'Código':c,url:'https://app.notion.com/p/'+c}))}};if(t==='notion-create-pages')return{payload:{pages:[{id:'pg',url:'https://app.notion.com/p/x'}]}};if(t==='notion-create-database')return{payload:{result:'collection://00000000-0000-4000-8000-000000000001'}};return{payload:{}}}}};
window.claude={use:async n=>NS[n]??null}})();"""
fails=[]
def ck(c,m):
    print(('ok   ' if c else 'FALLA ')+m)
    if not c:fails.append(m)
D=lambda n:json.load(open(f'{SITE}/data/{n}.json'))
def solve(p,right=True):
    """Responde la pantalla visible del examen con la clave."""
    return p.evaluate("""async([right])=>{const c=await import('./js/exam.js');const r=c.run();const s=r.secs[r.si];const X=await (await fetch('data/'+r.exam+(r.form?'-'+(r.form+1):'')+'.json')).json();const sec=X[s];
     const flat=[];if(r.exam==='toefl')for(const k of ['stage1','lower','upper'])sec[k]?.forEach((it,i)=>flat.push([k+'.'+i,it]));else sec.forEach((it,i)=>flat.push(['p'+i,it]));
     for(const [id,it] of flat){const qs=it.k==='ctw'?[...it.p.matchAll(/\\w+\\{(\\w+)\\}/g)].map((m,i)=>[id+'.'+i,m[1]]):it.k==='lcr'?[[id+'.0',it.o[0],it.o[1]]]:it.groups?it.groups.flatMap((g,gi)=>g.qs.map((q,i)=>[`${id}.${gi}.${i}`,q.t==='mc'?q.o[0]:q.t==='gap'?q.a.split('|')[0]:q.a,q.t==='mc'?q.o[1]:q.t==='sel'?(q.a+1)%g.opts.length:'zzz'])):it.qs.map((q,i)=>[id+'.'+i,q.o[0],q.o[1]]);
      for(const [q,a,b] of qs){const v=right?a:(b??'zz');const e=document.querySelector(`[data-i="${q}"]`);if(e){e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}))}const m=document.querySelector(`[data-q="${q}"]`);if(m)[...m.querySelectorAll('.opt')].find(x=>x.dataset.v===v).click()}}}""",[right])
def exam(p,e,s,right=True,form=0):
    p.goto(U+'#examenes');p.click(f'[data-fe="{e}"][data-form="{form}"]');p.click(f'[data-e="{e}"][data-s="{s}"]');p.click('#st')
    for _ in range(60):
        p.wait_for_timeout(15)
        if p.query_selector('a[href^="#intento-"]'):break
        if p.query_selector('#pl'):p.click('#pl');p.wait_for_function("!document.querySelector('#au .flash')")
        solve(p,right)
        b=p.query_selector('#z > button.pri')
        if b:b.click()
    return p.evaluate("()=>{const a=Object.values(JSON.parse(localStorage['rutac1.att'])).sort((x,y)=>y.t-x.t)[0];return a}")
with sync_playwright() as pw:
    b=pw.chromium.launch(**({'executable_path':EXE} if EXE else {}))
    def new(w=1280,h=860,mock=False,**k):
        c=b.new_context(viewport={'width':w,'height':h},accept_downloads=True,service_workers='block',**k);c.add_init_script(STUB)
        if mock:c.add_init_script('window.__units='+json.dumps([u['id'] for l in D('course') for u in l['units']])+';'+MOCK)
        p=c.new_page();p.errs=[];p.on('pageerror',lambda e:p.errs.append(str(e)));p.on('console',lambda m:m.type=='error' and p.errs.append(m.text));return p
    # 0. instalar según el equipo
    if PART in('','instalar'):
        X='Mozilla/5.0 (%s) AppleWebKit/537.36 (KHTML, like Gecko) %s Safari/537.36'
        for n,ua,w,h,tx,href in(('celular',X%('Linux; Android 15; K','Chrome/140.0.0.0 Mobile'),375,740,'tu celular','Android.apk'),('tableta',X%('Linux; Android 15; K','Chrome/140.0.0.0'),800,1100,'tu tableta','Android.apk'),('iphone','Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X) AppleWebKit/605.1.15 Version/19.0 Mobile/15E148 Safari/604.1',375,740,'tu iPhone',None),('ipad','Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/19.0 Safari/605.1.15',820,1180,'tu iPad',None),('windows',X%('Windows NT 10.0; Win64; x64','Chrome/140.0.0.0'),1280,860,'tu computadora','Windows.exe')):
            p=new(w,h,user_agent=ua,has_touch=n!='windows');n=='ipad' and p.add_init_script("Object.defineProperty(Navigator.prototype,'maxTouchPoints',{get:()=>5})");p.goto(U);p.wait_for_selector('.nodo');ck(p.is_visible('#get') and tx in p.inner_text('.band'),f'{n}: botón de instalar en la portada');p.screenshot(path=f'{OUT}/portada-{n}.png')
            p.click('.band a[href="#instalar"]');p.wait_for_selector('h1:has-text("Instalar en")');v=p.evaluate("[...document.querySelectorAll('.wrap a.pri')].filter(a=>!a.closest('details')).map(a=>a.href)")
            ck((len(v)==1 and v[0].endswith(href)) if href else (v==[] and 'Agregar a inicio' in p.inner_text('.wrap ol >> nth=0')),f'{n}: opción correcta {v}');ck(p.evaluate('document.documentElement.scrollWidth<=innerWidth') and not p.errs,f'{n}: sin desborde ni errores {p.errs}');p.screenshot(path=f'{OUT}/instalar-{n}.png')
            if n=='celular':
                p.evaluate("()=>{const e=new Event('beforeinstallprompt');e.prompt=()=>{window.__p=1};e.userChoice=Promise.resolve({outcome:'accepted'});dispatchEvent(e)}");p.click('#in');ck(p.evaluate('window.__p')==1,'instalación directa desde Chrome');p.evaluate("dispatchEvent(new Event('appinstalled'))");ck(not p.is_visible('#get'),'el botón desaparece al instalar')
            p.context.close()
        if PART:b.close();print('FALLAS:',fails);sys.exit(bool(fails))
    if 'nube' not in PART:
        # 1. rutas y desbordes
        R=['inicio','nivel','ruta','u-b1-2','palabras','repaso','tarjetas','aprende','veloz','mas','l-a1-1-0','salto-b1-1','errores','libros','libro-stories','taller','dictado','mixto','repite','tutor','progreso','examenes','enlaces']
        for w,h in((1280,860),(375,740)):
            p=new(w,h);p.goto(U);p.wait_for_selector('.nodo')
            for r in R:
                p.evaluate(f"location.hash='{r}'");p.wait_for_timeout(120)
                o=p.evaluate('document.documentElement.scrollWidth-innerWidth')
                if o>0:ck(False,f'desborde {r} a {w}px: {o}')
                if r in('inicio','u-b1-2','examenes','libro-stories','enlaces'):p.screenshot(path=f'{OUT}/{r}-{w}.png')
            ck(not p.errs,f'rutas a {w}px sin errores {p.errs[:3]}')
        # 2. unidad completa con respuestas correctas
        p=new();u=D('course')[0]['units'][0];p.goto(U+'#u-a1-1');p.wait_for_selector('.steps');p.click('.steps button:nth-child(4)')
        for q in u['quiz']:
            if q['t']=='mc':p.click(f'.opt:text-is({json.dumps(q["o"][0])})')
            elif q['t']=='gap':p.fill('#gapin',q['a'][0]);p.click('form .pri')
            else:
                for i,t in enumerate(q['a'].rstrip('.?!').split(' ')):
                    t=t.lower() if i==0 and t!='I' else t;p.locator('[data-b] button').get_by_text(t,exact=True).first.click()
                p.click('[data-ok]')
            ok=p.inner_text('.fb');assert ok.startswith('Correcto'),(q,ok);p.click('.fb + .pri')
        ck('100 %' in p.inner_text('#z'),'cuestionario perfecto da 100 %')
        ck(p.evaluate("Object.keys(JSON.parse(localStorage['rutac1.cards'])).length")==8,'8 palabras entran al repaso')
        p.goto(U+'#tarjetas');p.wait_for_selector('#see');p.click('#see');p.click('[data-g="2"]');p.wait_for_timeout(50);ck('Quedan 7' in p.inner_text('#z'),'repaso espaciado avanza')
        # 3. prueba de nivel: todo mal lleva a A1
        p.goto(U+'#nivel');p.wait_for_selector('.q')
        for _ in range(30):
            if 'Empiezas' in p.inner_text('#main'):break
            if p.query_selector('#gapin'):p.fill('#gapin','zzz');p.click('form .pri')
            else:
                p.click('.opt >> nth=0')
            p.click('.fb + .pri')
        ck('Empiezas en' in p.inner_text('h1'),'prueba de nivel termina: '+p.inner_text('h1'))
        # 4. exámenes de respuesta cerrada
        for e,s,tot in(('toefl','reading',50),('toefl','listening',47),('ielts','reading',40),('ielts','listening',40)):
            for f in(0,1,2):
                a=exam(p,e,s,True,f);ck(a['raw']==tot and a['band']==(6 if e=='toefl' else 9) and a['form']==f,f'{e} {f+1} {s} perfecto: {a["raw"]}/{a["of"]} banda {a["band"]} {a.get("mod")}')
                a=exam(p,e,s,False,f);ck(a['raw']==0 and a['band']<=1,f'{e} {f+1} {s} en blanco o mal: {a["raw"]}/{a["of"]} banda {a["band"]} {a.get("mod")}')
        p.click('a[href^="#intento-"]');p.wait_for_selector('.fb');ck(p.locator('.fb').count()==40,'revisión muestra 40 respuestas con evidencia')
        # 5. descargas
        p.goto(U+'#enlaces');p.wait_for_selector('[data-f=anki]')
        for f in('anki','obsidian','csv','ics','json'):
            with p.expect_download() as d:p.locator(f'[data-f={f}]').first.click()
            d.value.save_as(f'{OUT}/{d.value.suggested_filename if f!="json" else "progreso.json"}')
        q=new();q.goto(U+'#enlaces');q.wait_for_selector('#rs',state='attached');q.set_input_files('#rs',f'{OUT}/progreso.json');q.wait_for_timeout(200);ck(q.evaluate("Object.keys(JSON.parse(localStorage['rutac1.att']||'{}')).length")==24,'copia restaurada en otro dispositivo')
        ck(not p.errs,f'sin errores {p.errs[:3]}')
    if 'web' in PART:b.close();print('FALLAS:',fails);sys.exit(bool(fails))
    # 6. dentro de Claude (simulado): escritura, habla, IA, Notion, nube
    p=new(mock=True);p.goto(U);p.wait_for_selector('.nodo');p.wait_for_timeout(300)
    for e,s,f in[(e,s,f) for f in(0,1,2) for e in('toefl','ielts') for s in('writing','speaking')]:
        p.goto(U+'#examenes');p.click(f'[data-fe="{e}"][data-form="{f}"]');p.click(f'[data-e="{e}"][data-s="{s}"]');p.click('#st')
        for _ in range(40):
            p.wait_for_timeout(20)
            if p.query_selector('a[href^="#intento-"]'):break
            if p.query_selector('#pl'):p.click('#pl');p.wait_for_selector('#sx')
            if p.query_selector('#go'):p.click('#go')
            for i in('#es','#sx'):
                if p.query_selector(i):p.fill(i,'I has a long answer about this topic because it matters to people.')
            if p.query_selector('[data-b] button'):
                while p.query_selector('[data-b] button'):p.click('[data-b] button >> nth=0')
            p.click('#z > button.pri')
        p.click('a[href^="#intento-"]');p.click('#gr');p.wait_for_function("document.querySelector('#gr').textContent.includes('nuevo')")
        ck('estimada' in p.inner_text('#bd'),f'{e} {f+1} {s} calificado: {p.inner_text("#bd")}');ck('inventado' not in p.inner_text('#main'),'descarta correcciones que no citan la respuesta')
    p.evaluate("location.hash='taller'");p.click('[data-g=rt]');p.wait_for_selector('.q');ck('de 2' in p.inner_text('#qq'),'pregunta sin evidencia descartada')
    p.evaluate("location.hash='tutor'");p.fill('#tut','I has a dog');p.click('#sd');p.wait_for_timeout(200);ck('What else' in p.inner_text('#ch'),'tutor responde')
    p.evaluate("location.hash='enlaces'");p.click('#nb');p.wait_for_function("/Listo|Todo/.test(document.querySelector('#ns').textContent)",timeout=20000)
    c=p.evaluate('window.__calls');from collections import Counter;print(Counter(x[0] for x in c));w=sum(len(x[1]['pages']) for x in c if x[0]=='notion-create-pages' and 'Palabra' in x[1]['pages'][0]['properties']);ck(w==533,f'{w} palabras enviadas a Notion')
    n=len(c);p.click('#nb');p.wait_for_function("document.querySelector('#ns').textContent.includes('al día')");ck(len(p.evaluate('window.__calls'))==n+1,'segunda sincronización no repite envíos')
    p.wait_for_timeout(3200);ck(p.evaluate("Object.keys(window.__DB).filter(k=>k.startsWith('data/users/u1/')).length")>=2,'progreso guardado en la nube simulada');ck(not p.errs,f'sin errores {p.errs[:3]}')
    b.close()
print('FALLAS:',fails);sys.exit(bool(fails))
