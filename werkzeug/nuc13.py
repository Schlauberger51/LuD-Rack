"""Eigenes 3D-Modell: NUC 13 Pro (Slim), 117 x 112 x 37 mm.
Maße lt. Hersteller, Lage der Buchsen aus Fotos von Vorder- und Rückseite gemessen.
Ausgabe: www/models/3d/lud-nuc13-pro-slim.json (GLB, y = oben, z+ = vorne)"""
import os,json,base64,math,numpy as np,trimesh as T
from shapely.geometry import Polygon,Point,box as B
from shapely.ops import unary_union
from shapely import affinity as A
from matplotlib.textpath import TextPath
from matplotlib.font_manager import FontProperties
W,H,D=117.,37.,112.;R=8.;Y0,Y1=2.7,33.9;ZB,ZF=-D/2+.06,D/2-.06
Mt=lambda n,c,m,r,e=None:T.visual.material.PBRMaterial(name=n,baseColorFactor=[*[int(c[i:i+2],16) for i in(0,2,4)],255],metallicFactor=m,roughnessFactor=r,doubleSided=True,**({'emissiveFactor':e} if e else {}))
MAT={'body':Mt('Gehaeuse','2a2a2d',.05,.55),'lid':Mt('Deckel','1c1c1f',.05,.4),'dark':Mt('Innen','08080a',0,.9),'foot':Mt('Fuss','111113',0,.95),'metal':Mt('Metall','c3c7cc',.15,.4),'gold':Mt('Kontakt','c09a45',.15,.4),'blue':Mt('USB3','1f5fd6',.1,.5),'plast':Mt('Kunststoff','121214',0,.6),'white':Mt('Druck','e8e9ea',0,.7,[.25,.25,.25]),'grey':Mt('Druck2','4a4a4e',.1,.6),'mesh':Mt('Gitter','3a3a3e',.05,.6),'btn':Mt('Taste','35353a',.05,.45),'ledg':Mt('LED1','39b54a',0,.5),'leda':Mt('LED2','e0a020',0,.5)}
G={k:[] for k in MAT}
def ex(m,p,d,M):
    """Fläche p (u,v in mm) um d nach außen aufdicken und mit M einsetzen"""
    for q in getattr(p,'geoms',[p]):
        if q.is_empty or q.area<1e-4:continue
        t=T.creation.extrude_polygon(q,d);t.apply_transform(M);G[m].append(t)
def fr(x,y,z,X,Y,Z):
    M=np.eye(4);M[:3,0]=X;M[:3,1]=Y;M[:3,2]=Z;M[:3,3]=[x,y,z];return M
back=lambda z:fr(W/2,H,-D/2+.06+z,(-1,0,0),(0,-1,0),(0,0,1))   # u nach rechts (von hinten gesehen), v nach unten, Tiefe nach innen
front=lambda z:fr(-W/2,H,D/2-.06-z,(1,0,0),(0,-1,0),(0,0,-1))
rr=lambda x,y,w,h,r:B(x-w/2+r,y-h/2+r,x+w/2-r,y+h/2-r).buffer(r,quad_segs=6) if r>0 else B(x-w/2,y-h/2,x+w/2,y+h/2)
def text(t,x,y,h,w='bold'):
    p=TextPath((0,0),t,size=10,prop=FontProperties(family='DejaVu Sans',weight=w));P=None
    for q in p.to_polygons():
        if len(q)<4:continue
        q=Polygon(q).buffer(0);P=q if P is None else P.symmetric_difference(q)
    a,b,c,d=P.bounds;s=h/(TextPath((0,0),'H',size=10,prop=FontProperties(family='DejaVu Sans',weight=w)).get_extents().height)
    return A.translate(A.scale(A.translate(P,-(a+c)/2,-(b+d)/2),s,-s,origin=(0,0)),x,y)
