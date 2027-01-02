"""Baut aus der Quellseite die Seite der App: python3 umbau.py <quelle.html> -> ../www/index.html"""
import re
import sys,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
s=open(sys.argv[1],encoding='utf8').read().replace('Rack '+'Designer','LuD Rack')
# eigene Gerätemodelle, die inzwischen auch in der Ausgangsseite stecken: hier heraus, sie kommen aus neu.js und fronten.js
sys.dont_write_bytecode=True;sys.path.insert(0,'.');import original;s,_g=original.ohne(s)
if _g:print('HINWEIS: Modell-Block in der Ausgangsseite wurde dort geändert – Unterschiede in neu.js/fronten.js nachziehen')
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
def cut(a,b,inc=True):
    i=s.index(a); j=s.index(b,i)+(len(b) if inc else 0); return s[i:j]
rep('</style></head>',open('neu.css',encoding='utf8').read()+'</style></head>')
body=cut('<div id="app">','<script src=',False)
g=lambda a,b,inc=False:(lambda i:body[i:body.index(b,i)+(len(b) if inc else 0)])(body.index(a))
prjb='<div id="prjb"><input id="prjn" placeholder="Unbenanntes Projekt" aria-label="Projektname" title="Projektname – zum Umbenennen einfach ändern"><button id="prjo" title="Neues Projekt anlegen, JSON importieren oder weiterarbeiten">Projekt…</button></div>'
tpl=g('<label>Rittal-Vorlage','<label>Name<input id="rn">')
planes=g('<label title="Abstand der vorderen','<label class="btn">Schrank-SVG')
imp=g('<label class="btn">Schrank-SVG','</details>')
own=g('<details><summary>Eigenes Gerät','</details>',True).replace('<details>','<details id="own">',1)
search=g('<div style="position:relative;margin-bottom:6px"><input id="lq"','<div id="ll"></div>',True)
nf=g('<label style="font-size:12px;margin-top:4px">Schmale','<div id="msg">')
low=re.search(r'<label[^>]*><input id="lowm".*?</label>',body).group(0).replace('Sparmodus','Sparmodus (weniger Speicher, lädt neu)')
low='<details class="adv"><summary>Leistung</summary>'+low+'</details>'
cabpd=g('<div id="cab" hidden>','</div></div></div></div>\n') if '</div></div></div></div>\n' in body else body[body.index('<div id="cab" hidden>'):]
cabpd=body[body.index('<div id="cab" hidden>'):].rstrip()
assert cabpd.endswith('</div></div>'); cabpd=cabpd[:-len('</div></div>')]   # #view und #app zu
y=re.search(r'<button id="cbdyed".*?</button>',cabpd).group(0); a=re.search(r'<button id="cbdall".*?</button>',cabpd).group(0)
cabpd=cabpd.replace(y+a,'<details class="menu"><summary>Kabel löschen</summary><div>'+y+a+'</div></details>')
new=f'''<div id="app">
<header id="top"><h1>LuD Rack</h1>{prjb}
<div class="seg" id="mode" role="group" aria-label="Arbeitsbereich"><button data-m="plan" aria-pressed="true">Planen</button><button data-m="cab">Verkabeln</button><button data-m="pd">Anschlüsse</button></div>
<div id="hist"><button id="un" title="Rückgängig (⌘Z)" aria-label="Rückgängig">↶</button><button id="re" title="Wiederholen (⇧⌘Z)" aria-label="Wiederholen">↷</button></div>
<details class="menu" id="exp"><summary>Export</summary><div><button id="xf">PDF mit Ansichten und Stückliste</button><button id="xp">3D-Ansicht als PNG</button><button id="xc">Stückliste als CSV</button><hr><button id="xj">Projekt sichern (JSON)</button><button id="ij">Projekt laden (JSON)</button></div></details><input id="ijf" type="file" accept=".json" hidden></header>
<div id="strip"><div id="chips"></div><div id="msg" role="status">Gerät aus der Bibliothek ins Rack ziehen, oder anklicken und dann auf eine freie HE klicken.</div></div>
<aside id="lib"><div class="seg" id="ltab"><button data-t="G" aria-pressed="true">Geräte</button><button data-t="S" aria-pressed="false">Schrank</button></div>
<div id="tG">{search}{own}</div>
<div id="tS" hidden><div id="rk"></div><div class="rowb"><button id="rka">+ Neuer Schrank</button><button id="rkd">Duplizieren</button><button id="rkv">Alle zeigen</button></div>
<div id="actr"></div><label>Name<input id="rn"></label>{tpl}<div class="two"><label>Höhe (HE)<input id="ru" type="number" min="1" max="60"></label><label>Breite (mm)<select id="rw"><option>600</option><option>800</option></select></label></div><label>Tiefe (mm)<input id="rd" type="number" min="200" max="1500" step="50"></label>
<details class="adv"><summary>19″-Ebenen</summary>{planes}</details>
<details class="adv"><summary>Schrank aus SVG oder STEP</summary>{imp}</details>
<details class="adv"><summary>Verhalten beim Einsetzen</summary>{nf}</details>{low}</div></aside>
<main id="mid"><div id="midb"><div class="seg" id="sdg" role="group" aria-label="Montageseite"><button data-s="f">Vorne</button><button data-s="r">Hinten</button></div><select id="sd" hidden><option value="f">Frontseite</option><option value="r">Rückseite</option></select>
<div id="zoom"><input id="zr" type="range" min="20" max="60" aria-label="Größe der Rack-Ansicht"><button id="zf" title="Rack an die Fensterhöhe anpassen">Einpassen</button></div></div>
<div id="elw"><div id="el"></div></div><div id="sum"></div></main>
<section id="right"><div id="view"><div id="bar"><div class="seg"><button data-v="f">Vorne</button><button data-v="b">Hinten</button><button data-v="s">Seite</button><button data-v="t">Oben</button><button data-v="i">3D</button></div><button id="pm" class="ic" aria-label="Kamera verschieben" aria-pressed="false" title="Linke Maustaste verschiebt die Kamera statt sie zu drehen">✥</button><button id="rv" class="ic" aria-label="Ansicht zurücksetzen" title="Kamera auf die gewählte Ansicht zurücksetzen">⟲</button><label><input id="sw" type="checkbox" checked style="width:auto"> Wände</label><label title="Kabel aus der Verkabelung im 3D-Modell zeigen"><input id="c3d" type="checkbox" style="width:auto"> Kabel</label><button id="big" aria-pressed="false">3D groß</button><button id="cbb" aria-pressed="false" hidden></button><button id="pdb" aria-pressed="false" hidden></button></div>{cabpd}</div>
<div id="insp"><button id="bk">Fertig</button><div id="ctl"></div><div id="hint"><b>Kein Gerät ausgewählt.</b> Klicke im Rack ein Gerät an, um es zu bearbeiten.<dl><dt><kbd>/</kbd></dt><dd>Gerät suchen</dd><dt><kbd>↑</kbd> <kbd>↓</kbd></dt><dd>Auswahl um 1 HE verschieben</dd><dt><kbd>⌘</kbd> <kbd>D</kbd></dt><dd>Auswahl duplizieren</dd><dt><kbd>⌫</kbd></dt><dd>Auswahl entfernen</dd><dt><kbd>⌘</kbd> <kbd>Z</kbd></dt><dd>Rückgängig</dd></dl></div></div></section></div>
'''
s=s.replace(body,new)
ids=lambda h:sorted(re.findall(r'\sid="([^"$]+)"',h))
print('fehlende IDs:',set(ids(body))-set(ids(new)),'doppelt:',{i for i in ids(new) if ids(new).count(i)>1})
# Rack-Ansicht: variable Zeilenhöhe
rep("function drawEl(){const N=rack.u,h=22;","var ELH=22,ctlOpen=false;function drawEl(){const N=rack.u,h=ELH;")
rep("ci?cvClipBar(ci,cf)+'<button data-a=\"1\">▲ höher</button> <button data-a=\"-1\">▼ tiefer</button> '+","ci?cvClipBar(ci,cf)+`<h2>${esc(ci.lbl||cf.name)}</h2><div class=\"sub\">${ci.lbl?esc(cf.name)+' · ':''}HE ${ci.b}${cf.u>1?'–'+(ci.b+cf.u-1):''} · ${cf.d} mm tief · ${cf.k?(+cf.k.toFixed(2)).toLocaleString('de-DE')+' kg · ':''}${cf.p||0} W</div><div class=\"acts\">`+'<button data-a=\"1\">▲ höher</button> <button data-a=\"-1\">▼ tiefer</button> '+")
rep("""' <button data-a="0">Entfernen</button>'+`<label style="margin-top:6px">ID""","""' <button data-dupl="1">Duplizieren</button><button data-a="0" class="del">Entfernen</button></div>'+`<label style="margin-top:6px">ID""")
rep("""<label style="margin-top:6px">Breite (gilt für alle „${esc(cf.name)}“)""","""<details class="typ"${ctlOpen?' open':''}><summary>Gerätetyp: Breite, Bilder, 3D-Modell</summary><label style="margin-top:6px">Breite (gilt für alle „${esc(cf.name)}“)""")
rep("(!isTray(cf)&&!cf.fr?dmPanel(cf):'')+(cf.fr?frPanel","(!isTray(cf)&&!cf.fr?dmPanel(cf):'')+'</details>'+(cf.fr?frPanel")
# Kürzere Texte, damit nichts abgeschnitten wird (fehlt eine Stelle in der Quelle, bleibt der alte Text)
s=s.replace('In anderen Schrank verschieben …','Schrank wechseln …')
s=s.replace('🔍 Gerät suchen (Name, ID, HE …)','🔍 Suchen …')
# 3D: näher heran, damit die Kabelnummern lesbar werden
s=s.replace('clampR=v=>Math.min(12,Math.max(.5,v))','clampR=v=>Math.min(12,Math.max(.12,v))')
s=re.sub(r'(<input id="lq"[^>]*placeholder=")[^"]*','\\1Gerät oder Modell suchen …',s,count=1)
# Bibliothek: Name als eigene Zeile
rep("""</i>${esc(x.name)}${x.desc?' <small""","""</i><span class="nm">${esc(x.name)}${x.desc?' <small""")
rep("""padding:0 3px">3D</span>':''}<b>${x.cv?""","""padding:0 3px">3D</span>':''}</span><b>${x.cv?""")
rep("Das lässt sich nicht rückgängig machen, im Zweifel vorher „Export JSON“ sichern. ","Mit ⌘Z lässt sich das in dieser Sitzung rückgängig machen. ")
rep("aktiver Schrank, in der Liste „Schränke“ wechseln","Schrank oben in der Leiste wechseln")
rep("Eine mit „Export JSON“ gespeicherte Datei","Eine mit „Export → Projekt sichern“ gespeicherte Datei")
rep("(änderbar unter „Schmale Geräte“)","(änderbar unter „Schrank“)")
rep("antippen und unten die Steckplätze","antippen und rechts die Steckplätze");rep("antippen und unten unter „PCIe","antippen und rechts unter „PCIe");rep("wählen oder unten aus der Liste","wählen oder rechts aus der Liste")
rep(""":''}">${it.uid?`<b style="font-family:ui-monospace,monospace;background:rgba(0,0,0,.55)""",""":''}"><span class="lb">${it.uid?`<b style="font-family:ui-monospace,monospace;background:rgba(0,0,0,.55)""")
rep("""' · '+it.cvs.length+' Conv.':''}</div>`""","""' · '+it.cvs.length+' Conv.':''}</span></div>`""")
rep("3D-Ansicht zum Drehen. Ähnlich","3D-Ansicht zum Drehen. Geräte per Drag and Drop einsetzen, Verkabelung planen, Rückgängig. Ähnlich")
rep("<title>LuD Rack</title>","<title>LuD Rack Entwurf</title>")
rep("function rs(){const w=view.clientWidth,h=view.clientHeight;R.setSize(w,h,false);","var uiPause=false,uiWake=0,uiSig='',uiLast=0;function rs(){if(uiPause)return;const w=view.clientWidth,h=view.clientHeight;if(!w||!h)return;const pr=R.getPixelRatio();if(cv.width==Math.floor(w*pr)&&cv.height==Math.floor(h*pr)&&Math.abs(cam.aspect-w/h)<1e-6)return;uiWake=performance.now()+400;R.setSize(w,h,false);")
rep("cam.lookAt(tg);R.render(sc,cam);requestAnimationFrame(loop)}","cam.lookAt(tg);R.render(sc,cam)}")
rep("function loop(){cam.position","/* 3D nur zeichnen, wenn sich etwas ändert (sonst 2 Bilder/s), und gar nicht, solange sie verdeckt ist */\nfunction loop(){requestAnimationFrame(loop);if(uiPause)return;const t=performance.now(),s=[th,ph,rr,tg.x,tg.y,tg.z].join();if(s==uiSig&&t>uiWake&&t-uiLast<500)return;uiSig=s;uiLast=t;cam.position")
rep("R=new THREE.WebGLRenderer({antialias:!LOW,alpha:true,preserveDrawingBuffer:true}),cv=R.domElement;","""R=(()=>{try{return new THREE.WebGLRenderer({antialias:!LOW,alpha:true})}catch(e){/* Browser liefert keine 3D-Grafik: Rest der Seite bleibt bedienbar */const c=document.createElement('canvas');let p=1;return{no3d:true,domElement:c,setPixelRatio(v){p=v},getPixelRatio:()=>p,getSize:v=>v.set(c.width/p,c.height/p),setSize(w,h){c.width=Math.floor(w*p);c.height=Math.floor(h*p)},render(){}}}})(),cv=R.domElement;
/* Alle Ansichten teilen sich die eine 3D-Grafik R */
const no3d=()=>!!R.no3d||R.getContext().isContextLost();
""")
rep("if(!R||R.getContext().isContextLost())return null;","if(no3d())return null;")
rep("pvR=new THREE.WebGLRenderer({antialias:!LOW,alpha:true});","pvR={domElement:document.createElement('i'),setPixelRatio(){},setSize:(w,h)=>{if(pdOn){R.setPixelRatio(uiDpr());R.setSize(w,h,false);pvSig=''}}};")
rep("pvR.domElement.style.cssText='display:block;width:100%;height:100%';","")
rep("if(!pdOn||!pvR)return;pvC.position","if(!pdOn||!pvR)return;pvRaf=requestAnimationFrame(pvLoop);{const n=$('#pd3 .no3d'),x=no3d();if(x&&!n)$('#pd3').insertAdjacentHTML('beforeend','<div class=no3d>Der Browser stellt gerade keine 3D-Grafik bereit. Anschlüsse kannst du trotzdem bearbeiten.</div>');else if(!x&&n)n.remove();if(x)return}{const t=performance.now(),q=[pvTh,pvPh,pvRr,pvTg.x,pvTg.y,pvTg.z,pvG.children.length].join();if(q==pvSig&&t-pvLast<500)return;pvSig=q;pvLast=t}pvC.position")
rep("pvR.render(pvS,pvC);pvRaf=requestAnimationFrame(pvLoop)}","R.render(pvS,pvC)}")
rep("var pvSz=null,pdOn=false","var pvSig='',pvLast=0,pvSz=null,pdOn=false")
# Texturen: Flaeche begrenzen
rep("function tex(key,w,h,draw,svg,crop){if(tc[key])return tc[key];if(LOW){const k=Math.min(1,1024/Math.max(w,h,1));w=Math.max(4,Math.round(w*k));h=Math.max(4,Math.round(h*k))}const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');","/* Bildflächen begrenzen: große Fronten kosten sonst je bis zu 17 MB, doppelt (Seite und Grafik) */\nfunction uiSmall(){return LOW||matchMedia('(pointer:coarse)').matches||innerWidth<900}function uiPx(){return uiSmall()?160000:350000}function uiDpr(){return Math.min(devicePixelRatio,LOW?1.25:uiSmall()?1.5:2)}\nfunction tex(key,w,h,draw,svg,crop){if(tc[key])return tc[key];const c=document.createElement('canvas'),sk=Math.min(1,Math.sqrt(uiPx()/(w*h)));c.width=Math.max(1,Math.round(w*sk));c.height=Math.max(1,Math.round(h*sk));const x=c.getContext('2d');x.scale(c.width/w,c.height/h);")
rep("if(LOW)setTimeout(()=>{delete PACKS[u]},8000)","setTimeout(()=>{delete PACKS[u]},4000)")
rep("$('#xp').onclick=()=>cv.toBlob","$('#xp').onclick=()=>{R.render(sc,cam);cv.toBlob")
rep("fsave(fn()+'.png',b));","fsave(fn()+'.png',b))};")
s=s.replace("Math.min(devicePixelRatio,2)","uiDpr()").replace("Math.min(devicePixelRatio,LOW?1.25:2)","uiDpr()")
rep("Math.min(2048,Math.max(256,Math.round(F.W*6)))","Math.min(1400,Math.max(256,Math.round(F.W*3)))")
rep("pvRr=Math.max(s.y/2/Math.tan(vf)","pvRr=Math.max((s.y+w*.45)/2/Math.tan(vf)")
# 3D-Modelle: Bilder verkleinern, nacheinander laden, gesammelt neu aufbauen
rep("if(!n)throw new Error('Die Datei enthält keine sichtbare Geometrie.');return{obj:root","if(!n)throw new Error('Die Datei enthält keine sichtbare Geometrie.');uiShrink(root);return{obj:root")
rep("async function dmParse(files0){","""/* Modellbilder verkleinern: 2048 × 2048 kosten sonst je 17 MB in der Seite und noch einmal in der Grafik */
function uiShrink(root){const many=typeof BDL=='object'&&Object.keys(BDL).length>24,big=uiSmall()?512:many?768:1024,sub=uiSmall()?128:256,seen=new Set();
root.traverse(o=>[].concat(o.material||[]).forEach(m=>{for(const k in m){const t=m&&m[k];if(!t||!t.isTexture||!t.image||seen.has(t))continue;seen.add(t);const i=t.image,w=i.width||0,h=i.height||0,mx=k=='map'?big:sub;if(!w||!h||Math.max(w,h)<=mx)continue;const s=mx/Math.max(w,h),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*s));c.height=Math.max(1,Math.round(h*s));const x=c.getContext('2d');if(!x)continue;x.imageSmoothingQuality='high';try{x.drawImage(i,0,0,c.width,c.height)}catch(e){continue}t.image=c;t.needsUpdate=true;if(i.close)i.close()}}))}
var uiQ=Promise.resolve(),uiRt=0,uiPend=0;function uiRebuild(){if(!uiRt)uiRt=setTimeout(()=>{uiRt=0;build();dmPvRe()},uiPend>1?2500:250)}
async function dmParse(files0){""")
rep("BDL[fid]=(async()=>{try{const r=await fetch(new URL(path,location.href).href)","uiPend++;BDL[fid]=uiQ=uiQ.then(async()=>{try{const r=await fetch(new URL(path,location.href).href)")
rep("if(fid=='__ybmod')ybBase=null;build();dmPvRe()}catch(e){console.warn('3D-Modell',nm,e)}})()}","if(fid=='__ybmod')ybBase=null;uiRebuild()}catch(e){console.warn('3D-Modell',nm,e)}uiPend--})}")
rep("if(!nm||DMI[fid]||DMC[fid]||BDL[fid])return;const path=BDM[nm];","if(!nm||DMI[fid]||DMC[fid]||BDL[fid])return;if(Object.keys(BDL).length>=uiMax()&&!uiEvict()){uiSkip.add(fid);return}uiSkip.delete(fid);const path=BDM[nm];")
rep("function dmNeed(fid){","""/* Höchstzahl gleichzeitig geladener Detailmodelle; darüber hinaus bleibt das Frontfoto */
const uiSkip=new Set();function uiMax(){return uiSmall()?8:24}
function uiUsed(){const u=new Set();racks.forEach((r,i)=>(i==ai?items:r.items).forEach(it=>{u.add(it.def);(it.cvs||[]).forEach(c=>u.add(c.d));if((it.mods||[]).length)u.add('__ybmod')}));return u}
function uiEvict(){const u=uiUsed();for(const f in DMC){if(!DMC[f].bundled||u.has(f)||(pdOn&&f==peId))continue;DMC[f].obj.traverse(o=>{if(o.geometry)o.geometry.dispose();[].concat(o.material||[]).forEach(m=>{for(const k in m)if(m[k]&&m[k].isTexture)m[k].dispose()})});delete DMC[f];delete BDL[f];return true}return false}
function dmNeed(fid){""")
rep("function dmNeedPlan(){try{racks.forEach((r,ri)=>(ri==ai?items:r.items)","function dmNeedPlan(){try{uiSkip.clear();[ai,...racks.keys()].forEach((ri,k)=>(k&&ri==ai?[]:ri==ai?items:racks[ri].items)")
# Hersteller der Stecker in Suche, CSV und PDF; SDI-Kabeldicke in 3D
for a,b in [("c.note||'',w||''].join(' ').toLowerCase()","c.note||'',w||'',herTxt(c),ptTag(c)].join(' ').toLowerCase()"),
 ("'Von durchgeschaltet','Nach durchgeschaltet']]","'Von durchgeschaltet','Nach durchgeschaltet','Von Stecker','Von Hersteller','Nach Stecker','Nach Hersteller']]"),
 ("cabWarn(c),thruTxt(c.a),thruTxt(c.b)]));","cabWarn(c),thruTxt(c.a),thruTxt(c.b),plkName(herK(c,'a')),herV(c,'a'),plkName(herK(c,'b')),herV(c,'b')]));"),
 ("r0=ce?ce.d/2:c.t=='Strom'?3:2.2","r0=ce?ce.d/2:c.t=='Strom'?3:ptDia(c)/2||2.2"),
 ("pr=fr2?(k=='bnc'?13:k=='xlrm'||k=='lwl'?6:3):(k=='bnc'?33:27)","pr=dPr(k,fr2,it)"),
 ("{const k=dIns(it)[n],r={bnc:'bnc',xlrf:'xlr',xlrm:'xlr',xlrd:'xlr',hdmi:'hdmi',lwl:'lc',rj45:'rj45'}[k];if(r)return r}","{const r=dStk(dIns(it)[n],pn);if(r)return r}"),
 ("{const n=rackScrews(items);if(n)t+=","dBom(items).forEach(([a,n])=>{t+=JSON.stringify(a)+';'+n+';;;;;\\n'});{const n=rackScrews(items);if(n)t+="),
 ("{const ns=rackScrews(items);if(ns){","{const db=dBom(items);if(db.length){if(y+12>PH-M){doc.addPage();y=M+4;sh()}y+=1.5;doc.setFont('helvetica','bold');doc.setFontSize(8);doc.text('D-Flansch-Buchsen',C[0],y);doc.setFont('helvetica','normal');y+=4;db.forEach(([a,b])=>{if(y+4>PH-M){doc.addPage();y=M+4;sh();doc.setFontSize(8)}doc.text(pdfT(a),C[0],y);doc.text(String(b),C[1],y);y+=4})}}{const ns=rackScrews(items);if(ns){"),
 ("[-240,240].forEach(x=>[D/2-FO-15,-(D/2-RO-15)].forEach(z=>box(30,Hh,30,x,B+Hh/2,z,post)))","srSchiene(N,Hh,D,FO,RO,post)"),
 ("if(!f||f.ym||f.cv||f.pc||f.aqc)return a;return a+Math.ceil(scrN(f)/WD(f))","if(!f||f.ym||f.cv||f.pc||f.aqc||i.z)return a;return a+Math.ceil(scrN(f)/WD(f))"),
 ("[cabWarn(c),c.note].filter(Boolean)","[cabWarn(c),herTxt(c),c.note].filter(Boolean)")]:
    if s.count(a)==1:s=s.replace(a,b)
    else:print('HINWEIS: Stelle passt nicht mehr:',a[:50])
