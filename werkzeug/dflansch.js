/* ===== D-Flansch-Blenden: Neutrik-Einbaubuchsen =====
   Eigene 3D-Körper, Flansch 26 x 31 mm, Loch 24 mm. Schlüssel ohne Zusatz = schwarz, ".n" = nickel; die bisherigen Schlüssel gelten weiter.
   n Name, pn Typ, p/r Anschluss vorne/hinten, s Kürzel, c Farbe im Raster, g Gruppe, ni nickelfarbenes Gehäuse, v/h Steckebene vorne/hinten in mm ab Flanschrückseite, k Kabelstecker [vorne, hinten] */
const dB=k=>String(k||'').split('.')[0];
{const A='Audio',V='Video',D='Netzwerk und USB',L='Glasfaser',P='Strom und Lautsprecher',N={},two=(k,o,b,n)=>{N[k]={...o,n:o.n+', schwarz',pn:b};if(n)N[k+'.n']={...o,n:o.n+', nickel',pn:n,ni:1}};
two('xlrf',{n:'XLR-Buchse 3-pol',p:'XLR',r:'XLR',s:'XLR f',c:'#4b5563',g:A,v:2,h:24,k:['xlr','xlr']},'NC3FD-L-B-1','NC3FD-L-1');
two('xlrm',{n:'XLR-Stecker 3-pol',p:'XLR m',r:'XLR m',s:'XLR m',c:'#64748b',g:A,v:2,h:24,k:['xlr','xlr']},'NC3MD-L-B-1','NC3MD-L-1');
two('xlr5f',{n:'XLR-Buchse 5-pol',p:'XLR 5-pol',r:'XLR 5-pol',s:'XLR5 f',c:'#57534e',g:A,v:2,h:24,k:['xlr','xlr']},'NC5FD-L-B-1','NC5FD-L-1');
two('xlr5m',{n:'XLR-Stecker 5-pol',p:'XLR 5-pol m',r:'XLR 5-pol m',s:'XLR5 m',c:'#78716c',g:A,v:2,h:24,k:['xlr','xlr']},'NC5MD-L-B-1','NC5MD-L-1');
N.xlrd={n:'XLR-Durchführung Buchse → Stecker, nickel',pn:'NA3FDM',p:'XLR',r:'XLR m',s:'XLR ⇄',c:'#6b7280',g:A,ni:1,v:2,h:27,k:['xlr','xlr']};
N.combo={n:'Combo XLR-Buchse und Klinke 6,3 mm',pn:'NCJ6FI-S',p:'XLR Combo',r:'XLR Combo',s:'Combo',c:'#3f3f46',g:A,v:2,h:24,k:['xlr','gen']};
two('jack',{n:'Klinkenbuchse 6,3 mm, verriegelbar',p:'Klinke',r:'Klinke',s:'Klinke',c:'#9f1239',g:A,v:3,h:24,k:['jack','gen']},'NJ3FP6C-BAG','NJ3FP6C');
N.cinch={n:'Cinch-Buchse, weißer Ring, schwarz',pn:'NF2D-B-9',p:'Cinch',r:'Cinch',s:'Cinch',c:'#a16207',g:A,v:5,h:18,k:['gen','gen']};
two('bnc',{n:'BNC/SDI-Durchführung 75 Ω, isoliert',p:'SDI',r:'SDI',s:'SDI',c:'#15803d',g:V,v:-7,h:22,k:['bnc','bnc']},'NBB75DFIB','NBB75DFI');
N.bncx={n:'BNC-Durchführung UHD 4K/8K, geerdet, schwarz',pn:'NBB75DFGXB',p:'SDI',r:'SDI',s:'SDI X',c:'#166534',g:V,uhd:1,v:-7,h:22,k:['bnc','bnc']};
N['bncx.n']={...N.bncx,n:'BNC-Durchführung UHD 4K/8K, isoliert, Antraloy',pn:'NBB75DFIX',ni:1};
two('hdmi',{n:'HDMI-Durchführung',p:'HDMI',r:'HDMI',s:'HDMI',c:'#993366',g:V,v:1.5,h:27,k:['hdmi','hdmi']},'NAHDMI-W-B','NAHDMI-W');
two('rj45',{n:'etherCON RJ45-Durchführung CAT6A',p:'RJ45',r:'RJ45',s:'RJ45',c:'#b45309',g:D,v:-1,h:27,k:['rj45','rj45']},'NE8FDX-P6-B','NE8FDX-P6');
two('cat5',{n:'etherCON RJ45-Durchführung CAT5e',p:'RJ45',r:'RJ45',s:'CAT5e',c:'#92400e',g:D,v:-1,h:27,k:['rj45','rj45']},'NE8FDP-B','NE8FDP');
const U={r:'USB-B',p:'USB-A',g:D,v:1.5,h:24,c:'#475569'};
two('usb',{...U,n:'USB 2.0, A vorne / B hinten',s:'USB2',k:['usba','usbb']},'NAUSB-W-B','NAUSB-W');two('usb3',{...U,n:'USB 3.0, A vorne / B hinten',s:'USB3',u3:1,k:['usba','usbb']},'NAUSB3-B','NAUSB3');
two('usbb',{...U,n:'USB 3.0, B vorne / A hinten',p:'USB-B',r:'USB-A',s:'USB3 B',u3:1,k:['usbb','usba']},'NAUSB3-B','NAUSB3');
N.lwl={n:'opticalCON DUO, hinten LC-Duplex',pn:'NO2-4FDW-A',p:'Glasfaser opticalCON',r:'Glasfaser LC',s:'LWL 2',c:'#1d4ed8',g:L,fo:2,v:2,h:27,k:['lc','lc']};
N.lwl4={n:'opticalCON QUAD, hinten 2× LC-Duplex',pn:'NO4FDW-A',p:'Glasfaser opticalCON QUAD',r:'Glasfaser LC QUAD',s:'LWL 4',c:'#1e40af',g:L,fo:4,v:2,h:27,k:['lc','lc']};
N.spk={n:'speakON 4-pol',pn:'NL4MPXX',p:'speakON',r:'speakON',s:'speakON',c:'#0f766e',g:P,v:2,h:27,k:['gen','gen']};
N.pcin={n:'powerCON 20 A Eingang, blau',pn:'NAC3MPXXA',p:'Strom powerCON In',r:'Strom powerCON In',s:'pC In',c:'#2563eb',g:P,v:2,h:27,k:['gen','gen']};
N.pcout={n:'powerCON 20 A Ausgang, grau',pn:'NAC3MPXXB',p:'Strom powerCON Out',r:'Strom powerCON Out',s:'pC Out',c:'#6b7280',g:P,v:2,h:27,k:['gen','gen']};
N.true1={n:'powerCON TRUE1 TOP Eingang',pn:'NAC3MPX-TOP',p:'Strom TRUE1 In',r:'Strom TRUE1 In',s:'TRUE1',c:'#a16207',g:P,v:2,h:27,k:['gen','gen']};
N.blind={n:'Blindplatte, schwarz',pn:'DBA-BL',p:'',r:'',s:'–',c:'#111',g:'Abdeckung',v:2,h:0};
for(const k in DINS)delete DINS[k];Object.assign(DINS,N)}
/* Steckebene und Kabelstecker für die 3D-Kabel (Aufruf aus epPos und endKind) */
function dPr(k,vorn){const t=DINS[k];return t?(vorn?3+t.v:t.h):vorn?3:27}
function dStk(k,pn){const t=DINS[k];return t&&t.k?t.k[/^hinten/i.test(pn||'')?1:0]:null}
const DIM={},DIG={};
function dMat(n){if(DIM[n])return DIM[n];const[c,m,r]={blk:[0x1d1e21,.5,.36],nik:[0xb4b8bd,.5,.3],ins:[0x131315,.05,.55],in2:[0x2b2c30,.1,.5],dark:[0x050506,0,.95],gold:[0xd2aa46,.6,.3],silv:[0xc3c7cc,.55,.3],wht:[0xecebe4,0,.5],red:[0xb5161c,.05,.4],blue:[0x1f56c4,.05,.45],usb3:[0x1c6fd0,.05,.45],gry:[0x9da1a6,.05,.5],yel:[0xe0ae12,.05,.45],cu:[0xb98a3a,.55,.35],lcb:[0x2b66c9,.05,.5]}[n];return DIM[n]=new THREE.MeshStandardMaterial({color:c,metalness:m,roughness:r,side:THREE.DoubleSide})}
function dBau(key){const t=DINS[key],b=dB(key),R=new THREE.Group(),SG=LOW?20:36,H=t.ni?'nik':'blk',
add=(g,m)=>{const o=new THREE.Mesh(g,dMat(m));R.add(o);return o},
/* Drehkörper um die Steckachse: Punkte [Radius, z] */
dr=(p,m,x,y,s)=>{const g=new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(q[0],q[1])),s||SG);g.rotateX(Math.PI/2);const o=add(g,m);o.position.set(x||0,y||0,0);return o},
bx=(w,h,z0,z1,x,y,m)=>{const o=add(new THREE.BoxGeometry(w,h,z1-z0),m);o.position.set(x,y,(z0+z1)/2);return o},
ring=(a,i,z0,z1,m,x,y,s)=>dr([[i,z0],[a,z0],[a,z1],[i,z1],[i,z0]],m,x,y,s),
stab=(r,z0,z1,m,x,y,sp)=>dr([[0,z0],[r,z0],[r,z1-(sp||0)],[r*(sp?.5:1),z1],[0,z1]],m,x,y,12),
sch=(z,r,m,x,y,s)=>dr([[0,z],[r,z]],m,x,y,s),
ex=(S,z0,z1,m,bev)=>{const q=bev||0,g=new THREE.ExtrudeGeometry(S,{depth:z1-z0-2*q,bevelEnabled:!!q,bevelSize:q,bevelThickness:q,bevelSegments:2,curveSegments:LOW?8:14});const o=add(g,m);o.position.z=z0+q;return o},
rr=(w,h,r,x,y)=>{const s=new THREE.Shape(),a=(x||0)-w/2,c=(y||0)-h/2;s.moveTo(a+r,c);s.lineTo(a+w-r,c);s.absarc(a+w-r,c+r,r,-Math.PI/2,0);s.lineTo(a+w,c+h-r);s.absarc(a+w-r,c+h-r,r,0,Math.PI/2);s.lineTo(a+r,c+h);s.absarc(a+r,c+h-r,r,Math.PI/2,Math.PI);s.lineTo(a,c+r);s.absarc(a+r,c+r,r,Math.PI,1.5*Math.PI);return s},
kr=(r,x,y)=>{const p=new THREE.Path();p.absarc(x||0,y||0,r,0,2*Math.PI,true);return p},
poly=p=>{const s=new THREE.Shape();p.forEach((q,i)=>i?s.lineTo(q[0],q[1]):s.moveTo(q[0],q[1]));s.closePath();return s},
rund=(r)=>{const s=new THREE.Shape();s.absarc(0,0,r,0,2*Math.PI);return s};
/* Flansch mit zwei Senkkopfschrauben oben links und unten rechts */
const FL=(r,z)=>{const s=rr(25.4,30.4,2.2);if(r)s.holes.push(kr(r+.3));[[-9.5,12],[9.5,-12]].forEach(([x,y])=>s.holes.push(kr(2.1,x,y)));ex(s,0,z||2.2,H,.3);[[-9.5,12],[9.5,-12]].forEach(([x,y])=>{dr([[0,(z||2.2)+.25],[1.5,(z||2.2)+.15],[2.5,(z||2.2)-.25],[2.7,(z||2.2)-.7]],H=='nik'?'silv':'in2',x,y,18);[0,1].forEach(q=>bx(q?.55:2.6,q?2.6:.55,(z||2.2),(z||2.2)+.3,x,y,'dark'))})},
topf=(r,t0,m,mb)=>{dr([[r,2],[r,-t0]],m);sch(-t0,r,mb||'dark')},
body=(r,l,m)=>dr([[0,-l],[r-.6,-l],[r,-l+.6],[r,0]],m||'in2'),
taste=()=>{const o=ex(rr(8.8,3,.7,0,12.3),1.6,3.9,t.ni?'silv':'in2',.3);return o},
/* Kontaktlagen von vorne: 3-pol mit 1 und 2 oben und 3 unten; 5-pol mit Lücke oben. Stiftseite gespiegelt, das Bild bleibt gleich */
pole=n=>n==5?[150,210,270,330,30].map(a=>[5*Math.cos(a*Math.PI/180),5*Math.sin(a*Math.PI/180)]):[[-4.2,1.9],[4.2,1.9],[0,-4.3]],
fahnen=(n,l)=>{for(let i=0;i<n;i++){const a=(i/n)*2*Math.PI+.5;bx(1.8,.6,-l-5,-l,5.5*Math.cos(a),5.5*Math.sin(a),'cu')}};
const rj=(z0,z1,f)=>{/* RJ45-Buchse, Rastnase unten; f = Blickrichtung */const s=rr(15.4,13.4,.6,0,.2);s.holes.push(new THREE.Path(poly([[-5.9,5.6],[5.9,5.6],[5.9,-3.6],[3.1,-3.6],[3.1,-5],[1.9,-5],[1.9,-6],[-1.9,-6],[-1.9,-5],[-3.1,-5],[-3.1,-3.6],[-5.9,-3.6]]).getPoints()));ex(s,Math.min(z0,z1),Math.max(z0,z1),b=='rj45'?'silv':'in2');bx(12,12,z0-f*9.2,z0-f*9,0,0,'dark');for(let i=0;i<8;i++){const o=bx(.45,.35,z0-f*8-(f>0?0:0),z0-f*8+7,-3.57+i*1.02,f>0?4.1:4.1,'gold');o.position.z=z0-f*5;o.rotation.x=f*.35}},
hd=(z,f)=>{const P=poly([[-7.6,2.9],[7.6,2.9],[7.6,-.6],[5.6,-2.9],[-5.6,-2.9],[-7.6,-.6]]),I=poly([[-7.05,2.35],[7.05,2.35],[7.05,-.4],[5.3,-2.35],[-5.3,-2.35],[-7.05,-.4]]);P.holes.push(new THREE.Path(I.getPoints()));ex(P,f>0?z-9:z,f>0?z:z+9,'silv');bx(14,4.6,z-f*8-.1,z-f*8+.1,0,0,'dark');bx(10.6,1,Math.min(z-f*8,z-f*.8),Math.max(z-f*8,z-f*.8),0,.35,'ins');for(let i=0;i<9;i++)bx(.5,.1,Math.min(z-f*6,z-f*1.2),Math.max(z-f*6,z-f*1.2),-4+i,-.2,'gold')},
ua=(z,f)=>{const P=rr(13.1,5.8,.4);P.holes.push(new THREE.Path(rr(12.3,5,.3).getPoints()));ex(P,f>0?z-10:z,f>0?z:z+10,'silv');bx(12.3,5,z-f*9-.1,z-f*9+.1,0,0,'dark');bx(11,1.9,Math.min(z-f*9,z-f*.9),Math.max(z-f*9,z-f*.9),0,1.1,t.u3?'usb3':'wht');for(let i=0;i<4;i++)bx(1,.1,Math.min(z-f*8,z-f*1.5),Math.max(z-f*8,z-f*1.5),-3.5+i*2.33,.1,'gold')},
ub=(z,f)=>{const o=t.u3?[[-4.2,-4.6],[4.2,-4.6],[4.2,2.2],[3,3.6],[3,6.4],[-3,6.4],[-3,3.6],[-4.2,2.2]]:[[-4.2,-3.9],[4.2,-3.9],[4.2,2.1],[2.5,3.9],[-2.5,3.9],[-4.2,2.1]],P=poly(o.map(([x,y])=>[x*1.13,y*1.1])),I=poly(o);P.holes.push(new THREE.Path(I.getPoints()));ex(P,f>0?z-10:z,f>0?z:z+10,'silv');bx(8.2,t.u3?11:7.6,z-f*9-.1,z-f*9+.1,0,t.u3?.8:0,'dark');bx(5.4,3,Math.min(z-f*9,z-f*.9),Math.max(z-f*9,z-f*.9),0,-1.1,t.u3?'usb3':'wht');if(t.u3)bx(3.6,1.1,Math.min(z-f*9,z-f*.9),Math.max(z-f*9,z-f*.9),0,4.8,'usb3')},
bn=(z,f)=>{/* BNC-Buchse: Hülse, zwei Bajonettnasen, weißer Isolator, Kontakt */const a=f>0?z-11:z,c=f>0?z:z+11,q=f>0?1:-1;dr([[3.9,z],[4.5,z-q*.3],[4.8,z-q*.9],[4.8,z-q*11]],t.uhd&&!t.ni?'silv':'silv');dr([[3.9,z],[3.9,z-q*8]],t.uhd?'gold':'silv');ring(5.6,4.7,Math.min(z-q*9,z-q*11),Math.max(z-q*9,z-q*11),'silv');[-1,1].forEach(s=>{const g=new THREE.CylinderGeometry(.95,.95,1.5,12);g.rotateZ(Math.PI/2);const o=add(g,'silv');o.position.set(s*5.4,0,z-q*3.4)});dr([[0,z-q*5],[2.4,z-q*5],[2.4,z-q*1.6],[1.1,z-q*1.6],[1.1,z-q*5]],'wht');ring(1.05,.6,Math.min(z-q*6,z-q*1.5),Math.max(z-q*6,z-q*1.5),'gold',0,0,14);sch(z-q*7.9,3.9,'dark')},
lc=(z,x,y,f)=>{[-3.12,3.12].forEach(d=>{const s=rr(6,7.6,.5,x+d,y);s.holes.push(new THREE.Path(rr(4.6,4.8,.3,x+d,y-.6).getPoints()));ex(s,f>0?z-8:z,f>0?z:z+8,'lcb');bx(4.6,4.8,z-f*7-.1,z-f*7+.1,x+d,y-.6,'dark');dr([[0,z-f*1.2],[.9,z-f*1.2],[1.05,z-f*7]],'wht',x+d,y-.6,12)})};
/* schmale Tasche für Kabelnasen in Stromsteckern */
switch(b){
case'xlrf':case'xlr5f':case'xlrd':case'combo':{const n=b=='xlr5f'?5:3,co=b=='combo',Q=co?[[-5.9,2.4],[5.9,2.4],[0,-6.5]]:pole(n);FL(9.7);topf(9.7,8,H);const s=rund(8.15);Q.forEach(p=>s.holes.push(kr(co?1.15:n==5?1.15:1.45,p[0],p[1])));if(co)s.holes.push(kr(3.35));ex(s,-8,1.5,'ins',.15);Q.forEach(p=>{const r=co?1.15:n==5?1.15:1.45;ring(r,r-.35,-7,.9,t.ni&&b!='xlrd'?'silv':'gold',p[0],p[1],14);sch(-3.5,r,'dark',p[0],p[1],14)});
if(co){ring(3.35,3,-7,1.2,'silv',0,0,24);sch(-6,3.35,'dark',0,0,24)}bx(2.2,1.5,-6,1.75,0,7.5,'dark');/* Führungsnut */
taste();body(11.6,20);if(b=='xlrd'){dr([[9.4,-20],[9.9,-20],[9.9,-27],[9.1,-27],[9.1,-16]],H);sch(-16.5,9.1,'dark');pole(3).forEach(p=>dr([[0,-26],[.8,-26],[1.2,-25],[1.2,-16]],'gold',p[0],p[1],12))}else fahnen(n,20);break}
case'xlrm':case'xlr5m':{const n=b=='xlr5m'?5:3;FL(9.3);dr([[9.3,2],[9.3,3],[10.1,3],[10.5,2.6],[10.5,2]],H);topf(9.3,12.5,H,'ins');ex(rund(9.2),-13,-12,'ins');pole(n).forEach(p=>dr([[0,.2],[.7,.1],[n==5?1:1.2,-1],[n==5?1:1.2,-12]],t.ni?'silv':'gold',p[0],p[1],14));bx(2,1.3,-12,-1,0,8.6,H);body(11.6,20);fahnen(n,20);break}
case'jack':{FL(9.9);ex((()=>{const s=rund(9.9);s.holes.push(kr(3.35));return s})(),-2,1.9,'ins',.2);dr([[3.3,-12],[3.3,1.9],[3.6,2.5],[5,2.5],[5.3,1.9]],'silv');sch(-9,3.3,'dark');ex(rr(6.4,4,.8,0,11.6),1.6,4.4,'red',.4);[-1.2,0,1.2].forEach(d=>bx(5,.35,4.35,4.6,0,11.6+d,'dark'));body(11.6,20);fahnen(3,20);break}
case'cinch':{FL(6.6);dr([[6.5,0],[6.5,2.7],[6.1,3.1],[4.2,3.1],[4.2,0]],'wht');dr([[3.2,-4],[3.2,10.6],[3.5,11],[4,11],[4.2,10.6],[4.2,3]],'gold');dr([[0,4],[3.1,4],[3.1,9.6],[1.6,9.8],[1.6,4]],'wht');sch(5,1.6,'dark');body(7.2,8);fahnen(2,10);stab(4,-12,-8,'silv');break}
case'bnc':case'bncx':{FL(10);dr([[10,2],[10,-8.5]],H);dr([[10,-8.5],[5.2,-8.5]],'ins');dr([[10.05,1.9],[10.7,2.35],[11.1,2.2]],H);if(!/FG/.test(t.pn))ring(6.5,5.4,-8.5,-7.9,'gry');bn(1.4,1);body(11.6,12);bn(-23,-1);ring(6.4,4.6,-14.5,-12,'silv',0,0,6);break}
case'hdmi':{FL(11);dr([[11,2],[11,-1.4]],H);const s=rund(10.9);s.holes.push(new THREE.Path(poly([[-7.6,2.9],[7.6,2.9],[7.6,-.6],[5.6,-2.9],[-5.6,-2.9],[-7.6,-.6]]).getPoints()));ex(s,-2.5,-.6,'ins');ring(11,10.2,-1,1.2,'in2');hd(1,1);body(11.6,18);bx(18,9.6,-22,-18,0,0,'silv');hd(-27,-1);break}
case'usb':case'usb3':case'usbb':{FL(11);dr([[11,2],[11,-1.4]],H);const vb=b=='usbb',s=rund(10.9);s.holes.push(new THREE.Path(vb?rr(9.4,12.4,.3,0,1).getPoints():rr(13.1,5.8,.3).getPoints()));ex(s,-2.5,-.6,'ins');ring(11,10.2,-1,1.2,'in2');body(11.6,16);if(vb){ub(1,1);ua(-24,-1)}else{ua(1,1);ub(-24,-1)}break}
case'rj45':case'cat5':{FL(10.6);dr([[10.6,2],[10.6,-4]],H);dr([[10.6,2],[10.6,2.7],[11.3,2.7],[11.6,2.2]],H);{const s=rund(10.5);s.holes.push(new THREE.Path(rr(15.2,13.2,.5,0,.2).getPoints()));ex(s,-5,-3.6,'ins')}rj(-1.6,-13,1);taste();body(11.6,16);rj(-27,-16,-1);break}
case'lwl':case'lwl4':{FL(10.7);dr([[10.7,2],[10.7,3.2],[11.4,3.2],[11.8,2.2]],'blue');dr([[10.7,2],[10.7,-6]],H);sch(-6,10.7,'ins');ring(8.6,7.7,-6,-.4,'silv');const Y=t.fo==4?[2.7,-2.7]:[0];ex((()=>{const s=rund(7.6);Y.forEach(y=>[-2.9,2.9].forEach(x=>s.holes.push(new THREE.Path(rr(4,4,.5,x,y).getPoints()))));return s})(),-6,-1.6,'in2',.15);Y.forEach(y=>[-2.9,2.9].forEach(x=>{dr([[0,-2.6],[.85,-2.6],[1.1,-3],[1.1,-5.8]],'wht',x,y,12);ring(1.7,1.15,-5.8,-3,'silv',x,y,14)}));bx(2.2,1.2,-6,-.6,0,9.5,H);body(11.6,18);Y.forEach(y=>lc(-27,0,t.fo==4?y*1.5:0,-1));break}
case'spk':case'pcin':case'pcout':case'true1':{const sp=b=='spk',tr=b=='true1',col=sp?'in2':tr?'yel':b=='pcin'?'blue':'gry';FL(11.1);topf(11.1,13,'ins');ring(11.1,10.4,-1,1.4,sp?'silv':col);
dr([[6.9,-13],[6.9,-.2],[6.5,.3],[0,.3]],col);/* Kern mit Kontaktschlitzen */
(sp?[45,135,225,315]:tr?[90,210,330]:[30,150,270]).forEach((a,i)=>{const g=new THREE.Group(),w=a*Math.PI/180,o=bx(sp?1.5:4.4,sp?3.2:1.4,-4,.5,5*Math.cos(w)*(sp?1.18:.8),5*Math.sin(w)*(sp?1.18:.8),'dark');o.rotation.z=w+(sp?0:Math.PI/2);const q=bx(sp?.5:3.4,sp?2.2:.5,-4,.55,5*Math.cos(w)*(sp?1.18:.8),5*Math.sin(w)*(sp?1.18:.8),'silv');q.rotation.z=o.rotation.z});
/* Führungsnuten außen */[90,sp?270:200].forEach((a,i)=>{const w=a*Math.PI/180,o=bx(1.6,i?3:4,-12,1.5,10.6*Math.cos(w),10.6*Math.sin(w),'dark');o.rotation.z=w});bx(4.2,2.2,1.9,2.9,0,12.6,sp?'in2':'silv');body(11.6,18);[[-5,4],[5,4],[-5,-4],[5,-4]].slice(0,sp?4:3).forEach(([x,y])=>bx(4.8,.7,-27,-18,x,y,'cu'));break}
default:FL(0);ex(rr(20,25,1.5),2,2.4,H)}
const out=plugMerge(R);R.traverse(o=>o.geometry&&o.geometry.dispose());return out}
/* Schrift auf der Entriegelung */
function dPush(){if(DIG.push)return DIG.push;const c=document.createElement('canvas');c.width=160;c.height=44;const x=c.getContext('2d');x.fillStyle='#e6e6e6';x.font='700 34px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('PUSH',80,23);const t=new THREE.CanvasTexture(c);return DIG.push=[new THREE.PlaneGeometry(6.6,1.8),[new THREE.MeshBasicMaterial({map:t,transparent:true,color:0xffffff}),new THREE.MeshBasicMaterial({map:t,transparent:true,color:0x1a1a1a})]]}
dInsObj=function(k){const G=new THREE.Group(),t=DINS[k];if(!t)return G;const q=k+(LOW?'|l':'');(DIG[q]=DIG[q]||dBau(k)).forEach(([g,m])=>{const o=new THREE.Mesh(g,m);o.userData.dmk=1;G.add(o)});
if(/^(xlrf|xlr5f|xlrd|combo|rj45|cat5)$/.test(dB(k))){const P=dPush(),o=new THREE.Mesh(P[0],P[1][t.ni?1:0]);o.position.set(0,12.3,3.95);o.userData.dmk=1;G.add(o)}return G};
/* Auswahl im Einstellungsbereich: nach Gruppen, mit Typnummer; Farbe aller Einsätze auf einmal umstellbar */
dPanel=function(it,f){const D=DPANEL(f),ins=dIns(it),cnt={};ins.forEach(k=>{const t=DINS[k];if(t&&t.pn)cnt[t.pn]=(cnt[t.pn]||0)+1});const per=Math.ceil(D.n/D.rows),grp={};Object.entries(DINS).forEach(([k,t])=>(grp[t.g]=grp[t.g]||[]).push([k,t]));if(dCur&&!DINS[dCur])dCur='bnc';
return `<div style="margin-top:8px;padding:8px;border:1px solid var(--bd);border-radius:6px"><b style="font-size:12px">D-Flansch-Buchsen (Neutrik): ${D.n} Ausschnitte</b>
<label style="margin-top:6px">Buchse zum Setzen<select data-dsel>${Object.entries(grp).map(([g,L])=>`<optgroup label="${esc(g)}">${L.map(([k,t])=>`<option value="${k}"${k==dCur?' selected':''}>${esc(t.n)} · ${t.pn}</option>`).join('')}</optgroup>`).join('')}<option value=""${dCur==''?' selected':''}>leer (offener Ausschnitt)</option></select></label>
<div style="display:grid;grid-template-columns:repeat(${Math.min(per,8)},minmax(0,1fr));gap:2px;margin-top:6px">${ins.map((k,i)=>{const t=DINS[k];return`<button data-dh="${i}" title="Loch ${i+1}: ${esc(t?t.n+' ('+t.pn+')':'leer')}" style="padding:3px 0;font-size:9px;letter-spacing:-.2px;line-height:1.2;background:${t?t.c:'transparent'};color:${t?'#fff':'inherit'};border:1px solid ${t?(t.ni?'#d4d7db':'transparent'):'var(--bd)'};border-radius:3px;min-width:0;overflow:hidden"><b>${i+1}</b><br>${esc(t?t.s:'○')}</button>`}).join('')}</div>
<div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap"><button data-dall="1">Alle Ausschnitte damit belegen</button><button data-dfin="">Alle schwarz</button><button data-dfin=".n">Alle nickel</button></div>
<div style="font-size:11px;opacity:.8;margin-top:6px">${Object.keys(cnt).length?'<b>Stückliste:</b> '+Object.entries(cnt).map(([p,n])=>n+'× '+p).join(' · '):'Noch keine Buchsen gesetzt.'}<br>Buchse wählen und auf die Ausschnitte tippen. Jede bringt einen Anschluss vorne und hinten mit.</div></div>`};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-dfin]');if(!b)return;const it=items.find(i=>i.id==si);if(!it||!DPANEL(def(it.def)))return;it.dins=dIns(it).map(k=>{const n=dB(k)+b.dataset.dfin;return k&&DINS[n]?n:k});if(dCur&&DINS[dB(dCur)+b.dataset.dfin])dCur=dB(dCur)+b.dataset.dfin;upd()});
/* Blende als gelochte Platte: 24-mm-Ausschnitte, damit man in die Buchsen hineinsieht; leere Ausschnitte sind wirklich offen */
drawDPanel=function(it,f,y,h,fz,X,pw,bm){const r=it.s=='r'?-1:1,ins=dIns(it),Hs=dHoles(f),G=new THREE.Group(),P=new THREE.Group(),s=new THREE.Shape(),a=pw/2,b=h/2,kr=(R,x,y)=>{const p=new THREE.Path();p.absarc(x,y,R,0,2*Math.PI,true);return p};
s.moveTo(-a,-b);s.lineTo(a,-b);s.lineTo(a,b);s.lineTo(-a,b);s.closePath();[-1,1].forEach(q=>[-1,1].forEach(v=>{const p=new THREE.Path(),cx=q*(a-8.7),cy=v*(b-6);p.absellipse(cx,cy,5,3.3,0,2*Math.PI,true,0);s.holes.push(p)}));
Hs.forEach(([x,yy],i)=>{if(dB(ins[i])!='blind')s.holes.push(kr(12,x,yy));if(!ins[i]){s.holes.push(kr(1.6,x-9.5,yy+12));s.holes.push(kr(1.6,x+9.5,yy-12))}});
const g0=new THREE.ExtrudeGeometry(s,{depth:3,bevelEnabled:false,curveSegments:LOW?8:12}),m=new THREE.MeshStandardMaterial({color:0x17191c,roughness:.5,metalness:.3,side:THREE.DoubleSide,emissive:bm&&bm.emissive?bm.emissive.clone():new THREE.Color(0)}),o=new THREE.Mesh(g0,m);o.position.z=-3;P.add(o);
ins.forEach((k,i)=>{if(!k||!Hs[i])return;const q=dInsObj(k);q.position.set(Hs[i][0],Hs[i][1],0);P.add(q)});P.scale.setScalar(K);P.position.set(X*K,y*K,r*(fz+3)*K);P.rotation.y=r<0?Math.PI:0;G.add(P);g.add(G)};