# ---- Anschlüsse: u, v als Anteil von Breite und Höhe (Foto)
BACK={'Strom DC 20V':(.163,.733,'dc'),'Thunderbolt 1':(.308,.498,'usbc'),'HDMI Out 1':(.308,.774,'hdmi'),'LAN':(.470,.646,'rj45'),'USB 1':(.627,.551,'usb3'),'USB 2':(.627,.790,'usb2'),'Thunderbolt 2':(.809,.498,'usbc'),'HDMI Out 2':(.809,.774,'hdmi')}
FRONT={'Vorne USB-A 1':(.371,.679,'usbf'),'Vorne USB-A 2':(.529,.679,'usbf'),'Vorne Kopfhörer':(.667,.675,'jack')}
def port(k,x,y,F,z0=0):
    """Buchse zeichnen, Rückgabe: Öffnung im Blech"""
    def sh(o,i,m='metal',d=7):ex(m,o.difference(i),d,F(z0-.02))
    def fl(p,z,m,d=.4):ex(m,p,d,F(z0+z))
    if k=='dc':
        o=Point(x,y).buffer(3.6);sh(o,Point(x,y).buffer(2.9),'metal');fl(Point(x,y).buffer(2.9),7,'dark');ex('gold',Point(x,y).buffer(1.05),6.4,F(z0+.8));return o
    if k=='jack':
        o=Point(x,y).buffer(2.65);sh(o,Point(x,y).buffer(1.8),'plast');sh(Point(x,y).buffer(2.75),Point(x,y).buffer(2.45),'gold',.5);fl(Point(x,y).buffer(1.8),6,'dark');return o
    if k=='usbc':
        o=rr(x,y,9.6,3.6,1.75);sh(o,rr(x,y,8.6,2.7,1.3));fl(o,6.5,'dark');ex('plast',rr(x,y,6.7,.8,.2),5.8,F(z0+.8));return o
    if k=='hdmi':
        s=lambda g:Polygon([(x-7.5+g,y-3+g),(x+7.5-g,y-3+g),(x+7.5-g,y+.7-g*.4),(x+5.4-g*.7,y+3-g),(x-5.4+g*.7,y+3-g),(x-7.5+g,y+.7-g*.4)]);o=s(0);sh(o,s(.5));fl(o,7,'dark');ex('plast',B(x-5.3,y-1.1,x+5.3,y+.5),6.2,F(z0+.9))
        for i in range(9):fl(B(x-4.8+i*1.15,y+.5,x-4.2+i*1.15,y+.56),1.2,'gold',4)
        return o
    if k=='rj45':
        o=rr(x,y,15.7,11.2,.4);i=unary_union([B(x-5.9,y-2,x+5.9,y+4.6),B(x-3.1,y-3.7,x+3.1,y-1.9),B(x-2,y-4.9,x+2,y-3.6)]);l=[rr(x-5.6,y-4.1,2.7,1.5,.2),rr(x+5.6,y-4.1,2.7,1.5,.2)]
        sh(o,unary_union([i,*l]),'metal',.9);ex('plast',o.buffer(-.2).difference(i),8,F(z0+.6));fl(i,9,'dark');fl(l[0],.25,'ledg',.3);fl(l[1],.25,'leda',.3)
        for n in range(8):ex('gold',B(x-3.75+n*1.02,y+3.6,x-3.35+n*1.02,y+4.5),6,F(z0+1))
        return o
    c={'usb3':'blue','usb2':'plast','usbf':'plast'}[k];o=rr(x,y,13.5,6,.4);sh(o,rr(x,y,12.5,5.1,.2),'gold' if k=='usbf' else 'metal');fl(o,7.5,'dark')
    ex(c,B(x-5.6,y-1.7,x+5.6,y+.1),6.6,F(z0+.7))
    for n in range(4):fl(B(x-3.9+n*2.3,y+.1,x-2.9+n*2.3,y+.18),1.2,'gold',4)
    return o
# ---- Rückseite
uv=lambda p:(p[0]*W,p[1]*H)
top,bot=H-Y1,H-Y0;face=B(R,top,W-R,bot);cut=[port(k,*uv((u,v)),back) for u,v,k in BACK.values()]
cut+=[rr((.172+i*.0516)*W,.257*H,4.2,10.7,.9) for i in range(14)]
s=(.097*W,.313*H);cut.append(Point(s).buffer(2.4));ex('metal',Point(s).buffer(1.9).difference(unary_union([B(s[0]-.25,s[1]-1.2,s[0]+.25,s[1]+1.2),B(s[0]-1.2,s[1]-.25,s[0]+1.2,s[1]+.25)])),.8,back(.3))
ex('body',face.difference(unary_union(cut)),1.4,back(0))
def lab(t,u,v,h,F=back,m='white'):ex(m,text(t,u*W,v*H,h),.05,F(-.05))
for t,u,v,h in[('DC',.163,.875,1.5),('HDMI',.308,.905,1.6),('1',.308,.622,1.8),('2.5G',.505,.868,1.5),('10',.722,.545,1.3),('SS',.702,.565,1.3),('2.0',.712,.79,1.4),('HDMI',.809,.905,1.6),('2',.809,.622,1.8)]:lab(t,u,v,h)
for u in(.372,.873):
    x,y=u*W,.49*H;ex('white',Polygon([(x+.5,y-1.6),(x-.9,y+.25),(x-.05,y+.25),(x-.5,y+1.6),(x+.9,y-.25),(x+.05,y-.25)]),.05,back(-.05))
