"""Bibliotheks-Updates, siehe ANLEITUNG.md
plan LISTE            vergleicht die Dateiliste der Quelle (Zeilen: pfad sha256-anfang) mit dem letzten Stand
setzen PFAD DATEI     übernimmt eine geladene Quelldatei
bauen STAND           baut www/index.html, prüft alles, zählt die Version hoch, schreibt version.json
hochladen             lädt zuerst www/, dann version.json auf main"""
import sys,os,json,hashlib,shutil,subprocess as S,re
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H);W=R+'/www';T=os.environ.get('LUD_TMP','/tmp/lud-quelle')
os.makedirs(T,exist_ok=True)
Q=json.load(open(H+'/quelle.json'));sha=lambda p:hashlib.sha256(open(p,'rb').read()).hexdigest()
ok=lambda p:re.fullmatch(r'[A-Za-z0-9][\w./-]*',p) and '..' not in p and (p=='index.html' or p.startswith('models/') or p.startswith('occt-import-js.'))
def git(*a,check=True):
    r=S.run(['git','-C',R,*a],capture_output=True,text=True)
    if check and r.returncode:sys.exit('git '+a[0]+': '+r.stderr[-600:])
    return r
# Dateien, die beim Übernehmen bereinigt werden (Projektvermerk raus, Tippfehler). quelle.json merkt sich die Prüfsumme des Originals
BEREINIGT={'models/packs/jd-defaults.json'}
def bereinigen(z):
    d=json.load(open(z,encoding='utf8'));d.pop('src',None);v=lambda t:re.sub(r'(^|[;\n])(\s*)Voren\b',r'\1\2Vorne',t)
    d['ports']={k:v(x) if isinstance(x,str) else x for k,x in d.get('ports',{}).items()}
    d['pos']={k:{v(n):q for n,q in x.items()} if isinstance(x,dict) else x for k,x in d.get('pos',{}).items()}
    json.dump(d,open(z,'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
def plan(f):
    L={}
    for z in open(f):
        if z.strip():
            p,h=z.split();assert ok(p) and re.fullmatch('[0-9a-f]{8,64}',h),'unerwartete Zeile: '+z;L[p]=h
    assert 'index.html' in L and len(L)>=0.8*len(Q['files']),'Liste unvollständig: %d Dateien, bisher %d'%(len(L),len(Q['files']))
    neu=[p for p in L if not Q['files'].get(p,'').startswith(L[p])];weg=[p for p in Q['files'] if p not in L]
    json.dump({'liste':L,'neu':neu,'weg':weg},open(T+'/plan.json','w'))
    print('zu laden:',*neu or ['nichts'],sep='\n  ');print('entfallen:',*weg or ['nichts'],sep='\n  ')
def setzen(p,f):
    P=json.load(open(T+'/plan.json'));assert p in P['liste'],'nicht im Plan: '+p;h=P['liste'][p]
    assert sha(f).startswith(h),'Datei passt nicht zur Liste: '+p
    z=T+'/index.html' if p=='index.html' else W+'/'+p;os.makedirs(os.path.dirname(z),exist_ok=True);shutil.copy(f,z)
    if p in BEREINIGT:P.setdefault('roh',{})[p]=sha(f);json.dump(P,open(T+'/plan.json','w'));bereinigen(z)
    print('übernommen',p)
def bauen(stand):
    P=json.load(open(T+'/plan.json'));L=P['liste'];new={}
    for p in P['weg']:
        if os.path.exists(W+'/'+p):os.remove(W+'/'+p)
    for p,h in L.items():
        z=T+'/index.html' if p=='index.html' else W+'/'+p;q=P.get('roh',{}).get(p,Q['files'].get(p,'')) if p in BEREINIGT else os.path.exists(z) and sha(z);assert os.path.exists(z) and q and q.startswith(h),'fehlt oder veraltet: '+p;new[p]=q
    S.run([sys.executable,H+'/umbau.py',T+'/index.html'],check=True)
    r=S.run([sys.executable,H+'/pruefen.py']);
    if r.returncode:sys.exit('PRÜFUNG FEHLGESCHLAGEN, nicht hochladen')
    E=json.load(open(T+'/ergebnis.json'));V=json.loads(git('show','HEAD:version.json').stdout)
    F={}
    for d,_,n in os.walk(W):
        for x in n:q=os.path.join(d,x);F[os.path.relpath(q,W)]={'sha256':sha(q),'size':os.path.getsize(q)}
    F=dict(sorted(F.items()))
    if F==V['files']:json.dump({'version':stand,'files':new},open(H+'/quelle.json','w'),indent=1);print('Keine Änderung an der App');return
    a,b,c=map(int,V['version'].split('.'));N=[]
    if E['neu']:N.append(('%d neue Geräte: '%len(E['neu']) if len(E['neu'])>1 else 'Neues Gerät: ')+', '.join(E['neu'][:6])+(' …' if len(E['neu'])>6 else ''))
    m=[p for p in P['neu'] if p.startswith('models/') and p in Q['files']]
    if m or not N:N.append('Aktualisierte Bilder und 3D-Modelle' if m else 'Verbesserungen an Bibliothek und Ansicht')
    json.dump({**V,'version':f'{a}.{b}.{c+1}','notes':N,'ref':'','files':F},open(R+'/version.json','w'),ensure_ascii=False,indent=1)
    json.dump({'version':stand,'files':new},open(H+'/quelle.json','w'),indent=1);print('Fertig: Version',f'{a}.{b}.{c+1}',N)
def hochladen():
    V=json.load(open(R+'/version.json'));A=json.loads(git('show','HEAD:version.json').stdout)
    if V['version']==A['version']:sys.exit('Nichts Neues gebaut')
    git('fetch','-q','origin','main')
    if git('rev-parse','HEAD').stdout!=git('rev-parse','FETCH_HEAD').stdout:sys.exit('main hat sich geändert: erst neu holen und neu bauen')
    if not git('config','user.name',check=False).stdout.strip():git('config','user.name','Schlauberger51');git('config','user.email','65820950+Schlauberger51@users.noreply.github.com')
    git('add','-A','--','www');fs=[x for x in git('diff','--cached','--name-only','-z').stdout.split('\0') if x];git('reset','-q')
    gr=[[]];n=0
    for f in fs:
        z=os.path.getsize(R+'/'+f) if os.path.exists(R+'/'+f) else 0
        if gr[-1] and n+z>18e6:gr.append([]);n=0
        gr[-1].append(f);n+=z
    for g in gr:git('add','-A','--',*g);git('commit','-qm','Dateien für Version '+V['version']);git('push','origin','HEAD:main')
    V['ref']=git('rev-parse','HEAD').stdout.strip();json.dump(V,open(R+'/version.json','w'),ensure_ascii=False,indent=1)
    git('add','version.json','werkzeug');git('commit','-qm','Version '+V['version']);git('push','origin','HEAD:main')
    import urllib.request as U,urllib.parse as X
    for p in [f[4:] for f in fs if os.path.exists(R+'/'+f)]:
        b=U.urlopen(f"https://raw.githubusercontent.com/Schlauberger51/LuD-Rack/{V['ref']}/www/"+X.quote(p),timeout=120).read();assert hashlib.sha256(b).hexdigest()==V['files'][p]['sha256'],'falsch auf GitHub: '+p
    print('Veröffentlicht: Version',V['version'],'|',len(fs),'Dateien geprüft')
{'plan':plan,'setzen':setzen,'bauen':bauen,'hochladen':hochladen}[sys.argv[1]](*sys.argv[2:])
