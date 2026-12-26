"""Prüft die gebaute Seite im Browser. Ausgang 0 nur, wenn alles läuft."""
import json,os,re,sys,threading,functools,http.server,subprocess as S,glob
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));T=os.environ.get('LUD_TMP','/tmp/lud-quelle')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=R+'/www'));threading.Thread(target=srv.serve_forever,daemon=True).start()
B=f'http://127.0.0.1:{srv.server_port}/';alt=S.run(['git','-C',R,'show','HEAD:www/index.html'],capture_output=True).stdout;F=[]
def soll(n,c,info=''):
    print('ok  ' if c else 'FEHL',n,info)
    if not c:F.append(n)
exe=next((x for x in ['/usr/bin/google-chrome',*glob.glob('/opt/pw-browsers/chromium-*/chrome-linux*/chrome')] if os.path.exists(x)),None)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=exe,args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']);c=b.new_context(viewport={'width':1440,'height':850})
    c.route('**/*',lambda r:r.continue_() if r.request.url.startswith((B,'blob:','data:')) else r.abort())
    c.route(B+'alt.html',lambda r:r.fulfill(body=alt,content_type='text/html; charset=utf-8'))
    L="Object.fromEntries(lib0.map(x=>[x.id,x.name]))";g=c.new_page();g.goto(B+'alt.html');g.wait_for_timeout(2000);A=g.evaluate(L);g.close()
    g=c.new_page();E=[];g.on('pageerror',lambda e:E.append(str(e)[:200]));g.on('console',lambda m:'3D-Modell' in m.text and E.append(m.text[:200]));g.goto(B+'index.html');g.wait_for_timeout(2000);N=g.evaluate(L)
    v=[(k,A[k],N.get(k)) for k in A if N.get(k)!=A[k]];soll('Geräte-Nummern unverändert',not v,(len(A),len(N),v[:5]));neu=[N[k] for k in N if k not in A]
    g.evaluate("prjClose();prjSet('Prüfung')")
    ids=g.evaluate("""()=>{rack.u=20;const F=n=>lib0.find(x=>x.name==n).id;items=[['UniFi UDM-SE',20],['UniFi Pro 48',19],['Netgear M4350-24X4V (XSM4328CV)',17],['Shure ULXD4Q',16]].filter(a=>lib0.find(x=>x.name==a[0])).map(a=>({id:nid++,def:F(a[0]),b:a[1],s:'f',x:0}));syncR();drawLib();upd();return items.length}""");g.wait_for_timeout(4000)
    soll('Geräte im Rack',ids>=2 and g.locator('#el .dev').count()==ids,ids)
    g.locator('#el .dev').first.click();g.keyboard.press('Control+d');n=g.evaluate('items.length');g.keyboard.press('Control+z');soll('Duplizieren, Rückgängig',n==ids+1 and g.evaluate('items.length')==ids)
    g.click('#mode [data-m=cab]');g.wait_for_timeout(1000);q=g.locator('#cbe .pt');k=q.count();soll('Verkabeln: Anschlüsse',k>40,k)
    q.nth(3).click();g.locator('#cbe .pt').nth(30).click();g.wait_for_timeout(300);soll('Kabel ziehen',g.evaluate('cables.length')==1);g.screenshot(path=T+'/verkabeln.png')
    g.click('#mode [data-m=pd]');g.wait_for_timeout(2500);soll('Anschlüsse-Editor',g.locator('#pd3 canvas').count()>0 or g.locator('#pd3 .no3d').count()>0);g.screenshot(path=T+'/anschluesse.png');g.click('#mode [data-m=plan]');g.wait_for_timeout(2500);g.screenshot(path=T+'/planen.png')
    g.reload();g.wait_for_timeout(2000);soll('Projekt nach Neustart da',g.evaluate('[PRJ.name,items.length,cables.length]')==['Prüfung',ids,1])
    fo=g.evaluate("async()=>{let ok=0,no=[];for(const p of Object.keys(PKP)){(await fileSrc(p))?ok++:no.push(p)}return[ok,no]}");soll('Fotos laden',fo[0]>0 and not fo[1],(fo[0],fo[1][:5]))
    mo=g.evaluate("async()=>[...new Set(Object.values(BDM))]");x=[m for m in mo if not os.path.exists(R+'/www/'+m)];soll('3D-Modelle vorhanden',len(mo)>50 and not x,(len(mo),x[:5]))
    gm=[m[4:] for m in S.run(['git','-C',R,'status','--porcelain','--no-renames','-uall','www/models/3d'],capture_output=True,text=True).stdout.splitlines()]
    d=g.evaluate("""async W=>{prjClose();const o=BDN(),no=[];let ok=0;for(const k of Object.keys(o)){if(!W.includes('ww/'+BDM[o[k]])&&!W.includes('www/'+BDM[o[k]]))continue;uiSkip.clear();dmNeed(k);if(BDL[k])await BDL[k];DMC[k]?ok++:no.push(o[k])}return[ok,no]}""",[m.lstrip() if m.lstrip().startswith('w') else m for m in gm][:20]);soll('Geänderte 3D-Modelle laden',not d[1],d)
    soll('Keine Seitenfehler',not E,E[:4]);b.close()
json.dump({'neu':neu},open(T+'/ergebnis.json','w'),ensure_ascii=False);print('neue Geräte:',neu);sys.exit(1 if F else 0)