# ---- Vorderseite mit flacher Mulde
mul=rr(W/2,(.392+.857)/2*H,99,(.857-.392)*H,1.2);ex('body',face.difference(mul),1.4,front(0))
cf=[port(k,*uv((u,v)),front,.5) for u,v,k in FRONT.values()];px,py=.804*W,.624*H;cf.append(rr(px,py,10.6,10.6,.7));ex('body',mul.buffer(.3).difference(unary_union(cf)),1.2,front(.5))
ex('btn',rr(px,py,9.9,9.9,.5),1.4,front(.35));ring=Point(px,py).buffer(2.7,quad_segs=16).difference(Point(px,py).buffer(2.2,quad_segs=16)).difference(B(px-1,py-3.2,px+1,py-1.4))
ex('white',unary_union([ring,B(px-.25,py-3.1,px+.25,py-.1)]),.06,front(.29))
for u in(.371,.529):ex('white',text('SS 10',u*W,.535*H,1.3),.05,front(.45))
x,y=.667*W,.52*H;hs=Point(x,y).buffer(1.35,quad_segs=10).difference(Point(x,y).buffer(1.0,quad_segs=10)).difference(B(x-2,y,x+2,y+2));ex('white',unary_union([hs,B(x-1.55,y-.1,x-.8,y+1.2),B(x+.8,y-.1,x+1.55,y+1.2)]),.05,front(.45))
# ---- Seiten: Gitter und Schlossöffnung (links, nahe der Rückseite)
def hexa(b):
    P=[];p=2.35;h=p*math.sqrt(3)/2;x0,y0,x1,y1=b;j=0;y=y0+1.3
    while y<y1-1:
        x=x0+1.4+(p/2 if j%2 else 0)
        while x<x1-1.2:P.append(Polygon([(x+1.13*math.cos(math.pi/6+i*math.pi/3),y+1.13*math.sin(math.pi/6+i*math.pi/3)) for i in range(6)]));x+=p
        y+=h;j+=1
    return unary_union(P)
for sd in(-1,1):
    F=lambda z,sd=sd:fr(sd*(W/2-z),H,-D/2,(0,0,1),(0,-1,0),(-sd,0,0));f=B(R,top,D-R,bot);g=rr(61.2,19.3,72,18.6,1);c=[g]
    if sd<0:k=rr(16.7,26.9,7.6,3.6,1.1);c.append(k);ex('dark',k.buffer(.3),.3,F(2.5));ex('white',text('K',16.7,23.3,1.8),.04,F(-.02))
    ex('body',f.difference(unary_union(c)),1.4,F(0));gg=g.buffer(.2).difference(hexa(g.bounds));ex('mesh',gg,.35,F(.8));ex('dark',g.buffer(.2),.3,F(6))
# ---- Ecken, Boden, Deckel, Füße, Innenraum
up=lambda y:fr(0,y,0,(1,0,0),(0,0,-1),(0,1,0));fp=lambda i=0:B(-W/2+R,-D/2+R,W/2-R,D/2-R).buffer(R-i,quad_segs=20)
ringp=fp(.06).difference(fp(1.4));ex('body',ringp.intersection(unary_union([B(sx*W/2-R,sy*D/2-R,sx*W/2+R,sy*D/2+R) for sx in(-1,1) for sy in(-1,1)])),Y1-Y0,up(Y0))
ex('body',fp(.3),.8,up(Y0));ex('dark',fp(1),.4,up(Y1-.4));ex('dark',fp(1.2),.5,up(Y1))
ex('lid',fp(.15),1.9,up(Y1+.5));ex('lid',fp(.45),.35,up(Y1+2.4));ex('lid',fp(.9),.29,up(Y1+2.75))
ex('dark',B(-W/2+14,-D/2+12,W/2-14,D/2-12),24,up(Y0+3))
ex('grey',A.scale(text('NUC',0,0,6.5,'normal'),1,-1,origin=(0,0)).__class__(A.translate(A.scale(text('NUC',0,0,6.5,'normal'),1,-1,origin=(0,0)),-W/2+21,-D/2+16)),.02,up(H-.02))
for sx in(-1,1):
    for sy in(-1,1):ex('foot',Point(sx*42.5,sy*40).buffer(5.3,quad_segs=10),Y0,up(0))
S=T.Scene()
for m,l in G.items():
    if l:
        t=T.util.concatenate(l);t=T.Trimesh(t.vertices/1000,t.faces,process=False);t.visual=T.visual.TextureVisuals(material=MAT[m]);S.add_geometry(t,node_name=m,geom_name=m)
b=S.export(file_type='glb')
if __name__=='__main__':
    print('Größe mm',np.round((S.bounds[1]-S.bounds[0])*1000,2),'Dreiecke',sum(len(g.faces) for g in S.geometry.values()),'KB',len(b)//1024)
    p=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/www/models/3d/lud-nuc13-pro-slim.json';json.dump({'name':'model.glb','b64':base64.b64encode(b).decode()},open(p,'w'))
