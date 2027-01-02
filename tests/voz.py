"""Prueba del asistente de voz con micrófono simulado. Uso: python tests/voz.py [carpeta del sitio] [carpeta de salida]
El audio de tests/audio entra por el micrófono del navegador. La IA y la voz a texto son simuladas."""
import sys,json,threading,http.server,functools,os
from playwright.sync_api import sync_playwright
SITE=os.path.abspath(sys.argv[1] if len(sys.argv)>1 else 'site');OUT=sys.argv[2] if len(sys.argv)>2 else '/tmp';EXE=os.environ.get('CHROME');A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'audio')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=SITE));threading.Thread(target=srv.serve_forever,daemon=True).start();U=f'http://127.0.0.1:{srv.server_port}/'
TXT=json.load(open(f'{A}/frases.json'))
STUB="""(()=>{window.__said=[];const s=window.speechSynthesis;s.speak=u=>{window.__said.push(u.text);setTimeout(()=>{u.onstart&&u.onstart();u.onend&&u.onend()},30)};s.cancel=()=>{};
window.webkitSpeechRecognition=window.SpeechRecognition=class{start(){window.__sr=(window.__sr||0)+1;this.t=setTimeout(()=>{const r=[{transcript:window.__heard||''}];r.isFinal=true;if(window.__heard)this.onresult({results:[r]})},2500)}stop(){clearTimeout(this.t);setTimeout(()=>this.onend&&this.onend(),20)}}})();"""
fails=[]
def ck(c,m):
    print(('ok   ' if c else 'FALLA ')+m,flush=True)
    if not c:fails.append(m)
