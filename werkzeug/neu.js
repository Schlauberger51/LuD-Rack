
/* ===== Oberfläche: Modi, Reiter, Zoom, Ziehen, Rückgängig, Tastatur ===== */
/* Modi: #cbb und #pdb bleiben die eigentlichen Schalter, die Kopfleiste spiegelt sie */
const uiMode=()=>cabOn?'cab':pdOn?'pd':'plan';
function uiSync(){const m=uiMode();document.querySelectorAll('#mode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==m));uiPause=m!='plan';document.body.classList.toggle('ovl',uiPause);if(!uiPause){R.setPixelRatio(uiDpr());rs();if(uiDirty){uiDirty=false;build()}uiWake=performance.now()+400}}
/* Solange Verkabelung oder Anschlüsse offen sind, wird das 3D-Modell nicht neu aufgebaut, sondern einmal beim Zurückwechseln */
var uiDirty=false;{const f=build;build=function(){if(uiPause){uiDirty=true;return}uiWake=performance.now()+1500;f();uiPrune()}}
/* Bilder von Geräten freigeben, die in keinem Schrank mehr stecken */
function uiPrune(){const use=new Set();[g,pvG].forEach(G=>G&&G.traverse(o=>[].concat(o.material||[]).forEach(m=>m.map&&use.add(m.map))));for(const k in tc)if(!use.has(tc[k])){const t=tc[k];delete tc[k];t.dispose()}}
/* Die eine 3D-Fläche wandert zwischen Hauptansicht und Anschluss-Vorschau */
{const f=drawPd;drawPd=function(){const to=pdOn?$('#pd3'):view;if(cv.parentNode!==to){to.prepend(cv);cv.style.pointerEvents=pdOn?'none':''}uiPause=pdOn||cabOn;f();if(pdOn)uiFree()}}
{const f=drawCab;let was=false;drawCab=function(){if(cabOn&&!was)uiFree();was=cabOn;return f()}}
/* Solange 3D verdeckt ist: Bilder aus dem Grafikspeicher nehmen, sie werden beim Zurückwechseln neu geladen */
function uiFree(){for(const k in tc)tc[k].dispose();const q=new Set();g.traverse(o=>[].concat(o.material||[]).forEach(m=>{for(const k in m)if(m[k]&&m[k].isTexture)q.add(m[k])}));q.forEach(t=>t.dispose())}
cv.addEventListener('webglcontextlost',()=>msg('Die 3D-Ansicht wurde vom Browser angehalten und wird neu geladen. Dein Projekt ist gespeichert.'));cv.addEventListener('webglcontextrestored',()=>{build();msg('3D-Ansicht wiederhergestellt.')});
/* PDF und PNG brauchen die 3D-Ansicht: vorher zum Planen wechseln */
$('#exp').addEventListener('click',e=>{if(uiPause&&/^(xf|xp)$/.test(e.target.id)){$(cabOn?'#cbb':'#pdb').click();uiSync();R.render(sc,cam)}},true);
$('#mode').onclick=e=>{const m=e.target.dataset.m,c=uiMode();if(!m||m==c)return;if(m=='cab')$('#cbb').click();else if(m=='pd')$('#pdb').click();else{$(c=='cab'?'#cbb':'#pdb').click();msg()}};
{const o=new MutationObserver(uiSync);['#cbb','#pdb'].forEach(i=>o.observe($(i),{attributes:true,attributeFilter:['aria-pressed']}))}
/* Reiter links */
$('#ltab').onclick=e=>{const t=e.target.dataset.t;if(!t)return;uiTab(t)};
function uiTab(t){document.querySelectorAll('#ltab button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t==t));$('#tG').hidden=t!='G';$('#tS').hidden=t!='S'}
/* Menüs schließen bei Klick außerhalb */
document.addEventListener('pointerdown',e=>document.querySelectorAll('details.menu[open]').forEach(d=>{if(!d.contains(e.target))d.open=false}));
$('#exp').addEventListener('click',e=>{if(e.target.closest('div button'))$('#exp').open=false});
/* Schrankleiste */
function drawChips(){$('#chips').innerHTML=racks.map((r,i)=>`<button data-c="${i}" class="${i==ai?'on':''}${r.hid?' hid':''}">${esc(r.rack.name||'Schrank '+(i+1))}<small>${r.rack.u} HE</small></button>`).join('');$('#actr').innerHTML=`Bearbeite: <b>${esc(rack.name||'Schrank '+(ai+1))}</b> (${rack.u} HE)`}
$('#chips').onclick=e=>{const b=e.target.closest('[data-c]');if(b&&+b.dataset.c!=ai)selRack(+b.dataset.c)};
{const f=drawRacks;drawRacks=function(){f();drawChips()}}
/* Vorne/Hinten */
$('#sdg').onclick=e=>{const s=e.target.dataset.s;if(!s||s==$('#sd').value)return;$('#sd').value=s;$('#sd').onchange();uiSide()};
const uiSide=()=>document.querySelectorAll('#sdg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s==$('#sd').value));
/* Zeilenhöhe: eingepasst oder per Regler. 19″ × 1 HE hat das Seitenverhältnis 10,85 : 1 */
let elFit=true;
function elSize(){const H=$('#elw').clientHeight-32,W=$('#elw').clientWidth-46;if(elFit&&H>50){ELH=Math.max(20,Math.min(44,Math.floor(H/rack.u),Math.max(20,Math.floor((W-30)/10.85))));$('#zr').value=ELH}$('#el').style.setProperty('--elw',Math.round(Math.max(Math.min(W,400),ELH*10.85+30))+'px');$('#zf').setAttribute('aria-pressed',elFit)}
{const f=drawEl;drawEl=function(){elSize();f()}}
$('#zr').oninput=e=>{elFit=false;ELH=+e.target.value;drawEl()};$('#zf').onclick=()=>{elFit=true;drawEl()};
{let w=0,h=0;new ResizeObserver(()=>{const a=$('#elw').clientWidth,b=$('#elw').clientHeight;if(!a||(a==w&&b==h))return;w=a;h=b;if(!DR)requestAnimationFrame(()=>drawEl())}).observe($('#elw'))}
/* 3D groß */
var bigCam=null;const uiFull=()=>matchMedia('(max-width:900px),(pointer:coarse) and (max-height:500px)').matches;
function uiBig(b){const full=uiFull();if(b)bigCam={y:scrollY,th,ph,rr,x:tg.x,yy:tg.y,z:tg.z};document.body.classList.toggle('big',b);$('#big').textContent=b?(full?'Schließen':'Rack zeigen'):'3D groß';$('#big').setAttribute('aria-pressed',b);rs();
/* Hochformat: so weit zurück, dass der aktive Schrank in der Breite passt */
if(b&&full){preset(vp);rr=clampR(Math.max(rr*1.12,(rack.w+rack.d)*.5*K/Math.tan(Math.atan(Math.tan(cam.fov*Math.PI/360)*cam.aspect))))}
if(!b&&bigCam){th=bigCam.th;ph=bigCam.ph;rr=bigCam.rr;tg.set(bigCam.x,bigCam.yy,bigCam.z);if(full)scrollTo(0,bigCam.y);bigCam=null}}
$('#big').onclick=()=>uiBig(!document.body.classList.contains('big'));
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&document.body.classList.contains('big')&&!$('#prjdlg')){e.stopImmediatePropagation();uiBig(false)}},true);
/* Ziehen mit der Maus: aus der Bibliothek ins Rack oder innerhalb des Racks */
var DR=null,drClick=false;
const elPos=e=>{const r=$('#el').getBoundingClientRect(),bw=6,y=e.clientY-r.top-bw,x=e.clientX-r.left-bw,w=r.width-2*bw;return{in:x>=0&&x<=w&&y>=0&&y<rack.u*ELH,row:rack.u-Math.floor(y/ELH),fr:Math.min(1,Math.max(0,(x-28)/Math.max(1,w-30)))*6}};
document.addEventListener('pointerdown',e=>{drClick=false;if(e.pointerType=='touch'||e.button||DR)return;const l=e.target.closest('#ll .it'),d=e.target.closest('#el .dev');if(e.target.dataset&&e.target.dataset.del)return;
if(l)DR={k:'new',d:l.dataset.id,f:def(l.dataset.id),x:e.clientX,y:e.clientY};else if(d){const it=items.find(i=>i.id==d.dataset.i),f=it&&def(it.def);if(!it)return;const p=elPos(e);DR={k:'mv',it,f,x:e.clientX,y:e.clientY,off:it.b+f.u-1-p.row,ox:p.fr-ix(it),el:d}}});
document.addEventListener('pointermove',e=>{if(!DR)return;if(!DR.on){if(Math.hypot(e.clientX-DR.x,e.clientY-DR.y)<6)return;DR.on=true;document.body.classList.add('drag');if(DR.el)DR.el.classList.add('src');const g=document.createElement('div');g.id='dg';g.textContent=DR.f.name;document.body.appendChild(g)}
e.preventDefault();const g=$('#dg');g.style.left=e.clientX+14+'px';g.style.top=e.clientY+12+'px';uiGhost(e)});
function uiGhost(e){const o=$('#gh');if(o)o.remove();DR.t=null;const p=elPos(e),f=DR.f;if(!p.in||f.pc||f.aqc)return;const h=document.createElement('div');h.id='gh';
const under=items.find(i=>i!==DR.it&&(i.s||'f')==$('#sd').value&&p.row>=i.b&&p.row<=i.b+def(i.def).u-1&&p.fr>=ix(i)&&p.fr<=ix(i)+SW(def(i.def))),uf=under&&def(under.def);
if(DR.k=='new'&&uf&&((f.ym&&uf.fr)||((f.cv||isNF(f))&&isTray(uf)))){const ok=f.ym?f.ym.t==uf.fr.t:!trWhy(under,DR.d);DR.t={into:under.id,ok};uiBox(h,under.b,uf.u,ix(under),SW(uf),ok);return}
if(f.ym)return;
/* Zero-U-Leiste: sitzt seitlich neben den HE, belegte HE stören nicht */
if(DR.k=='new'&&f.zu){const ok=items.filter(o=>o.z&&(o.s||'f')=='r').length<2;DR.t={row:p.row,ok};uiBox(h,1,rack.u,p.fr<3?0:5.7,.3,ok);return}
if(DR.k=='new'){const u=f.cv?trNeed(f).u:f.u,b=p.row-u+1,sw=f.cv?6:SW(f),x=f.cv?0:XS(sw).sort((a,c)=>Math.abs(a+sw/2-p.fr)-Math.abs(c+sw/2-p.fr))[0],free=f.cv?fits(b,u,0,$('#sd').value,0,6):XS(sw).some(q=>fits(b,u,0,$('#sd').value,q,sw));DR.t={row:p.row,ok:free};uiBox(h,b,u,x,sw,free)}
else{const sw=SW(f),b=p.row+DR.off-f.u+1,x=XS(sw).sort((a,c)=>Math.abs(a-(p.fr-DR.ox))-Math.abs(c-(p.fr-DR.ox)))[0],ok=fitI(DR.it,b,x);DR.t={b,x,ok};uiBox(h,b,f.u,x,sw,ok)}}
function uiBox(h,b,u,x,sw,ok){h.className=ok?'':'no';h.style.cssText=`top:${(rack.u-(b+u-1))*ELH}px;height:${u*ELH-1}px;left:calc(28px + (100% - 30px)*${x}/6);width:calc((100% - 30px)*${sw}/6 - 1px)`;$('#el').appendChild(h)}
function uiDragEnd(e,drop){const D=DR;DR=null;if(!D||!D.on)return;drClick=true;setTimeout(()=>drClick=false,0);document.body.classList.remove('drag');['#dg','#gh'].forEach(i=>{const o=$(i);if(o)o.remove()});if(D.el)D.el.classList.remove('src');if(!drop)return;
if(D.k=='mv'){if(!D.t)return;if(!D.t.ok)return msg('Dort ist kein Platz.');if(si!=D.it.id)cvSel=null;si=D.it.id;D.it.b=D.t.b;if(!D.it.z)D.it.x=D.t.x;msg();upd();return}
if(!elPos(e).in)return;sel=D.d;drawLib();if(D.t&&!D.t.ok&&D.t.row)return msg('Dort ist kein Platz für '+D.f.name+'.');
const q=D.t&&D.t.into?$('#el .dev[data-i="'+D.t.into+'"]'):$('#el .row[data-r="'+elPos(e).row+'"]');if(q)$('#el').onclick({target:q,clientX:e.clientX,clientY:e.clientY})}
document.addEventListener('pointerup',e=>uiDragEnd(e,true));document.addEventListener('pointercancel',e=>uiDragEnd(e,false));
document.addEventListener('click',e=>{if(drClick){drClick=false;e.stopPropagation();e.preventDefault()}},true);
/* Rückgängig: Stand nach jeder Speicherung; Bilder und STEP-Dateien liegen getrennt und sind nicht dabei */
const HI={u:[],r:[],c:null,ai:0,busy:false},uiState=()=>JSON.stringify({p:PRJ,racks,custom,nid:0,wov,cables,ports:PORTS,exts:EXTS,pos:PPOS,rt:CRT});
const uiHist=()=>{$('#un').disabled=!HI.u.length;$('#re').disabled=!HI.r.length};
{const f=saveSt;saveSt=function(){f();if(HI.busy)return;const s=uiState();if(HI.c!==null&&s!==HI.c){HI.u.push([HI.c,HI.ai]);let n=HI.u.reduce((a,x)=>a+x[0].length,0);while(HI.u.length>60||(HI.u.length>1&&n>8e6))n-=HI.u.shift()[0].length;HI.r=[]}HI.c=s;HI.ai=ai;uiHist()}}
function uiGo(a,b,t){if(!a.length)return;const[s,n]=a.pop();b.push([HI.c,ai]);HI.busy=true;try{const o=JSON.parse(s);PRJ=o.p;custom=o.custom;wov=o.wov;cables=o.cables;PORTS=o.ports;EXTS=o.exts;PPOS=o.pos;CRT=crtFix(o.rt);racks=o.racks;ai=Math.min(n,racks.length-1);rack=racks[ai].rack;items=racks[ai].items;if(sel&&!def(sel))sel=null;cabSel=cabPend=cabDev=null;const v=[th,ph,rr,tg.clone(),vp];selRack(ai);[th,ph,rr]=v;tg.copy(v[3]);vp=v[4];prjUI();crtUI();if(pdOn){pvKey='';drawPortEd()}HI.c=s;HI.ai=ai}finally{HI.busy=false}uiHist();msg(t)}
$('#un').onclick=()=>uiGo(HI.u,HI.r,'Rückgängig gemacht.');$('#re').onclick=()=>uiGo(HI.r,HI.u,'Wiederhergestellt.');
/* Tastatur */
function uiDup(){const it=items.find(i=>i.id==si);if(!it)return;const f=def(it.def),sw=SW(f);const c=JSON.parse(JSON.stringify(it));delete c.uid;(c.cvs||[]).forEach(q=>delete q.uid);
if(it.z){const z=['l','r'].find(q=>!items.some(o=>o.z==q&&(o.s||'f')==(it.s||'f')));if(!z)return msg('Beide Zero-U-Plätze hinten sind schon belegt.');c.id=nid++;c.z=z;items.push(c);si=c.id;msg(f.name+' dupliziert, hinten '+(z=='l'?'links':'rechts')+'. Die ID ist leer, damit sie eindeutig bleibt.');upd();return}
let hit=null;for(let k=0;k<=rack.u&&!hit;k++)for(const b of[it.b-k,it.b+k]){const x=[ix(it),...XS(sw)].find(q=>fits(b,f.u,0,it.s||'f',q,sw));if(x!=null){hit=[b,x];break}}
if(!hit)return msg('Kein freier Platz für ein Duplikat.');c.id=nid++;[c.b,c.x]=hit;items.push(c);si=c.id;msg(f.name+' dupliziert, HE '+c.b+'. Die ID ist leer, damit sie eindeutig bleibt.');upd()}
$('#ctl').addEventListener('click',e=>{if(e.target.dataset.dupl)uiDup()});
$('#ctl').addEventListener('toggle',e=>{if(e.target.classList.contains('typ'))ctlOpen=e.target.open},true);
document.addEventListener('keydown',e=>{const t=e.target,inp=/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)&&!/^(checkbox|range|button)$/.test(t.type||''),iw=$('#iew');if($('#prjdlg')||(iw&&!iw.hidden))return;
const m=e.metaKey||e.ctrlKey,k=e.key.toLowerCase();if(e.key=='Escape'&&DR){uiDragEnd(e,false);return}if(inp)return;
if(m&&k=='z'){e.preventDefault();(e.shiftKey?$('#re'):$('#un')).click();return}
if(uiMode()!='plan')return;
if(m&&k=='d'&&si!=null){e.preventDefault();uiDup();return}if(m||e.altKey)return;
if(k=='/'){e.preventDefault();uiTab('G');$('#lq').focus();$('#lq').select();return}
if(e.key=='Escape'){si=null;sel=null;cvSel=null;msg();drawLib();upd();return}
if(si==null)return;const a={ArrowUp:'1',ArrowDown:'-1',Delete:'0',Backspace:'0'}[e.key];if(a!=null&&t.type!='range'){e.preventDefault();/* Gewähltes Kleingerät in einer Wanne: nur dieses entfernen, nicht die ganze Wanne */const b=(a=='0'&&cvSel!=null&&$('#ctl [data-tdel]'))||$('#ctl [data-a="'+a+'"]');if(b)b.click();return}
const h={ArrowLeft:'-1',ArrowRight:'1'}[e.key];if(h&&t.type!='range'){const b=$('#ctl [data-h="'+h+'"]');if(b){e.preventDefault();b.click()}}});
/* Fehler in der Vorschau dürfen den Editor nicht leer lassen */
{const f=pvBuild;pvBuild=function(x){try{f(x)}catch(e){console.warn('Vorschau',e)}uiPrune();pvSig=''}}
/* Vorschau neu einpassen, wenn sich ihr Seitenverhältnis ändert */
{const f=pvSize;pvSize=function(){const a=pvC?pvC.aspect:0;f();if(pvC&&Math.abs(a-pvC.aspect)>.02)pvFit()}}
/* Hinweis, wenn Geräte wegen der Obergrenze ihr Foto statt des 3D-Modells zeigen */
{const f=drawEl;drawEl=function(){f();const u=uiUsed(),n=[...uiSkip].filter(x=>u.has(x)).length;document.querySelectorAll('#sum .skp').forEach(x=>x.remove());if(n)$('#sum').insertAdjacentHTML('beforeend',`<div class=skp>${n} Gerätetyp${n>1?'en zeigen':' zeigt'} in 3D das Frontfoto statt des Detailmodells, damit die Ansicht stabil bleibt.</div>`)}}
/* Start */
if(R.no3d)setTimeout(()=>msg('Der Browser stellt keine 3D-Grafik bereit. Planen, Verkabeln und Anschlüsse gehen trotzdem.'),400);
uiSide();drawRacks();drawEl();uiSync();HI.c=uiState();HI.ai=ai;uiHist();

/* ===== Verkabelung: Kabel laufen an der Gerätekante entlang in den Seitenkanal, Nummern nur beim Zeigen ===== */
let uiHov=null,uiNr=false;try{uiNr=localStorage.getItem('rd_nr')=='1'}catch(e){}
$('#crt').insertAdjacentHTML('beforeend','<label class="nrl" title="Sonst erscheinen Nummern nur am gezeigten oder gewählten Kabel"><input id="uinr" type="checkbox"> Alle Kabelnummern</label>');$('#uinr').checked=uiNr;
$('#uinr').onclick=e=>{uiNr=e.target.checked;try{localStorage.setItem('rd_nr',uiNr?'1':'0')}catch(x){}cabLines()};
$('#crt').addEventListener('change',e=>{if(e.target.id=='uinr')e.stopImmediatePropagation()},true);
/* Schriftfarbe auf belegten Anschlüssen nach Helligkeit der Kabelfarbe */
const uiInk=c=>{const m=/^#(..)(..)(..)$/.exec(c||'');return m&&(parseInt(m[1],16)*.299+parseInt(m[2],16)*.587+parseInt(m[3],16)*.114)>140?'#111':'#fff'};
cabLines=function(){const sv=$('#cbs'),box=$('#cbe');if(!sv||!box)return;const R0=box.getBoundingClientRect(),W=box.scrollWidth,H=box.scrollHeight;sv.setAttribute('width',W);sv.setAttribute('height',H);sv.setAttribute('viewBox',`0 0 ${W} ${H}`);
const pos={};let L0=26,R1=W-46;box.querySelectorAll('.pt').forEach(s=>{const r=s.getBoundingClientRect(),d=s.closest('.cbd').getBoundingClientRect(),y=r.top-R0.top;L0=Math.min(L0,d.left-R0.left);R1=Math.max(R1,d.right-R0.left);
pos[epKey(JSON.parse(s.dataset.pe))]={x:r.right-R0.left+1,cx:r.left-R0.left+r.width/2,y:Math.min(y+r.height/2,d.bottom-R0.top-2),t:Math.min(y,d.bottom-R0.top-8),e:d.bottom-R0.top+.5};if(s.classList.contains('used'))s.style.color=uiInk(getComputedStyle(s).getPropertyValue('--pc').trim())});
let nl=0,nr=0,g='';const lane=l=>l?Math.max(3,L0-4-(nl++%9)*2.2):Math.min(W-3,R1+6+(nr++%14)*2.7),n1=v=>Math.round(v*10)/10,
lab=(c,P,s)=>`<text x="${n1(P.cx)}" y="${n1(P.t-3)}" text-anchor="middle">${esc(c.no)}${s||''}</text>`;
cables.forEach(c=>{const A=pos[epKey(c.a)],B=pos[epKey(c.b)];if(!A&&!B)return;/* Kabel zwischen zwei Schränken: am zweiten Ende gilt dessen eigene Einstellung */const rt=!A&&c.rtb!==undefined?c.rtb:c.rt,ex=!A&&c.exb!==undefined?c.exb:c.ex,l=((rt=='l'||rt=='r')?rt:c.t=='Strom'?crtR(ai).pw:crtR(ai).sg)=='l',x=n1(lane(l)),
leg=P=>`${n1(P.cx)},${n1(P.y)} ${n1(P.x)},${n1(P.y)} ${n1(P.x)},${n1(P.e)} ${x},${n1(P.e)}`;let p,t;
if(A&&B){p=leg(A)+' '+leg(B).split(' ').reverse().join(' ');t=lab(c,A)+lab(c,B)}else{const P=A||B,dn=((ex=='o'||ex=='u')?ex:crtR(ai).out)=='u';p=leg(P)+` ${x},${dn?H-2:2}`;t=lab(c,P,dn?(l?' ↙':' ↘'):(l?' ↖':' ↗'))}
g+=`<g data-k="${esc(c.id)}"><polyline class="h" points="${p}"/><polyline class="l" points="${p}" stroke="${esc(c.col)}"${A&&B?'':' stroke-dasharray="5 3"'}/>${t}</g>`});sv.innerHTML=g;uiMark()};
/* gezeigtes oder gewähltes Kabel hervorheben, die übrigen zurücknehmen */
function uiMark(){const sv=$('#cbs');if(!sv)return;/* unter der Maus, sonst: gewählt, mehrfach ausgewählt oder am gesuchten Gerät */const S=new Set(),fd=cabFilt.dev;if(uiHov!=null)S.add(String(uiHov));else{if(cabSel!=null)S.add(String(cabSel));cabMS.forEach(k=>S.add(String(k)));if(fd)cables.forEach(c=>{if((' '+cabDv(c)+' ').includes(' '+fd+' '))S.add(String(c.id))})}let hit=false;sv.querySelectorAll('g').forEach(e=>{const on=S.has(e.dataset.k);e.classList.toggle('hl',on);if(on){hit=true;sv.appendChild(e)}});sv.classList.toggle('foc',hit);sv.classList.toggle('nr',uiNr)}
$('#cab').addEventListener('pointerover',e=>{const p=e.target.closest('#cbe .pt'),r=e.target.closest('tr[data-cr]');let k=null;if(p){const c=cabOf(epKey(JSON.parse(p.dataset.pe)));k=c?c.id:null}else if(r)k=r.dataset.cr;if(String(k)!=String(uiHov)){uiHov=k;uiMark()}});
$('#cab').addEventListener('pointerleave',()=>{uiHov=null;uiMark()});
{const f=cabFilt;cabFilt=function(){const r=f();uiMark();return r}}
/* Gerät suchen: bleibt genau ein Treffer, wird er gewählt; Eingabetaste nimmt den ersten */
const uiHits=s=>[...s.options].filter(o=>o.value&&o.value!='__new'&&!o.hidden),uiPick=(s,o)=>{if(!o||s.value==o.value)return;s.value=o.value;s.dispatchEvent(new Event('change',{bubbles:true}))};
$('#cab').addEventListener('input',e=>{const q=e.target;if(!e.isTrusted||!q.classList.contains('cbq')||q.value.trim().length<2)return;const s=$('#'+q.dataset.for),h=uiHits(s);if(h.length==1)uiPick(s,h[0])});
$('#cab').addEventListener('keydown',e=>{const q=e.target;if(e.key!='Enter'||!q.classList||!q.classList.contains('cbq'))return;e.preventDefault();const s=$('#'+q.dataset.for);uiPick(s,uiHits(s)[0]);const p=$('#'+q.dataset.for+'p');if(p)p.focus()});
/* Anschlüsse: zeigen, dass noch nicht übernommen wurde */
function uiDirtyPd(){const t=$('#pes'),b=$('#pesv');if(!t||!b)return;const d=t.value!=t.defaultValue;b.classList.toggle('dirty',d);b.textContent=d?'Änderungen übernehmen':'Übernehmen'}
$('#pdv').addEventListener('input',uiDirtyPd);$('#pdv').addEventListener('click',()=>setTimeout(uiDirtyPd,0));
$('#bk').onclick=()=>{si=null;cvSel=null;upd()};
/* Geräte mit mehr Anschlüssen, als in die Höhe passen: beim Zeigen oder Antippen ganz aufklappen */
$('#cab').addEventListener('pointerover',e=>{const d=e.target.closest('.cbd');document.querySelectorAll('.cbd.op').forEach(x=>{if(x!=d)x.classList.remove('op')});const b=d&&d.querySelector('.cbp');if(b&&b.scrollHeight>b.clientHeight+3)d.classList.add('op')});
/* Kabelführung einklappbar, auf dem Handy anfangs zu */
{const c=$('#crt'),d=document.createElement('details');d.id='crtd';d.open=!matchMedia('(max-width:900px)').matches;d.innerHTML='<summary>Kabelführung einstellen</summary>';c.before(d);d.append(c)}
/* ===== Kabelnummern in 3D: auf den Kabelmantel gedruckt, Schrift passt auf den Kabeldurchmesser ===== */
function uiCabLab(o,c){const G=o.geometry,q=G.parameters,no=String(c.no||'').trim().slice(0,16);if(!no||!q||!q.path)return;const N=q.tubularSegments,r=q.radius,TOT=q.path.getLength(),P=[];for(let k=0;k<=N;k++)P.push(q.path.getPointAt(k/N));
/* gerade Stücke des gezeichneten Schlauchs zusammenfassen */
const runs=[];let a=P[0],b=P[1],s0=0,len=a.distanceTo(b),d=b.clone().sub(a).normalize();const add=()=>{if(len>0)runs.push({a,d:d.clone(),len,s0})};for(let k=2;k<=N;k++){const l=P[k-1].distanceTo(P[k]),e=P[k].clone().sub(P[k-1]).normalize();if(e.dot(d)>.9999)len+=l;else{add();s0+=len;a=P[k-1];d=e;len=l}}add();
const cw=Math.round(no.length*29+14),ha=Math.PI*r,L=cw/64*ha,ST=95*K,EN=50*K,R2=r*1.05,pos=[],uv=[],ix=[],Y=new THREE.Vector3(0,1,0),SG=6;
const patch=(m,ax)=>{const vert=Math.abs(ax.y)>.8,n0=vert?new THREE.Vector3(0,0,1):new THREE.Vector3().crossVectors(ax,Y).normalize();[1,-1].forEach(sg=>{const n=n0.clone().multiplyScalar(sg);n.addScaledVector(ax,-n.dot(ax)).normalize();
const rd=ax.clone();if(vert){if(rd.y<0)rd.negate()}else if(new THREE.Vector3().crossVectors(Y,n).dot(rd)<0)rd.negate();const up=new THREE.Vector3().crossVectors(n,rd),b0=pos.length/3;
for(let j=0;j<=SG;j++){const t=(j/SG-.5)*Math.PI,x=n.clone().multiplyScalar(Math.cos(t)*R2).addScaledVector(up,Math.sin(t)*R2);[-.5,.5].forEach((h,i)=>{const p=m.clone().add(x).addScaledVector(rd,h*L);pos.push(p.x,p.y,p.z);uv.push(i,j/SG)})}
for(let j=0;j<SG;j++){const k=b0+j*2;ix.push(k,k+1,k+3,k,k+3,k+2)}})};
let last=-1e9;runs.forEach(u=>{const f=u.len-L;if(f<K)return;let lo=Math.max(L/2,EN+L/2-u.s0);const hi=Math.min(u.len-L/2,TOT-EN-L/2-u.s0);if(hi<lo)return;/* im Bündel je Kabel versetzt, damit sich die Nummern nicht überdecken */if(hi-lo>L*5.5)lo+=(cables.indexOf(c)%5)*L*1.08;const cnt=Math.max(1,Math.floor((hi-lo)/ST)+1),gap=ST;if(cnt==1&&u.s0+(lo+hi)/2-last<40*K)return;
for(let k=0;k<cnt;k++){const x=cnt==1?(lo+hi)/2:lo+k*gap;patch(u.a.clone().addScaledVector(u.d,x),u.d);last=u.s0+x}});if(!pos.length)return;
const g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g2.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g2.setIndex(ix);const ink=uiInk(String(c.col||'#888888').toLowerCase()),
t=tex('kl|'+no+'|'+ink,cw,64,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle=ink;x.font='700 46px ui-monospace,Menlo,Consolas,monospace';x.textAlign='center';x.textBaseline='middle';x.fillText(no,w/2,h/2+2,w-6)});t.anisotropy=Math.min(8,R.capabilities?R.capabilities.getMaxAnisotropy():1);
const m=new THREE.Mesh(g2,new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,opacity:o.material.opacity,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.userData.cab=c.id;g.add(m)}
{const f=buildCables3D;buildCables3D=function(){const n0=g.children.length;f();if(!c3dOn||R.no3d)return;const by=new Map(cables.map(c=>[c.id,c]));g.children.slice(n0).forEach(o=>{if(o.isMesh&&o.geometry.type=='TubeGeometry'&&by.has(o.userData.cab))try{uiCabLab(o,by.get(o.userData.cab))}catch(e){console.warn('Kabelnummer',e)}})}}
if(c3dOn&&cables.length)build();
/* Doppelklick in 3D: an die Stelle heranfahren (Kabelnummern lesen), „⟲“ setzt die Kamera zurück */
cv.addEventListener('dblclick',e=>{if(uiPause||R.no3d)return;const r=cv.getBoundingClientRect(),q=new THREE.Raycaster();q.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),cam);
const H=q.intersectObjects(g.children,true).filter(h=>h.object.visible&&!(h.object.material&&h.object.material.transparent&&h.object.material.opacity<.6&&!h.object.userData.cab)),h=H.find(h=>h.object.userData.cab&&h.distance<H[0].distance+.03)||H[0];if(!h)return;
const p0=tg.clone(),r0=rr,p1=h.point.clone(),r1=clampR(h.object.userData.cab?.2:Math.min(rr,.7)),t0=performance.now(),still=matchMedia('(prefers-reduced-motion:reduce)').matches;(function go(){const t=still?1:Math.min(1,(performance.now()-t0)/350),k=t*t*(3-2*t);tg.lerpVectors(p0,p1,k);rr=r0+(r1-r0)*k;uiWake=performance.now()+400;if(t<1)requestAnimationFrame(go)})()});
/* 3D-Ansicht am Computer: so weit heran oder zurück, dass die Schränke ganz im Bild sind (bis drei zusammen, sonst der gewählte) */
var uiShot=false;{const f=shot;shot=async function(...a){uiShot=true;try{return await f(...a)}finally{uiShot=false}}}
{const f=preset;preset=function(v){f(v);if(uiShot||uiFull())return;const w=view.clientWidth,h=view.clientHeight;if(!w||!h)return;
const vis=racks.map((r,i)=>i).filter(i=>i==ai||!racks[i].hid),L=vis.length<4?vis:[ai];let x0=1e9,x1=-1e9,H=0,D=0;
L.forEach(i=>{const r=racks[i].rack,x=rackX(i)*K,b=r.w*K/2,s=i==ai&&r.step&&r.step.dim&&stIn(r)?r.step.dim:[0,0,0];x0=Math.min(x0,x-b);x1=Math.max(x1,x+b);H=Math.max(H,(140+r.u*U)*K,s[1]*K);D=Math.max(D,r.d*K,s[2]*K)});
tg.set((x0+x1)/2,H/2,0);const d=new THREE.Vector3(Math.sin(ph)*Math.sin(th),Math.cos(ph),Math.sin(ph)*Math.cos(th)),rt=new THREE.Vector3(0,1,0).cross(d).normalize(),up=d.clone().cross(rt),ty=Math.tan(cam.fov*Math.PI/360),tx=ty*w/h,mx=.9,my=Math.max(.6,1-110/h);let q=0;
for(const x of[x0,x1])for(const y of[0,H])for(const z of[-D/2,D/2]){const p=new THREE.Vector3(x,y,z).sub(tg),a=p.dot(d);q=Math.max(q,a+Math.abs(p.dot(rt))/(tx*mx),a+Math.abs(p.dot(up))/(ty*my))}rr=clampR(q);uiWake=performance.now()+400}}
preset(vp);
/* Kabelsuche: eigene Geräteliste statt der des Browsers, die sich in der App nicht scrollen lässt */
var slBox=null;const slOff=()=>{if(slBox){slBox.remove();slBox=null}const q=$('#cbsq');if(q)q.setAttribute('aria-expanded','false')};
function slPos(){const q=$('#cbsq');if(!slBox||!q)return;const r=q.getBoundingClientRect();if(r.bottom<60||r.top>innerHeight-40)return slOff();const u=innerHeight-r.bottom-12,o=r.top-12,up=u<200&&o>u;slBox.style.cssText=`left:${r.left}px;width:${r.width}px;max-height:${Math.min(420,up?o:u)}px;`+(up?`bottom:${innerHeight-r.top+3}px`:`top:${r.bottom+3}px`)}
function slOpen(){const q=$('#cbsq'),d=$('#cbdl');if(!q||!d)return;const v=q.value.trim().toLowerCase(),ex=!!DEVQ[v],w=ex?[]:v.split(/\s+/).filter(Boolean),L=[...d.options].map(o=>o.value).filter(t=>{const l=t.toLowerCase();return w.every(x=>l.includes(x))});if(!L.length)return slOff();
if(!slBox){slBox=document.createElement('div');slBox.id='cbsl';slBox.setAttribute('role','listbox');slBox.setAttribute('aria-label','Geräte');slBox.addEventListener('mousedown',e=>e.preventDefault());slBox.addEventListener('click',e=>{const o=e.target.closest('[role=option]');if(o)slPick(o)});document.body.append(slBox)}
slBox.innerHTML=L.map((t,i)=>`<div role="option" id="cbso${i}"${ex&&t.toLowerCase()==v?' class="on" aria-selected="true"':''}>${esc(t)}</div>`).join('');q.setAttribute('aria-expanded','true');q.removeAttribute('aria-activedescendant');slPos();slBox.scrollTop=0;const a=slBox.querySelector('.on');if(a)a.scrollIntoView({block:'nearest'})}
function slPick(o){const q=$('#cbsq');q.value=o.textContent;q.dispatchEvent(new Event('input',{bubbles:true}));slOff();q.focus()}
$('#cab').addEventListener('input',e=>{if(e.target.id=='cbsq')e.isTrusted&&slOpen()});
$('#cab').addEventListener('click',e=>{if(e.target.id=='cbsq'&&!slBox)slOpen()});
$('#cab').addEventListener('focusout',e=>{if(e.target.id=='cbsq')slOff()});
$('#cab').addEventListener('scroll',e=>slPos(),true);addEventListener('resize',slPos);
$('#cab').addEventListener('keydown',e=>{if(e.target.id!='cbsq')return;const k=e.key;if(k=='Escape'&&slBox){e.stopImmediatePropagation();e.preventDefault();slOff();return}
if(k=='ArrowDown'||k=='ArrowUp'){e.preventDefault();if(!slBox){slOpen();if(!slBox)return}const A=[...slBox.children],i=A.findIndex(x=>x.classList.contains('on')),n=k=='ArrowDown'?Math.min(A.length-1,i+1):Math.max(0,i<0?A.length-1:i-1);A.forEach((x,j)=>x.classList.toggle('on',j==n));A[n].scrollIntoView({block:'nearest'});e.target.setAttribute('aria-activedescendant',A[n].id);return}
if(k=='Enter'&&slBox){const o=slBox.querySelector('.on');e.preventDefault();if(o)slPick(o);else slOff()}},true);
/* NUC 13 Pro (Slim): eigenes 3D-Modell (werkzeug/nuc13.py), Buchsen nach Foto vermessen. Entfällt von selbst, sobald die Bibliothek ein eigenes Modell mitbringt */
{const n='Intel NUC 13 Pro (Slim)';if(!BDM[n]&&lib0.some(f=>f.name==n)){BDM[n]='models/3d/lud-nuc13-pro-slim.json';
const b=[['Strom DC 20V',.163,.733,'dc',7.2,7.2,'k'],['HDMI Out 1',.308,.774,'hdmi',15,6,'h'],['HDMI Out 2',.809,.774,'hdmi',15,6,'h'],['LAN',.47,.646,'rj45',15.7,11.2,'j'],['USB 1',.627,.551,'usba',13.5,6,'r'],['USB 2',.627,.79,'usba',13.5,6,'r'],['Thunderbolt 1',.308,.498,'usbc',9.6,3.6,'r'],['Thunderbolt 2',.809,.498,'usbc',9.6,3.6,'r']],f=[['Vorne USB-A 1',.371,.679,'usba',13.5,6,'r'],['Vorne USB-A 2',.529,.679,'usba',13.5,6,'r'],['Vorne Kopfhörer',.667,.675,'jack',5.3,5.3,'k']];
if(MCV[n]){MCV[n].b=b.map(x=>x.slice(0,4));MCV[n].f=f.map(x=>x.slice(0,4))}BPP[n]={};b.forEach(x=>BPP[n][x[0]]=[x[1],x[2],x[6],x[4],x[5]]);f.forEach(x=>BPP[n][x[0]]=[x[1],x[2],x[6],x[4],x[5],'f'])}}
/* Hochkant oder quer stehende 3D-Modelle: eigene Maße des Geräts aus der gezeichneten Größe zurückdrehen, sonst liegen die Kabelpunkte neben den Buchsen */
{const f=cvMS;cvMS=function(md,pk){const R=f(md,pk);if(!R.own)return R;const c=pk.c||{};let[a,b,d]=R;if(c.r=='q')[a,d]=[d,a];if(c.l=='h')[a,b]=[b,a];R.own=[a,b,d];return R}}
/* Stecker immer passend zur Buchse drehen: aufrecht, bei hochkant stehenden Kleingeräten mit dem Gerät um 90° gekippt */
if(typeof plugOrient!='function'){const f=addPlug;addPlug=function(c,pn,a,b,op,po,e){const n=g.children.length;f(c,pn,a,b,op,po,e);const P=g.children[n];if(!P)return;const d=new THREE.Vector3().subVectors(b,a).normalize(),up=new THREE.Vector3(0,1,0);
if(e&&!e.x&&e.c!=null&&typeof e.c!='string')for(const r of racks){const it=(r.items||[]).find(o=>o.id==e.i);if(!it)continue;const q=it.cvs&&it.cvs[e.c];if(q&&q.l=='h'){const Y=new THREE.Vector3(0,1,0);up.set(-1,0,0).applyAxisAngle(Y,q.r=='b'?Math.PI:q.r=='q'?-Math.PI/2:0);if(it.s=='r')up.applyAxisAngle(Y,Math.PI)}break}
const x=new THREE.Vector3().crossVectors(up,d);if(x.lengthSq()<.02)return;x.normalize();P.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,new THREE.Vector3().crossVectors(d,x),d))}}
/* Kabelwege in Rackwannen: Weg vom Anschluss zum Seitenkanal um alle Geräte herum (kürzester Weg mit wenigen Ecken, notfalls darüber) */
var uiWegC=new Map(),uiWegB=null;
function uiWegBox(ri){const R=racks[ri],k=R.rack,out=[];(R.items||[]).forEach(it=>{const f=def(it.def);if(!f||it.z)return;const r=it.s=='r'?-1:1,fz=k.d/2-((r<0?k.ro:k.fo)??45),h=f.u*U-1,y=100+(it.b-1)*U+h/2+.5,wd=WD(f),pw=482.6/wd,cx=-241.3+(ix(it)+6/wd/2)/6*482.6,X=r<0?-cx:cx,y0=y-h/2,y1=y+h/2;
if(isTray(f)){const TW=trW(f);let L=[];const sv=rack;try{rack=k;L=trPack(it,f)}finally{rack=sv}L.forEach(q=>{const x=X+r*(-TW/2+q.px+q.W/2),z=r*(fz-6-q.pz-q.D/2),b=y0+2+(q.py||0);out.push({i:it.id,c:q.i,tr:1,ty0:y0,ty1:y1,b:[x-q.W/2,x+q.W/2,b,b+q.H,z-q.D/2,z+q.D/2]})})}
else{const d=Math.min(f.m&&f.m.bd?f.m.bd:f.d,k.d-60),bw=Math.min(wd==1?445:pw-8,f.m&&f.m.bw||1e3),a=r*fz,b=r*(fz-d);out.push({i:it.id,b:[X-bw/2,X+bw/2,y0,y1,Math.min(a,b),Math.max(a,b)]})}});return out}
function uiWeg(ep,P,idx,c,pts,D2){try{if(!ep||ep.c==null||typeof ep.c=='string')return pts;if(!uiWegB)uiWegB=new Map();if(!uiWegB.has(P.r))uiWegB.set(P.r,uiWegBox(P.r));
const all=uiWegB.get(P.r),me=all.find(o=>o.tr&&o.i==ep.i&&o.c==ep.c);if(!me)return pts;const B=all.filter(o=>o.b[3]>me.ty0+1&&o.b[2]<me.ty1-1).map(o=>o.b),mb=me.b,rad=c.t=='Strom'?3:2.2,T=D2?D2.T:pts[3],E=D2?D2.T:pts[4],m2=D2&&D2.box;
const hit=(a,b,m,L)=>L.some(o=>{for(let k=0;k<3;k++)if(Math.max(a[k],b[k])<=o[2*k]-m||Math.min(a[k],b[k])>=o[2*k+1]+m)return false;return true});
/* erstes Stück gerade aus der Buchse, höchstens bis zum nächsten Gerät */
const ax=P.sx?0:2,sg=P.sx||P.dir,S0=[P.x,P.y,P.z];const face=mb[sg>0?2*ax+1:2*ax],over=sg*(S0[ax]-face);let gap=1e3;B.forEach(o=>{if(o===mb)return;for(const k of[0,1,2]){if(k==ax)continue;if(S0[k]<o[2*k]-rad||S0[k]>o[2*k+1]+rad)return}const g=sg>0?o[2*ax]-face:face-o[2*ax+1];if(g>-1)gap=Math.min(gap,Math.max(0,g))});
let plain=!P.sx&&!D2;if(plain){for(let j=1;j<pts.length-1&&plain;j++)if(hit(pts[j],pts[j+1],rad*.6,B))plain=false;const n=pts[1].slice(),s1=S0.slice();s1[ax]+=sg*3;if(hit(s1,n,rad*.6,B.filter(o=>o!==mb)))plain=false}if(plain)return pts;
const S=S0.slice(),o0=Math.max(0,over);if(gap<o0+8){if(over>0)S0[ax]=face;S[ax]=face+sg*Math.max(.5,gap/2)}else{const fr=gap-o0;S[ax]=face+sg*(o0+Math.min(40+idx%5*5.5,fr>14?fr-(rad+3+idx%3*2):fr/2))}if(D2&&D2.stub)return{S0,S,box:mb};
const key=[S,T,E,rad,idx%5].join()+'|'+B.join(';');let R=uiWegC.get(key);if(!R){const cl=(a,b)=>Math.max(1,Math.min(a,b));
const near=(k,v,s)=>{let g=1e3;B.forEach(o=>{const d=s>0?o[2*k]-v:v-o[2*k+1];if(d>.5)g=Math.min(g,d)});return g};
const ymax=me.ty1-rad,ymin=me.ty0+2+rad,G=[[S[0],T[0]],[S[1],T[1]],[S[2],T[2]]],of=rad+4+idx%5*5;
B.forEach(o=>{for(let k=0;k<3;k++)for(const s of[-1,1]){const v=o[s<0?2*k:2*k+1],g=near(k,v,s),q=v+s*(g<2*of?cl(g/2,of):of);if(k==1&&(q>ymax||q<ymin)){if(s>0&&v+rad<ymax)G[1].push((v+me.ty1)/2);continue}G[k].push(q)}});
G.forEach((a,k)=>G[k]=[...new Set(a.map(v=>Math.round(v*10)/10))].sort((x,y)=>x-y));const N=G.map(a=>a.length),id=(a,b,d)=>(a*N[1]+b)*N[2]+d,fi=(k,v)=>G[k].indexOf(Math.round(v*10)/10),s=[0,1,2].map(k=>fi(k,S[k])),t=[0,1,2].map(k=>fi(k,T[k]));
for(const m of[rad+.8,rad*.4,0]){/* Dijkstra über die Rasterlinien, Zustand = Punkt + Richtung */
const M=N[0]*N[1]*N[2]*3,D=new Float64Array(M).fill(1e18),V=new Int32Array(M).fill(-1),Q=[],push=(d,n)=>{Q.push([d,n]);let i=Q.length-1;while(i){const p=i-1>>1;if(Q[p][0]<=Q[i][0])break;[Q[p],Q[i]]=[Q[i],Q[p]];i=p}},pop=()=>{const r=Q[0],l=Q.pop();if(Q.length){Q[0]=l;let i=0;for(;;){let a=2*i+1;if(a>=Q.length)break;if(a+1<Q.length&&Q[a+1][0]<Q[a][0])a++;if(Q[i][0]<=Q[a][0])break;[Q[i],Q[a]]=[Q[a],Q[i]];i=a}}return r};
const s0=id(...s)*3+ax;D[s0]=0;push(0,s0);let end=-1;while(Q.length){const[d,n]=pop();if(d>D[n])continue;const dr=n%3,q=(n-dr)/3,p=[Math.floor(q/N[2]/N[1]),Math.floor(q/N[2])%N[1],q%N[2]];if(p[0]==t[0]&&p[1]==t[1]&&p[2]==t[2]){end=n;break}
for(let k=0;k<3;k++)for(const e of[-1,1]){const w=p.slice();w[k]+=e;if(w[k]<0||w[k]>=N[k])continue;const a=[G[0][p[0]],G[1][p[1]],G[2][p[2]]],b=[G[0][w[0]],G[1][w[1]],G[2][w[2]]];const we=m2&&w[0]==t[0]&&w[1]==t[1]&&w[2]==t[2];if(hit(a,b,m,n==s0||we?B.filter(o=>!(n==s0&&o===mb||we&&o===m2)):B)||n==s0&&hit(a,b,Math.min(m,.2),[mb])||we&&hit(a,b,Math.min(m,.2),[m2]))continue;const nn=id(...w)*3+k,nd=d+Math.abs(a[k]-b[k])*(k==1?2.5:1)+(k==dr?0:35);if(nd<D[nn]-1e-9){D[nn]=nd;V[nn]=n;push(nd,nn)}}}
if(end>=0){const L=[];for(let n=end;n>=0;n=V[n]){const q=Math.floor(n/3);L.push([G[0][Math.floor(q/N[2]/N[1])],G[1][Math.floor(q/N[2])%N[1]],G[2][q%N[2]]])}L.reverse();R=L.filter((p,i)=>!i||i==L.length-1||[0,1,2].filter(k=>Math.abs(L[i-1][k]-L[i+1][k])>.05).length>1);break}}
R=R||[];if(uiWegC.size>3000)uiWegC.clear();uiWegC.set(key,R)}
if(!R.length)return D2?null:pts;if(D2)return[S0,S,...R.slice(1,-1).map(p=>p.slice()),T];P.sx=0;return[S0,S,...R.slice(1,-1).map(p=>p.slice()),T,E]}catch(x){console.warn('Kabelweg',x);return D2?null:pts}}
/* Beide Enden in derselben Wanne (z. B. Gerät und sein Netzteil): direkt verbinden, nicht über den Seitenkanal */
function uiWegDir(e){const{c,A,Bp,i}=e;if(!A||!Bp||A.r!=Bp.r||c.a.i!=c.b.i||c.a.c==null||c.b.c==null||c.a.c==c.b.c)return null;const q=uiWeg(c.b,Bp,i,c,null,{stub:1});if(!q||!q.S)return null;const L=uiWeg(c.a,A,i,c,null,{T:q.S,box:q.box});if(!L)return null;A.sx=Bp.sx=0;return[...L,q.S0].map(p=>[p[0]+rackX(A.r),p[1],p[2]])}
{const f=buildCables3D;buildCables3D=function(){uiWegB=null;return f()}}
/* NUC: selbst gesetzte Punkte (auf einem Foto) rasten auf die nächste Buchse des 3D-Modells ein */
function uiSnapNuc(){const f=lib0.find(f=>f.name=='Intel NUC 13 Pro (Slim)');if(!f||!PPOS||!PPOS[f.id]||DMI[f.id]||!/lud-nuc13/.test(BDM[f.name]||''))return;const L=Object.values(BPP[f.name]);
Object.values(PPOS[f.id]).forEach(p=>{if(!p)return;let b=null,d=.012;L.forEach(q=>{if((q[5]||'b')!=p.s)return;const e=(q[0]-p.u)**2+((q[1]-p.v)*.45)**2;if(e<d){d=e;b=q}});if(b&&(p.u!=b[0]||p.v!=b[1])){p.u=b[0];p.v=b[1]}})}
{const f=buildCables3D;buildCables3D=function(){try{uiSnapNuc()}catch(e){console.warn(e)}return f()}}
/* Tippfehler „Voren“ in eigenen Anschlusslisten: überall gleich in „Vorne“ ändern (Liste, Buchsenpunkte, Kabel), damit die Verbindungen bleiben */
function uiVoren(){const v=t=>typeof t=='string'?t.replace(/(^|[;\n])(\s*)Voren\b/g,'$1$2Vorne'):t;let n=0;
Object.keys(PORTS||{}).forEach(k=>{const x=v(PORTS[k]);if(x!==PORTS[k]){PORTS[k]=x;n++}});
Object.values(PPOS||{}).forEach(P=>{if(P&&typeof P=='object')Object.keys(P).forEach(k=>{const x=v(k);if(x!==k){if(!P[x])P[x]=P[k];delete P[k];n++}})});
(cables||[]).forEach(c=>[c.a,c.b].forEach(e=>{if(e&&!e.x&&typeof e.p=='string'){const x=v(e.p);if(x!==e.p){e.p=x;n++}}}));return n}
uiVoren();{const f=upd;upd=function(...a){try{uiVoren()}catch(e){console.warn(e)}return f.apply(this,a)}}
/* NUC: jeder Anschluss bekommt seine Buchse am 3D-Modell, auch wenn ein eigener Punkt fehlt, entfernt wurde oder weit daneben liegt */
function uiNucArt(n){n=String(n);const s=/^vorne\b/i.test(n)?'f':'b',k=/hdmi/i.test(n)?'HDMI':/thunder|\btb ?\d|usb-?c|type-?c/i.test(n)?'Thunderbolt':/usb/i.test(n)?'USB':/kopfh|klinke|headset|audio/i.test(n)?'Kopfh':/strom|\bdc\b|\d ?v\b|power|netzteil/i.test(n)?'Strom':/lan|rj ?45|eth|netz|poe|\bnet\b/i.test(n)?'LAN':'',m=n.replace(/2\.0|3\.\d|4\.0|\d+ ?v\b/gi,'').match(/(\d+)\s*$/);return{s:k=='Kopfh'?'f':s,k,n:m?+m[1]:0}}
uiSnapNuc=function(){const f=lib0.find(f=>f.name=='Intel NUC 13 Pro (Slim)');if(!f||DMI[f.id]||!/lud-nuc13/.test(BDM[f.name]||''))return;const ids=new Set();racks.forEach(r=>(r.items||[]).forEach(it=>(it.cvs||[]).forEach((c,i)=>{if(c.d==f.id)ids.add(it.id+'|'+i)})));if(!ids.size)return;
const names=new Set(portsOf(f).map(p=>p.n));const L=Object.entries(BPP[f.name]).map(([n,q])=>({n,q,a:uiNucArt(n)})),P=PPOS[f.id]=PPOS[f.id]||{};
names.forEach(n=>{const a=uiNucArt(n),C=L.filter(x=>x.a.k==a.k&&x.a.s==a.s);if(!a.k||!C.length)return;const u=P[n];let b=null;if(u&&u.s==a.s){let d=.012;C.forEach(x=>{const e=(x.q[0]-u.u)**2+((x.q[1]-u.v)*.45)**2;if(e<d){d=e;b=x}})}
b=b||C.find(x=>x.a.n==a.n)||C[0];if(!u||u.s!=a.s||u.u!=b.q[0]||u.v!=b.q[1])P[n]={s:a.s,u:b.q[0],v:b.q[1]}})}
/* Kabel mit altem Anschlussnamen (Liste des Geräts wurde inzwischen geändert): in 3D die passende freie Buchse gleicher Art nehmen statt einer Notposition. Der Name in der Kabelliste bleibt */
var uiAlt=new WeakMap();
function uiAltPort(e){if(!e||e.x||typeof e.p!='string')return null;const q=epFind(e);if(!q||q.ext||q.ym||!q.f||!(q.sub||PPOS[q.f.id]))return null;const L=portsOf(q.f,q.sub?null:q.it).map(p=>p.n);if(!L.length||L.includes(e.p)||PPOS[q.f.id]&&PPOS[q.f.id][e.p])return null;
const c=cables.find(c=>c.a===e||c.b===e),t0=ptype(e.p),t=t0!='Sonstige'?t0:c?c.t:'';if(!t)return null;const N=s=>String(s).toLowerCase().replace(/^(vorne|hinten)\s+/,'').replace(/[^a-z0-9]/g,''),dr=s=>/\b(out|ausgang)\b/i.test(s)?'o':/\b(in|eingang)\b/i.test(s)?'i':'',num=s=>(String(s).match(/(\d+)\s*$/)||[])[1]||'';
const used=new Set();cables.forEach(k=>[k.a,k.b].forEach(x=>{if(x&&x!==e&&!x.x&&x.i==e.i&&x.c==e.c){const m=uiAlt.get(x);used.add(m||x.p)}}));let b=null,bs=-1;
L.forEach(n=>{if(ptype(n)!=t)return;let s=0;if(N(n)==N(e.p))s+=50;const a=dr(e.p),d=dr(n);if(a&&d)s+=a==d?12:-12;if(num(e.p)&&num(n)==num(e.p))s+=6;if(/poe/i.test(e.p)==/poe/i.test(n))s+=3;if(/^vorne/i.test(e.p)==/^vorne/i.test(n))s+=2;if(!used.has(n))s+=8;s+=20;if(s>bs){bs=s;b=n}});return b}
{const f=epPos;epPos=function(e,occ){let m=null;try{if(!uiAlt.has(e))uiAlt.set(e,uiAltPort(e));m=uiAlt.get(e)}catch(x){}return m?f(Object.assign({},e,{p:m}),occ):f(e,occ)}}
{const f=addPlug;addPlug=function(c,pn,a,b,op,po,e){const m=e&&typeof e=='object'&&uiAlt.get(e);return f(c,m||pn,a,b,op,po,e)}}
{const f=buildCables3D;buildCables3D=function(){uiAlt=new WeakMap();return f()}}
/* HP Elite Mini 800 G9: eigenes 3D-Modell (werkzeug/hpmini.py), Buchsen nach Foto vermessen. Entfällt von selbst, sobald die Bibliothek ein eigenes Modell mitbringt */
const HPM='HP Elite Mini 800 G9';if(!BDM[HPM]&&lib0.some(f=>f.name==HPM)){BDM[HPM]='models/3d/lud-hp-elite-mini-800-g9.json';BPP[HPM]={};
[['DP Out 1',.0794,.667,'r',16.4,5.6],['DP Out 2',.2068,.667,'r',16.4,5.6],['HDMI Out',.325,.66,'h',15,6],['USB 1',.4344,.641,'r',13.5,6],['USB 2',.4344,.394,'r',13.5,6],['DP Out 3',.5966,.531,'r',16.4,5.6],['Micro HDMI',.663,.171,'h',6.8,3],['Mini DP 1',.7309,.153,'r',8.3,5.4],['Mini DP 2',.8035,.153,'r',8.3,5.4],['Mini DP 3',.8768,.153,'r',8.3,5.4],['USB 3',.7563,.665,'r',13.5,6],['LAN',.8513,.731,'j',13.8,10],['Strom',.94,.607,'k',7.8,7.8],
['Vorne USB-C',.415,.782,'r',9.6,3.6,'f'],['Vorne USB-A 1',.528,.782,'r',13.5,6,'f'],['Vorne USB-A 2',.652,.782,'r',13.5,6,'f'],['Vorne Kopfhörer',.751,.782,'k',5.3,5.3,'f']].forEach(([n,...q])=>BPP[HPM][n]=q)}
/* Eigene Punkte auf die nächste gleichartige Buchse einrasten; fehlt der Punkt oder liegt er daneben, gilt die Buchse mit gleichem Namen */
function uiSnapHp(){const f=lib0.find(f=>f.name==HPM);if(!f||DMI[f.id]||!/lud-hp/.test(BDM[HPM]||''))return;if(!racks.some(r=>(r.items||[]).some(i=>(i.cvs||[]).some(c=>c.d==f.id))))return;const B=BPP[HPM],P=PPOS[f.id]=PPOS[f.id]||{},ty=n=>/kopfh|klinke|headset|audio/i.test(n)?'Audio':ptype(n);
portsOf(f).forEach(({n})=>{const sd=/^vorne/i.test(n)?'f':'b',L=Object.keys(B).filter(k=>ty(k)==ty(n)&&(B[k][5]||'b')==sd),u=P[n];if(!L.length)return;const ds=k=>Math.hypot((B[k][0]-u.u)*177,(B[k][1]-u.v)*34);let k=null;if(u&&u.s==sd){k=L.reduce((a,b)=>ds(b)<ds(a)?b:a);if(ds(k)>9)k=null}
k=k||(L.includes(n)?n:L[Math.max(0,Math.min(L.length,+(n.match(/(\d+)\s*$/)||[0,1])[1])-1)]);const q=B[k];if(!u||u.s!=sd||u.u!=q[0]||u.v!=q[1])P[n]={s:sd,u:q[0],v:q[1]}})}
{const f=buildCables3D;buildCables3D=function(){try{uiSnapHp()}catch(e){console.warn(e)}return f()}}
