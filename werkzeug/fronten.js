/* ===== Blackmagic: Fronten mit Foto als 3D =====
   Je Gerät eine Liste der Bauteile, im Produktfoto vermessen (Bildpunkte bei Bildbreite R). Die Teile werden aus der Front herausgearbeitet
   und behalten die Oberfläche des Fotos, damit Beschriftung, Farben und Beleuchtung stimmen.
   k Taste, s kleine schwarze Taste, l Display, d Drehrad, w flaches Drehrad, x XLR, j Klinke, r Schacht mit Rahmen, v Schlitz, p CFast-Schacht, f Klappe, b Gehäuseblock */
const BMF=(()=>{const T={},g=(t,x,y,w,h,nx,ny,dx,dy)=>{const L=[];for(let r=0;r<(ny||1);r++)for(let c=0;c<(nx||1);c++)L.push([t,x+c*(dx||0),y+r*(dy||0),w,h]);return L},
bz=(R,H)=>[['b',R*.0528,0,R*.8946,H]],put=(names,R,H,...p)=>names.split(' ').forEach(n=>T[n]={R,H,p:[].concat(...p)});
const hub1=[...g('k',535,29,57,58,10,2,64.6,65),...g('k',1222,29,57,58,2,2,65,65),['l',1398,21,189,141],['d',1705,91,70],...g('s',1815,21,39,38,1,3,0,53)];
put('blackmagic-videohub-20x20-12g blackmagic-videohub-10x10-12g',2000,184,bz(2000,184),hub1);
put('blackmagic-videohub-40x40-12g',2000,367,bz(2000,367),g('k',597,55,57,58,5,4,64.3,64.5),g('k',962,55,58,58,1,4,0,64.5),[['l',1069,55,456,255],['d',1672,179,97]],g('s',1815,112,39,38,1,3,0,52));
const mid=(y0,y1,R,H)=>[['b',R*.0528,0,R*.8946,H,1.5],['b',R*.0528,y0,R*.8946,y1-y0,3.5]],hub4=o=>[...g('k',474,190+o,47,47,5,4,51.4,51.5),...g('k',765,190+o,48,47,1,4,0,51.5),['l',851,189+o,365,204],['d',1333,288+o,77],...g('s',1447,235+o,31,31,1,3,0,41.5)];
put('blackmagic-videohub-80x80-12g',1594,585,mid(144,439,1594,585),hub4(0));put('blackmagic-videohub-120x120-12g',1594,880,mid(295,587,1594,880),hub4(150));
put('blackmagic-smart-videohub-cleanswitch-12x12',2000,183,bz(2000,183),g('k',904,22,52,38,4,3,64,50),g('k',1171,22,53,38,2,3,64,50),[['l',1326,19,194,143],['d',1597,90,38]]);
put('blackmagic-videohub-master-control-pro',2000,184,bz(2000,184),g('k',205,28,60,60,18,2,66.6,66.5),[['l',1511,20,191,142],['w',1814,90,71]]);
put('blackmagic-videohub-smart-control-pro',2000,184,bz(2000,184),g('k',205,28,60,60,24,2,66.5,66.5));
put('blackmagic-hyperdeck-studio-hd-pro blackmagic-hyperdeck-studio-4k-pro',2000,184,bz(2000,184),g('s',137,26,29,28,1,2,0,39),[['j',151,135,19],['r',202,34,361,117],['r',609,34,362,117]],g('k',1027,33,43,43,4,2,74.7,74),g('s',1320,31,56,30,1,3,0,46),[['l',1413,19,194,144]],g('s',1633,31,28,30,1,3,0,46),[['d',1759,91,70]]);
put('blackmagic-atem-2-me-constellation-4k blackmagic-atem-2-me-constellation-hd',1864,171,bz(1864,171),[['x',177,86,42]],g('s',264,18,37,37,2,3,48.5,48.5),g('k',402,27,54,56,10,2,60,60),g('k',1041,27,55,56,1,2,0,60),g('s',1149,18,36,37,4,3,48.5,48.5),[['l',1381,17,179,136],['d',1626,85,37]],g('s',1691,18,36,37,1,3,0,48.5));
const me4=o=>[...g('s',136,52+o,37,37,2,3,48.3,48.6),['x',177,266+o,42],...g('k',268,52+o,55,57,10,4,60.2,60.2),...g('s',912,52+o,36,37,4,3,48.4,48.6),['k',912,233+o,58,57],['k',1035,233+o,58,57],['l',1137,51+o,425,240],['d',1627,169+o,35],...g('s',1691,105+o,36,37,1,3,0,48.6)];
put('blackmagic-atem-4-me-constellation-4k',1864,343,bz(1864,343),me4(0));put('blackmagic-atem-4-me-constellation-4k-plus',1864,687,mid(171,516,1864,687),me4(172));
put('blackmagic-atem-4-me-constellation-hd',1594,293,bz(1594,293),g('s',116,44,32,33,2,3,41.3,41),[['x',152,227,35]],g('k',229,46,47,48,10,4,51.3,51.4),g('s',778,44,31,33,4,3,41.4,41),[['k',780,199,48,49],['k',883,199,49,49],['l',971,44,363,204],['d',1389,145,31]],g('s',1444,90,32,32,1,3,0,41));
put('blackmagic-ultimatte-12-4k',1864,171,bz(1864,171),g('s',1311,20,50,37,2,3,60,47.5),[['l',1458,17,179,136],['d',1692,86,36]]);
put('blackmagic-ultimatte-12-8k',1864,342,bz(1864,342),[['l',1137,51,425,239],['d',1627,169,36]],g('s',1691,104,36,37,1,3,0,48.6));
put('blackmagic-smartview-duo blackmagic-smartscope-duo-4k',960,266,[['l',98,34,353,196],['l',508,34,353,196]]);
put('blackmagic-smartview-4k-g3',960,529,[['b',49,0,862,529]],[['l',134,60,692,388]],g('s',301,457,24,23,13,1,27.9,0));
put('blackmagic-hyperdeck-studio-hd-mini',994,314,[['v',46,67,24,176],['v',113,67,24,176]],g('s',195,36,93,46,2,4,109,64),[['l',460,30,335,252],['d',892,154,65]]);
put('blackmagic-ultimatte-12-hd',994,209,g('s',463,25,61,44,2,3,72.5,57),[['l',640,20,222,167],['d',927,103,44],['f',18,107,91,86]]);
put('blackmagic-hyperdeck-extreme-4k-hdr blackmagic-hyperdeck-extreme-8k-hdr',994,620,[['l',110,85,723,458],['j',61,559,21],['p',885,81,67,212],['p',885,337,67,212]],g('s',41,136,42,33,1,7,0,54.2));
put('blackmagic-hyperdeck-extreme-control',994,620,[['b',10,79,973,265,.8]],g('s',45,109,32,34,9,2,61.2,53),[['l',607,107,346,50]],g('k',674,192,40,41,3,1,85.5,0),g('s',58,277,34,34,2,1,63,0),g('s',197,239,39,25,1,2,0,59),g('s',281,280,29,29,2,1,62,0),g('k',436,275,40,40,2,1,71,0),g('k',64,391,53,53,5,1,86.3,0),g('k',64,505,53,52,6,1,86.3,0),[['d',780,454,130]]);
const mini=[...g('s',187,35,92,68,2,3,105,83),['l',444,27,326,246],['d',864,150,64],['f',25,154,133,125]];put('bmd-2110-3x3g bmd-ultimatte-12-hd-mini',960,302,mini);put('bmd-2110-sdi-hdmi-12g',960,302,[['s',58,101,51,51],['j',84,223,33],['f',146,154,111,118]],g('s',290,34,93,68,1,3,0,83),[['l',447,29,324,244],['d',866,150,66]]);
put('bmd-tm-sdi-hdmi-8k bmd-tm-sdi-dp-8k',960,201,g('s',446,23,61,44,2,3,70,55.5),[['l',618,20,214,159],['d',896,100,42],['f',17,92,88,93]]);
put('bmd-tm-12g-quad bmd-tm-quad-12g bmd-tm-analog-sdi-12g bmd-tm-audio-sdi-12g bmd-tm-hdmi-optical-12g bmd-tm-hdmi-sdi-12g bmd-tm-optical-hdmi-12g bmd-tm-sdi-analog-12g bmd-tm-sdi-audio-12g bmd-tm-sdi-dist-12g bmd-tm-sdi-hdmi-12g',960,302,[['f',26,153,283,124]]);
put('klein-video-assist-7-foto',960,649,[['l',75,74,811,498]]);return T})();
const BMFK=f=>f&&f.m&&f.m.dir&&!(IMG[f.id]&&IMG[f.id].f)&&BMF[f.m.dir.replace(/^models\//,'').replace(/\/$/,'')]||null,BMFG={};
/* Netz: Umriss (Innenversatz -> Punkte) über ein Höhenprofil [[Versatz, Höhe], …] ziehen und oben schließen; Oberfläche = Foto von vorne */
function bmfGeo(key,s,W,H){if(BMFG[key])return BMFG[key];const sx=W/s.R,sy=H/s.H,A={p:[],l:[],m:[]},ptn=(B,x,y,z)=>B.push(x-W/2,H/2-y,z);
const prof=(B,fn,P,cz)=>{const R=P.map(([i,z])=>fn(i).map(q=>[q[0],q[1],z])),n=R[0].length;for(let k=0;k+1<R.length;k++)for(let i=0;i<n;i++){const a=R[k][i],b=R[k][(i+1)%n],c=R[k+1][(i+1)%n],d=R[k+1][i];[a,c,b,a,d,c].forEach(v=>ptn(B,...v))}
const L=R[R.length-1];let mx=0,my=0;L.forEach(q=>{mx+=q[0]/n;my+=q[1]/n});for(let i=0;i<n;i++)[L[i],[mx,my,cz??L[0][2]],L[(i+1)%n]].forEach(v=>ptn(B,...v))};
/* Punkte im Uhrzeigersinn auf dem Bild (y nach unten) */
const rect=(x,y,w,h,r)=>i=>{const q=[],a=x+i,b=y+i,c=x+w-i,d=y+h-i,rr=Math.max(.05,r-i);[[c-rr,b+rr,-90],[c-rr,d-rr,0],[a+rr,d-rr,90],[a+rr,b+rr,180]].forEach(([u,v,t])=>{for(let k=0;k<=3;k++){const g=(t+k*30)*Math.PI/180;q.push([u+rr*Math.cos(g),v+rr*Math.sin(g)])}});return q},
kont=(x,y,w,h)=>i=>[[.76,0],[.76,.2],[1,.35],[1,.67],[.76,.79],[.76,1],[.24,1],[.24,.79],[0,.67],[0,.35],[.24,.2],[.24,0]].map(([u,v])=>[x+w/2+(u-.5)*(w-2*i),y+h/2+(v-.5)*(h-2*i)]),
circ=(x,y,r,n)=>i=>{const q=[];for(let k=0;k<n;k++){const g=k/n*Math.PI*2;q.push([x+(r-i)*Math.cos(g),y+(r-i)*Math.sin(g)])}return q};
const base=(cx,cy)=>{let z=0;s.p.forEach(e=>{if(e[0]=='b'&&cx>e[1]&&cx<e[1]+e[3]&&cy>e[2]&&cy<e[2]+e[4])z=Math.max(z,e[5]||3)});return z};
s.p.forEach(e=>{const t=e[0],rd='dwxj'.includes(t),cx=rd?e[1]:e[1]+e[3]/2,cy=rd?e[2]:e[2]+e[4]/2,z=t=='b'?0:base(cx,cy),x=e[1]*sx,y=e[2]*sy,w=rd?e[3]*sx:e[3]*sx,h=rd?0:e[4]*sy,up=L=>L.map(([i,q])=>[i,z+q]);
switch(t){case'b':{const q=e[5]||3;prof(A.p,rect(x,y+.15,w,h-.3,.6),[[0,0],[0,q-.6],[.6,q]]);break}
case'k':prof(A.p,rect(x,y,w,h,1.2),up([[0,0],[.15,2.4],[.9,3.3],[2.2,3.3],[3.2,2.9]]),z+2.8);break;
case's':prof(A.p,rect(x,y,w,h,1),up([[0,0],[.1,1.4],[.6,1.9]]));break;
case'l':prof(A.p,rect(x-.7,y-.7,w+1.4,h+1.4,1),up([[0,0],[0,.9],[.25,1.1],[.7,1.1]]));prof(A.l,rect(x,y,w,h,.6),up([[0,1.1],[.05,1.25]]));break;
case'd':{const r=w,q=r>20?14:r>12?11:9;prof(A.p,circ(x,y,r,56),up([[0,0],[0,1.6],[r*.04,2.2],[r*.12,2.2],[r*.15,q-1.6],[r*.19,q-.4],[r*.25,q],[r*.31,q-.3],[r*.42,q-1.6],[r*.65,q-2.3]]),z+q-2.5);break}
case'w':prof(A.p,circ(x,y,w,56),up([[0,0],[0,5],[.5,6],[1.2,6.2]]));prof(A.p,circ(x+w*.41,y-w*.37,w*.37,28),up([[0,6.25],[.4,6.6],[1,6.3],[1.6,6.25]]),z+6.22);break;
case'x':prof(A.p,circ(x,y,w,40),up([[0,0],[0,1.8],[w*.05,2.2],[w*.14,2.2],[w*.18,.4]]));prof(A.p,rect(x-w*.42,y-w*1.62,w*.84,w*.62,.8),up([[0,0],[.1,2.6],[.6,3]]));break;
case'j':prof(A.p,circ(x,y,w,28),up([[0,0],[0,1.6],[w*.1,2],[w*.34,2],[w*.4,.3]]));break;
case'r':prof(A.p,rect(x,y,w,h,3),up([[0,0],[0,1.5],[.5,2],[1.9,2],[2.4,.25]]));break;
case'v':prof(A.p,rect(x,y,w,h,1.2),up([[0,0],[0,.7],[.4,1],[.9,1],[1.2,.2]]));break;
case'p':prof(A.p,kont(x-.6,y-.6,w+1.2,h+1.2),up([[0,0],[0,.6],[.3,.9],[.9,.9],[1.2,.15]]));break;
case'f':prof(A.p,rect(x,y,w,h,1.4),up([[0,0],[0,.6],[.6,1.1]]));break}});
const mk=B=>{const q=new THREE.BufferGeometry(),p=new Float32Array(B),u=new Float32Array(B.length/3*2);for(let i=0;i<p.length/3;i++){u[2*i]=(p[3*i]+W/2)/W;u[2*i+1]=(p[3*i+1]+H/2)/H}q.setAttribute('position',new THREE.BufferAttribute(p,3));q.setAttribute('uv',new THREE.BufferAttribute(u,2));q.computeVertexNormals();return q};
return BMFG[key]={p:mk(A.p),l:A.l.length?mk(A.l):null}}
/* 19″-Befestigung: dunkles Loch und Schraube statt der weißen Aussparungen im Foto */
const BMFL={"blackmagic-atem-2-me-constellation-4k":[[0.0183,0.14],[0.9817,0.14],[0.0183,0.86],[0.9817,0.86]],"blackmagic-atem-2-me-constellation-hd":[[0.0183,0.14],[0.9817,0.14],[0.0183,0.86],[0.9817,0.86]],"blackmagic-atem-4-me-constellation-4k-plus":[[0.0183,0.04],[0.9817,0.04],[0.0183,0.29],[0.9817,0.29],[0.0183,0.71],[0.9817,0.71],[0.0183,0.96],[0.9817,0.96]],"blackmagic-atem-4-me-constellation-4k":[[0.0183,0.07],[0.9817,0.07],[0.0183,0.93],[0.9817,0.93]],"blackmagic-atem-4-me-constellation-hd":[[0.0183,0.07],[0.9817,0.07],[0.0183,0.93],[0.9817,0.93]],"blackmagic-hyperdeck-studio-4k-pro":[[0.0183,0.14],[0.9817,0.14],[0.0183,0.86],[0.9817,0.86]],"blackmagic-hyperdeck-studio-hd-pro":[[0.0183,0.14],[0.9817,0.14],[0.0183,0.86],[0.9817,0.86]],"blackmagic-smart-videohub-cleanswitch-12x12":[[0.0183,0.14],[0.9817,0.14],[0.0183,0.86],[0.9817,0.86]],"blackmagic-smartscope-duo-4k":[[0.0183,0.05],[0.9817,0.05],[0.0183,0.95],[0.9817,0.95]],"blackmagic-smartview-4k-g3":[[0.0183,0.14],[0.9817,0.14],[0.0183,0.36],[0.9817,0.36],[0.0183,0.64],[0.9817,0.64],[0.0183,0.86],[0.9817,0.86]],"blackmagic-smartview-duo":[[0.0183,0.05],[0.9817,0.05],[0.0183,0.95],[0.9817,0.95]],"blackmagic-ultimatte-12-4k":[[0.0183,0.14],[0.9817,0.14],[0.0183,0.86],[0.9817,0.86]],"blackmagic-ultimatte-12-8k":[[0.0183,0.07],[0.9817,0.07],[0.0183,0.93],[0.9817,0.93]],"blackmagic-videohub-10x10-12g":[[0.0183,0.14],[0.9817,0.14],[0.0183,0.86],[0.9817,0.86]],"blackmagic-videohub-120x120-12g":[[0.0183,0.02],[0.9817,0.02],[0.0183,0.64],[0.9817,0.64],[0.0183,0.98],[0.9817,0.98]],"blackmagic-videohub-20x20-12g":[[0.0183,0.14],[0.9817,0.14],[0.0183,0.86],[0.9817,0.86]],"blackmagic-videohub-40x40-12g":[[0.0183,0.07],[0.9817,0.07],[0.0183,0.93],[0.9817,0.93]],"blackmagic-videohub-80x80-12g":[[0.0183,0.03],[0.9817,0.03],[0.0183,0.28],[0.9817,0.28],[0.0183,0.71],[0.9817,0.71],[0.0183,0.96],[0.9817,0.96]],"blackmagic-videohub-master-control-pro":[[0.0183,0.14],[0.9817,0.14],[0.0183,0.85],[0.9817,0.85]],"blackmagic-videohub-smart-control-pro":[[0.0183,0.14],[0.9817,0.14],[0.0183,0.85],[0.9817,0.85]]};
function bmfAdd(G,f,s,W,H,z,map,em){const q=bmfGeo([f.m.dir,W.toFixed(1),H.toFixed(1)].join('|'),s,W,H),e=em||new THREE.Color(0);
const a=new THREE.Mesh(q.p,new THREE.MeshStandardMaterial({map,roughness:.55,metalness:.2,emissive:e}));a.position.z=z;a.userData.bmf=1;G.add(a);
if(q.l){const m=new THREE.MeshStandardMaterial({map,roughness:.18,metalness:0,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.4}),b=new THREE.Mesh(q.l,m);b.position.z=z;G.add(b)}
const hl=BMFL[f.m.dir.replace(/^models\//,'').replace(/\/$/,'')];if(hl&&W>480){const dk=new THREE.MeshStandardMaterial({color:0x0b0c0e,roughness:.9}),st=new THREE.MeshStandardMaterial({color:0xb9bec5,roughness:.35,metalness:.55});
hl.forEach(([u,v])=>{const x=u*W-W/2,y=H/2-v*H,o=new THREE.Mesh(BMFG.lo||(BMFG.lo=new THREE.BoxGeometry(11.6,8.2,.3)),dk);o.position.set(x,y,z+.12);G.add(o);const c=new THREE.Mesh(BMFG.sk||(BMFG.sk=new THREE.CylinderGeometry(4.2,4.9,3,24)),st);c.rotation.x=Math.PI/2;c.position.set(x,y,z+1.7);G.add(c);
const k=new THREE.Mesh(BMFG.kr||(BMFG.kr=new THREE.CylinderGeometry(2.1,2.1,.3,6)),dk);k.rotation.x=Math.PI/2;k.position.set(x,y,z+3.15);G.add(k)})}}
{const f0=buildModel;buildModel=function(it,f,y,fz,bm,X){const r=f0.apply(this,arguments);try{const s=BMFK(f),G=s&&g.children[g.children.length-1],pl=G&&G.children&&G.children[0],mt=pl&&pl.material&&pl.material[4];if(mt&&mt.map){const pt=f.m.pt,z=s.p.some(e=>e[0]=='b')?3:0;
G.children.slice(1).forEach(o=>{if(z&&!o.isMesh&&Math.abs(o.position.z-pt)<.01)o.position.z+=z});bmfAdd(G,f,s,f.m.pw||482.6,f.u*U-1,pt,mt.map,bm.emissive)}}catch(e){console.warn('Front',f.name,e)}return r}}
{const f0=drawCvs;drawCvs=function(it,f,y,h,fz,X,box){const r0=f0.apply(this,arguments);try{const r=it.s=='r'?-1:1,yb=y-h/2+2,TW=trW(f);trPack(it,f).forEach(q=>{const s=BMFK(q.md);if(!s||DMC[q.md.id])return;let a=q.W,b=q.H,d=q.D;const c=q.c||{};if(c.r=='q')[a,d]=[d,a];if(c.l=='h')[a,b]=[b,a];
const O=new THREE.Group(),Y=new THREE.Group(),A=new THREE.Group();O.scale.setScalar(K);O.position.set((X+r*(-TW/2+q.px+q.W/2))*K,(yb+(q.py||0)+q.H/2)*K,r*(fz-6-q.pz-q.D/2)*K);O.rotation.y=r<0?Math.PI:0;Y.rotation.y=c.r=='b'?Math.PI:c.r=='q'?-Math.PI/2:0;A.rotation.z=c.l=='h'?Math.PI/2:0;Y.add(A);O.add(Y);
const map=mTex(q.md,'f',1024,Math.round(1024*b/a));bmfAdd(A,q.md,s,a,b,d/2+.05,map,new THREE.Color(it.id==si&&q.i==cvSel?0x224a88:0));g.add(O)})}catch(e){console.warn('Front',e)}return r0}}