with sync_playwright() as pw:
    def new(wav,w=1280,h=860,key=True,**k):
        b=pw.chromium.launch(args=['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream',f'--use-file-for-fake-audio-capture={A}/{wav}.wav','--autoplay-policy=no-user-gesture-required'],**({'executable_path':EXE} if EXE else {}))
        c=b.new_context(viewport={'width':w,'height':h},service_workers='block',**k);c.add_init_script(STUB)
        if key:c.add_init_script("localStorage.setItem('rutac1.key','\"sk-ant-prueba\"')")
        p=c.new_page();p.errs=[];p.reqs=[];p.on('pageerror',lambda e:p.errs.append(str(e)));p.on('console',lambda m:m.type=='error' and p.errs.append(m.text+str(m.location)))
        def api(r):
            p.reqs.append(r.request.post_data_json);r.fulfill(status=200,headers={'access-control-allow-origin':'*'},json={'content':[{'type':'text','text':json.dumps(p.ans)}]})
        p.route('https://api.anthropic.com/**',lambda r:r.fulfill(status=204,headers={'access-control-allow-origin':'*','access-control-allow-headers':'*'}) if r.request.method=='OPTIONS' else api(r));return p
    nov=lambda p,n:ck(p.evaluate('document.documentElement.scrollWidth<=innerWidth'),n+': sin desborde')
    # 1. la misma frase bien y mal dicha
    for wav,w in(('bien',375),('mal',1280)):
        t=TXT[wav];p=new(wav,w,key=False);p.goto(U+'#pronunciar');p.fill('#fx',t['texto']);p.click('#fr');p.wait_for_selector('.pr',timeout=60000);tx=p.inner_text('.pr')
        bad=p.evaluate("[...document.querySelectorAll('.pw.bad')].map(x=>x.textContent)");ck(bad==t['claro'],f'{wav}: palabras marcadas {bad}, se esperaba {t["claro"]}');print('     ',tx.replace('\n',' ')[:260])
        ck(p.evaluate("document.querySelector('.cmp audio').src.startsWith('blob:')"),f'{wav}: se puede escuchar la grabación');nov(p,wav);p.screenshot(path=f'{OUT}/pronunciar-{wav}.png',full_page=True);ck(not p.errs,f'{wav}: sin errores {p.errs[:3]}');p.context.browser.close()
    # 2. conversación con IA, manos libres, en computadora
    t=TXT['mal'];p=new('mal');p.ans={'heard':t['texto'],'fix':'','why':'','practice':t['texto'],'reply':'That sounds lovely. What did you do there?'};p.goto(U+'#hablar');p.wait_for_selector('#mb');ck('How has your day' in p.inner_text('#ch'),'el asistente abre la conversación')
    p.evaluate("t=>window.__heard=t",t['oido']);p.click('#mb');p.wait_for_function("document.querySelectorAll('#ch .ai').length===2",timeout=30000);p.wait_for_function("document.querySelector('.yo .pr')",timeout=60000)
    ck('What did you do there' in p.inner_text('#ch .ai:last-child') ,'responde la IA');ck(p.evaluate("window.__said.some(x=>x.includes('What did you do there'))"),'la respuesta se dice en voz alta');bad=p.evaluate("[...document.querySelectorAll('.yo .pw.bad')].map(x=>x.textContent)");ck(bad==t['claro'],f'corrige la pronunciación de lo que dijo: {bad}')
    p.wait_for_timeout(400);ck(p.evaluate('window.__sr')>=2,'manos libres vuelve a escuchar');p.screenshot(path=f'{OUT}/hablar-1280.png',full_page=True)
    p.ans={'heard':'She have two cat.','fix':'She has two cats.','why':'Con she se usa has, y el plural lleva s.','practice':'She has two cats.','reply':'Cats are great. What are their names?'};p.evaluate("window.__heard=''");p.fill('#tx','she have two cat');p.press('#tx','Enter');p.wait_for_selector('.co b:has-text("She has two cats.")',timeout=20000)
    m=p.reqs[-1]['messages'];ck(m[0]['role']=='user' and m[-1]['role']=='user' and all(a['role']!=b['role'] for a,b in zip(m,m[1:])),'los turnos enviados se alternan');ck('rule' in m[-1]['content'],'la IA recibe los sonidos que fallaron');p.click('#fin');ck('She has two cats' in p.inner_text('#main') and p.query_selector('a[href^="#son-"]') is not None,'resumen con gramática y sonidos');ck(not p.errs,f'sin errores {p.errs[:3]}');p.context.browser.close()
    # 3. celular: primero conversa, luego repite la frase para corregirla
    t=TXT['mal'];p=new('mal',375,740,has_touch=True,is_mobile=True,user_agent='Mozilla/5.0 (Linux; Android 15; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36');p.ans={'heard':t['texto'],'fix':'','why':'','practice':t['texto'],'reply':'Nice. Why?'}
    p.goto(U+'#hablar');p.wait_for_selector('#mb');p.evaluate("t=>window.__heard=t",t['oido']);p.click('#ml');p.click('#mb');p.wait_for_function("document.querySelector('#vi').textContent");p.click('#mb');p.wait_for_selector('[data-go]',timeout=20000);p.wait_for_timeout(300);p.click('[data-go]');p.click('[data-rc]');p.wait_for_selector('.yo .pr',timeout=60000);ck(p.query_selector('.yo .pw.bad') is not None,'celular: corrige al repetir la frase');nov(p,'celular');p.screenshot(path=f'{OUT}/hablar-375.png',full_page=True);ck(not p.errs,f'celular: sin errores {p.errs[:3]}');p.context.browser.close()
    # 4. sin clave: conversación guiada; y silencio
    p=new('silencio',375,740,key=False);p.goto(U+'#hablar');p.click('[data-i="0"]');p.click('.opt >> nth=0');p.click('[data-rc]');p.wait_for_timeout(1500);p.click('[data-rc]');p.wait_for_selector('.fb.bad',timeout=60000);ck('No se oyó' in p.inner_text('.fb.bad'),'avisa cuando no se oye nada');p.click('#sg')
    for _ in range(4):p.click('.opt >> nth=0');p.click('#sg')
    ck('Conversación terminada' in p.inner_text('#z'),'la conversación guiada llega al final');nov(p,'guiada')
    for r in('hablar','pronunciar','son-th','son-ed','repite','u-a1-1'):
        p.evaluate(f"location.hash='{r}'");p.wait_for_timeout(150);nov(p,r)
    p.evaluate("location.hash='son-th'");p.wait_for_timeout(100);p.screenshot(path=f'{OUT}/sonido-375.png');ck(not p.errs,f'guiada: sin errores {p.errs[:3]}');p.context.browser.close()
print('FALLAS:',fails);sys.exit(bool(fails))