i=s.rindex('</script></body></html>'); s=s[:i]+open('neu.js',encoding='utf8').read()+open('fronten.js',encoding='utf8').read()+open('stecker.js',encoding='utf8').read()+open('dflansch.js',encoding='utf8').read()+open('schrauben.js',encoding='utf8').read()+open('druck.js',encoding='utf8').read()+s[i:]

# Teil 2: Anpassungen für die Desktop-App
for a,b in [('https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js','lib/three/three.min.js'),('https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/','lib/three/'),('https://cdn.jsdelivr.net/npm/fflate@0.7.4/umd/index.js','lib/fflate.js'),('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js','lib/jspdf.umd.min.js')]:
    assert a in s;s=s.replace(a,b)
assert 'https://cdn' not in s
s=s.replace('<title>LuD Rack Entwurf</title>','<title>LuD Rack</title>')
shim='''<script>/* Desktop-App: Dateien über den Sichern-Dialog speichern */
window.claude={use:async n=>n=='downloads'?{save:async({filename,data})=>{const u=URL.createObjectURL(data instanceof Blob?data:new Blob([data])),a=document.createElement('a');a.href=u;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}}:null}</script>'''
i=s.index('<script src="lib/three');s=s[:i]+shim+s[i:]
s=s.replace('</body></html>','''<script>if(!/Mac/.test(navigator.platform)){document.querySelectorAll('#hint kbd').forEach(k=>{if(k.textContent=='⌘')k.textContent='Strg';if(k.textContent=='⌫')k.textContent='Entf'});document.querySelectorAll('#hist button').forEach(b=>b.title=b.title.replace('⇧⌘Z','Strg+Umschalt+Z').replace('⌘Z','Strg+Z'))}</script></body></html>''')
s=re.sub(r'<meta name="claude:search"[^>]*>\n?','',s)
assert 'Rack '+'Designer' not in s
rep("if(k=='escape'&&CVCLIP){","if(k=='escape'&&CVCLIP){e.stopImmediatePropagation();")
s=re.sub(r'/\* Standardwerte aus [^\n]*Projekt[^\n]*\n','/* Standard-Bilder, Anschlusslisten und Buchsenpositionen.\n',s)
# Kabelweg in Rackwannen um die Geräte herum (uiWeg in neu.js); fehlt die Stelle, bleibt der einfache Weg
_w='pts:[[P.x,P.y,P.z],[P.x,P.y,zb],[P.x,yr,zb],[lx,yr,zb],[lx,yr,lz]]}}'
if s.count(_w)==1:s=s.replace(_w,'pts:uiWeg(w=="a"?e.c.a:e.c.b,P,e.i,e.c,'+_w[4:-2]+')}}')
else:print('HINWEIS: Kabelweg-Stelle geändert, uiWeg nicht aktiv')
_w='pts=[...a.pts,[a.lx,b.yr,a.lz],[b.lx,b.yr,b.lz],...b.pts.slice().reverse()].map('
if s.count(_w)==1:s=s.replace(_w,'pts=uiWegDir(e)||'+_w[4:])
else:print('HINWEIS: Kabelweg-Stelle geändert, uiWegDir nicht aktiv')
rep('type="search" list="cbdl" placeholder','type="search" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="cbsl" placeholder')
s=s.replace('</body></html>',open('hinweis.html',encoding='utf8').read()+'</body></html>')
open('../www/index.html','w',encoding='utf8').write(s)

