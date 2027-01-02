/* ===== Montagematerial: Rackschrauben M6 x 16 mit Kunststoffscheibe, Käfigmuttern M6 und gelochte 19″-Schienen =====
   Lochbild nach EIA-310: je HE drei Löcher bei 6,35 / 22,25 / 38,1 mm, Lochabstand 465,1 mm. Gezeichnet wird, was rackScrews zählt. */
var SRX=232.55,SRG=SRG||{};let srAn=true;try{srAn=localStorage.getItem('rd_schr')!=='0'}catch(e){}
const srLoch=h=>{const u=Math.floor(h/U),r=h-u*U;return u*U+[6.35,22.25,38.1].reduce((a,b)=>Math.abs(b-r)<Math.abs(a-r)?b:a)};
/* Löcher eines Geräts: [x, y ab Unterkante] */
function srPos(it,f){if(!f||f.ym||f.cv||f.pc||f.aqc||it.z)return[];const n=scrN(f)/2,w=WD(f),L=[],o=Math.max(1,f.u)*U-6.35;for(let i=0;i<n;i++)L.push(srLoch(6.35+(o-6.35)*i/(n-1)));
if(w==1)return[-SRX,SRX].flatMap(x=>L.map(y=>[x,y]));const c=-241.3+(ix(it)+6/w/2)/6*482.6,h=482.6/w/2;if(c-h<-236)return L.map(y=>[-SRX,y]);if(c+h>236)return L.map(y=>[SRX,y]);return[]}
function srMat(k){return SRG['m'+k]||(SRG['m'+k]=new THREE.MeshStandardMaterial({k:{color:0x17181a,metalness:.05,roughness:.55},s:{color:0xc4c8cd,metalness:.55,roughness:.28},d:{color:0x08080a,metalness:0,roughness:.9},c:{color:0xa9adb3,metalness:.5,roughness:.38}}[k]))}
/* Schraube, z = 0 ist die Auflage vorn am Gerät; Schaft und Mutter nach hinten (t = Abstand Auflage bis Schienenvorderseite) */
function srBau(){if(SRG.s)return SRG.s;const sg=LOW?14:28,R=new THREE.Group(),N=new THREE.Group(),dr=(P,p,m,s)=>{const g=new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(q[0],q[1])),s||sg);g.rotateX(Math.PI/2);const o=new THREE.Mesh(g,srMat(m));P.add(o);return o},bx=(P,w,h,d,x,y,z,m,r)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),srMat(m));o.position.set(x,y,z);if(r)o.rotation.z=r;P.add(o);return o};
/* Scheibe mit Kelch */dr(R,[[3.2,0],[6,0],[6.05,.5],[5.7,1.5],[5.3,1.9],[5,1.75],[3.2,.5]],'k');
/* Linsensenkkopf mit Kreuzschlitz PZ */dr(R,[[3,.3],[4.95,1.7],[4.9,2],[4.2,2.6],[2.9,3.05],[1.5,3.25],[0,3.3]],'s');
bx(R,4.4,1,.5,0,0,3.1,'d');bx(R,1,4.4,.5,0,0,3.1,'d');bx(R,3,.28,.12,0,0,3.17,'d',Math.PI/4);bx(R,3,.28,.12,0,0,3.17,'d',-Math.PI/4);
/* Gewinde M6, Steigung 1 mm */const p=[[0,-16],[2.2,-16]];for(let z=-15.5;z<0;z+=1)p.push([2.95,z],[2.45,z+.5]);dr(R,[...p,[2.9,.2]],'s',LOW?8:14);
/* Käfigmutter, z = 0 ist die Schienenvorderseite, Blech 2 mm */
const q=new THREE.Shape();q.moveTo(-5,-5);q.lineTo(5,-5);q.lineTo(5,5);q.lineTo(-5,5);q.closePath();const l=new THREE.Path();l.absarc(0,0,3,0,2*Math.PI,true);q.holes.push(l);const e=new THREE.Mesh(new THREE.ExtrudeGeometry(q,{depth:4.6,bevelEnabled:false,curveSegments:10}),srMat('s'));e.position.z=-7.4;N.add(e);
const k=new THREE.Shape();k.moveTo(-7,-6);k.lineTo(7,-6);k.lineTo(7,6);k.lineTo(-7,6);k.closePath();const l2=new THREE.Path();l2.absarc(0,0,4.1,0,2*Math.PI,true);k.holes.push(l2);const c=new THREE.Mesh(new THREE.ExtrudeGeometry(k,{depth:.7,bevelEnabled:false,curveSegments:10}),srMat('c'));c.position.z=-8.2;N.add(c);
[-1,1].forEach(s=>{bx(N,.7,9,6.2,s*6.4,0,-5.1,'c');bx(N,.6,8.4,2.4,s*4.35,0,-1,'c');bx(N,2.4,8.4,.5,s*5.4,0,-2.3,'c');bx(N,1.6,8.4,.5,s*5.1,0,.2,'c')});
return SRG.s={s:plugMerge(R),n:plugMerge(N)}}
/* Auflagefläche am Gerät (mm vor der Schiene), je Gerätetyp einmal per Strahl ermittelt */
const srRay=new THREE.Raycaster();
function srFl(it,f,L,y0,fz,z0){const k=f.id+'|'+(DMC[f.id]?1:0)+(it.dins?'d':'')+(it.s=='r'?'r':'')+(f.m?'m':'');if(SRG['f'+k]!=null)return SRG['f'+k];const r=it.s=='r'?-1:1,O=new THREE.Vector3(),D=new THREE.Vector3(0,0,-r),h=[];
const M=[];for(let i=z0;i<g.children.length;i++)M.push(g.children[i]);g.updateMatrixWorld(true);srRay.near=0;srRay.far=15*K;L.slice(0,2).forEach(([x,y])=>[-6.4,6.4].forEach(d=>{O.set((r*x+d)*K,(y0+y)*K,r*(fz+14)*K);const q=srRay.set(O,D)||srRay.intersectObjects(M,true).find(t=>!t.object.userData.cab);if(q)h.push(14-q.distance/K)}));
h.sort((a,b)=>a-b);const v=h.length?Math.max(0,h[Math.floor(h.length/2)]):3;return SRG['f'+k]=Math.round(v*10)/10}
let srAlt=[];
function srZeichne(z0){const D=rack.d,FO=rack.fo??45,RO=rack.ro??45,A=[],B=[];items.forEach(it=>{const f=def(it.def),L=srPos(it,f);if(!L.length)return;const r=it.s=='r'?-1:1,fz=D/2-(r<0?RO:FO),y0=100+(it.b-1)*U,t=srFl(it,f,L,y0,fz,z0);L.forEach(([x,y])=>{A.push([r*x,y0+y,r*(fz+t),r]);B.push([r*x,y0+y,r*fz,r])})});
if(!A.length)return;const S=srBau(),m=new THREE.Matrix4(),q=[new THREE.Quaternion(),new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),Math.PI)],s=new THREE.Vector3(K,K,K),p=new THREE.Vector3();
[[S.s,A],[S.n,B]].forEach(([T,L])=>T.forEach(([ge,ma])=>{const o=new THREE.InstancedMesh(ge,ma,L.length);L.forEach((v,i)=>{p.set(v[0]*K,v[1]*K,v[2]*K);o.setMatrixAt(i,m.compose(p,q[v[3]<0?1:0],s))});o.userData.dmk=1;o.userData.schr=1;o.frustumCulled=false;o.raycast=()=>{};g.add(o);srAlt.push(o)}));
/* einfache Schraubenköpfe der Blackmagic-Fronten entfallen dafür */for(let i=z0;i<g.children.length;i++)g.children[i].traverse(o=>{if(o.geometry&&(o.geometry===BMFG.sk||o.geometry===BMFG.kr))o.visible=false})}
/* Schiene als gelochtes Winkelprofil, 30 x 30 x 2 mm; z = 0 Vorderseite, Vierkantlöcher 9,5 mm */
function srSchiene(N,Hh,D,FO,RO,post){SRG=SRG||{};SRX=232.55;const k='r'+N;if(!SRG[k]){const s=new THREE.Shape(),y=-Hh/2;s.moveTo(-15,y);s.lineTo(15,y);s.lineTo(15,-y);s.lineTo(-15,-y);s.closePath();for(let u=0;u<N;u++)[6.35,22.25,38.1].forEach(h=>{const a=new THREE.Path(),c=y+u*U+h,x=240-SRX,w=4.75;a.moveTo(x-w,c-w);a.lineTo(x-w,c+w);a.lineTo(x+w,c+w);a.lineTo(x+w,c-w);a.closePath();s.holes.push(a)});const g0=new THREE.ExtrudeGeometry(s,{depth:2,bevelEnabled:false});g0.translate(0,0,-2);SRG[k]=[g0,new THREE.BoxGeometry(2,Hh,30)]}
/* Vorlage für die linke Seite: Loch innen (+x), Schenkel außen (-x) */
[[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([sx,sz])=>{const P=new THREE.Group(),a=new THREE.Mesh(SRG[k][0],post),b=new THREE.Mesh(SRG[k][1],post);a.userData.dmk=b.userData.dmk=1;b.position.set(-14,0,-15);P.add(a,b);const turn=sz<0;/* gedreht um y wechselt die Seite */P.rotation.y=turn?Math.PI:0;
const links=sx<0;if(links==turn){P.scale.set(-K,K,K)}else P.scale.setScalar(K);P.position.set(sx*240*K,(100+Hh/2)*K,sz*(D/2-(sz>0?FO:RO))*K);g.add(P)})}
{const f=build1;build1=function(act){const z0=g.children.length,r=f.apply(this,arguments);if(srAn&&!R.no3d)try{srZeichne(z0)}catch(e){console.warn('Schrauben',e)}return r}}
{const f=build;build=function(){srAlt.forEach(o=>o.dispose&&o.dispose());srAlt=[];return f.apply(this,arguments)}}
/* Auswertung unter dem Rack */
{const f=sum;sum=function(){const r=f.apply(this,arguments),n=rackScrews(items),e=$('#sum');if(e&&n){const a=racks.reduce((s,q,i)=>s+rackScrews(i==ai?items:q.items||[]),0),d=document.createElement('div');d.id='srsum';d.title='Richtwert: je Gerät 2 Schrauben pro Seite, ab 3 HE mehr';d.textContent=`Montage: ${n} Rackschrauben M6 × 16 · ${n} Käfigmuttern M6 · ${n} Kunststoffscheiben`+(a!=n?` (alle Schränke: je ${a})`:'');e.append(d);const z=dBom(items).filter(([t])=>/MFD|M3/.test(t));if(z.length){const q=document.createElement('div');q.id='srsum2';q.textContent='D-Flansch-Buchsen: '+z.map(([t,c])=>c+' × '+t).join(' · ');e.append(q)}}return r}}
/* Schalter neben „Kabel“ */
{const c=$('#c3d');if(c){c.closest('label').insertAdjacentHTML('afterend',`<label title="Rackschrauben, Scheiben und Käfigmuttern im 3D-Modell zeigen"><input id="srb" type="checkbox" style="width:auto"${srAn?' checked':''}> Schrauben</label>`);$('#srb').onchange=e=>{srAn=e.target.checked;try{localStorage.setItem('rd_schr',srAn?'1':'0')}catch(x){}build()}}}
try{sum();build()}catch(e){console.warn(e)}
