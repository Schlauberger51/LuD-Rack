"""Eigenes 3D-Modell: HP Elite Mini 800 G9, 177 x 175 x 34 mm (Maße lt. Hersteller, Lage aller Teile aus den Fotos von Vorder- und Rückseite gemessen).
Ausgabe: www/models/3d/lud-hp-elite-mini-800-g9.json (GLB, y = oben, z+ = vorne). Hilfsfunktionen und Buchsen aus nuc13.py"""
import os
_h=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'nuc13.py'),encoding='utf8').read().split('# ---- Rückseite')[0]
_h=_h.replace('W,H,D=117.,37.,112.;R=8.;Y0,Y1=2.7,33.9','W,H,D=177.,34.,175.;R=7.;Y0,Y1=1.,34.');_o="def sh(o,i,m='metal',d=7):ex(m,o.difference(i),d,F(z0-.02))";assert _o in _h;_h=_h.replace(_o,"def sh(o,i,m='metal',d=7):ex(m,o.difference(i),min(d,.7),F(z0-.02));d>1 and ex('dark',o.difference(i),d-.7,F(z0+.68))");exec(compile(_h,'nuc13.py','exec'))
from shapely.geometry import LineString as LS
def mat(k,c,m,r,e=None):MAT[k]=Mt('HP '+k,c,m,r,e);G[k]=[]
mat('shell','2c2d30',.1,.5);mat('frame','47484b',.15,.5);mat('slat','404145',.1,.6);mat('plate','55565a',.2,.45);mat('rear','3b3b3d',.1,.6);mat('mod','37373a',.1,.6);mat('top','232427',.1,.45);mat('ico','8f9196',0,.7);mat('icod','1a1a1c',0,.7);mat('screw','6a6b6f',.3,.45);mat('lit','ffffff',0,.5,[.9,.9,.9])
MAT['metal']=Mt('Metall','9a9da2',.2,.45);MAT['dark']=Mt('Innen','060607',0,.95)
U=lambda u:u*W
V=lambda v:v*H
YB=.97*H                                   # Unterkante Gehäuse, darunter Füße
out=lambda i=0:rr(W/2,YB/2,W-2*i,YB-2*i,R-i)
def port2(k,x,y,F,z0=0):
    def sh(o,i,m='metal',d=7):ex(m,o.difference(i),min(d,.7),F(z0-.02));d>1 and ex('dark',o.difference(i),d-.7,F(z0+.68))
    def fl(p,z,m,d=.4):ex(m,p,d,F(z0+z))
    if k=='dp':
        o=Polygon([(x-8.2,y-2.8),(x+8.2,y-2.8),(x+8.2,y+2.8),(x-5.9,y+2.8),(x-8.2,y+.9)]);sh(o,o.buffer(-.5,join_style=2));fl(o,7,'dark');ex('plast',B(x-5.7,y-1,x+5.9,y+.3),6,F(z0+1))
        for i in range(10):fl(B(x-5+i*1.1,y+.3,x-4.6+i*1.1,y+.36),1.4,'gold',4)
        return o
    if k=='mdp':
        o=Polygon([(x-4.15,y-2.7),(x+4.15,y-2.7),(x+4.15,y+1.5),(x+2.9,y+2.7),(x-2.9,y+2.7),(x-4.15,y+1.5)]);sh(o,o.buffer(-.4,join_style=2));fl(o,5.5,'dark');ex('plast',B(x-2.9,y-1.2,x+2.9,y+.2),4.8,F(z0+.7));return o
    if k=='uhdmi':
        o=Polygon([(x-3.4,y-1.5),(x+3.4,y-1.5),(x+3.4,y+.4),(x+2.4,y+1.5),(x-2.4,y+1.5),(x-3.4,y+.4)]);sh(o,o.buffer(-.35,join_style=2));fl(o,5,'dark');ex('plast',B(x-2.2,y-.4,x+2.2,y+.15),4.4,F(z0+.6));return o
    if k=='lan':
        o=rr(x,y,13.8,10,.3);i=unary_union([B(x-5.9,y-4.2,x+5.9,y+2),B(x-3.1,y+1.9,x+3.1,y+3.4),B(x-2,y+3.3,x+2,y+4.4)]);l=[rr(x-5.3,y+3.8,2.4,1.3,.2),rr(x+5.3,y+3.8,2.4,1.3,.2)]
        sh(o,unary_union([i,*l]),'metal',.9);ex('plast',o.buffer(-.2).difference(i),8,F(z0+.6));fl(i,9,'dark');fl(l[0],.25,'ledg',.3);fl(l[1],.25,'leda',.3)
        for n in range(8):ex('gold',B(x-3.75+n*1.02,y-4.1,x-3.35+n*1.02,y-3.2),6,F(z0+1))
        return o
    if k=='dcin':
        o=Point(x,y).buffer(3.9,quad_segs=16);sh(o,Point(x,y).buffer(3.55,quad_segs=16),'plast');fl(o,8,'dark');ex('plast',Point(x,y).buffer(2.1,quad_segs=12).difference(Point(x,y).buffer(1.2)),7,F(z0+1));ex('metal',Point(x,y).buffer(.45),6.4,F(z0+1.4));return o
    return port(k,x,y,F,z0)
# Zeichen: USB, DisplayPort
usb=lambda x,y,s=1:A.scale(unary_union([LS([(x-1.7,y),(x+1.9,y)]).buffer(.13),Point(x-1.9,y).buffer(.42),Polygon([(x+1.6,y-.4),(x+2.4,y),(x+1.6,y+.4)]),LS([(x-.9,y),(x-.2,y-.8),(x+.6,y-.8)]).buffer(.13),B(x+.5,y-1.1,x+1.1,y-.5),LS([(x-.3,y),(x+.4,y+.8),(x+1,y+.8)]).buffer(.13),Point(x+1.2,y+.8).buffer(.33)]),s,s,origin=(x,y))
def ssu(u,v,F,z,m,q=1):ex(m,text('SS',U(u)-3.4*q,V(v),1.5*q),.05,F(z));ex(m,usb(U(u)+.6*q,V(v),q),.05,F(z))
bolt=lambda x,y:Polygon([(x+.4,y-1.2),(x-.7,y+.2),(x,y+.2),(x-.4,y+1.2),(x+.7,y-.2),(x,y-.2)])
def lab(t,u,v,h,F,z,m):ex(m,text(t,U(u),V(v),h),.05,F(z))
# ---- Anschlüsse (u, v = Anteil von Breite und Höhe, jeweils von außen gesehen)
BACK={'DP Out 1':(.0794,.667,'dp'),'DP Out 2':(.2068,.667,'dp'),'HDMI Out':(.325,.66,'hdmi'),'USB 1':(.4344,.641,'usb2'),'USB 2':(.4344,.394,'usb2'),'DP Out 3':(.5966,.531,'dp'),'Micro HDMI':(.663,.171,'uhdmi'),'Mini DP 1':(.7309,.153,'mdp'),'Mini DP 2':(.8035,.153,'mdp'),'Mini DP 3':(.8768,.153,'mdp'),'USB 3':(.7563,.665,'usb2'),'LAN':(.8513,.731,'lan'),'Strom':(.94,.607,'dcin')}
FRONT={'Vorne USB-C':(.415,.782,'usbc'),'Vorne USB-A 1':(.528,.782,'usb2'),'Vorne USB-A 2':(.652,.782,'usb2'),'Vorne Kopfhörer':(.751,.782,'jack')}
if __name__=='__main__':
    # ---- Gehäusemantel mit gebrochener Kante
    ex('shell',out().difference(out(1.5)),D-1.1,front(.5));ex('frame',out(.35).difference(out(1.8)),.5,front(0));ex('shell',out(.35).difference(out(1.8)),.5,back(0))
    # ---- Vorderseite: Rahmen, Lamellen, Bedienleiste
    top_,bot_=V(.05),V(.915);rec=rr(U(.498),(top_+bot_)/2,U(.97),bot_-top_,5.6)
    bar=Polygon([(U(.084),V(.584)),(U(.916),V(.584)),(U(.9535),YB-.3),(U(.0465),YB-.3)]);bar=bar.buffer(-.6).buffer(.6,quad_segs=6);bar=unary_union([bar,Polygon([(U(.0475),YB-1.3),(U(.9525),YB-1.3),(U(.9535),YB-.3),(U(.0465),YB-.3)])])
    ex('frame',out(1.7).difference(rec).difference(bar.buffer(.12)),1.8,front(.1));ex('frame',out(.35).difference(out(1.8)),.05,front(0))
    pr=fr(W/2-2.2,H,D/2-.06,(0,0,-1),(0,-1,0),(-1,0,0))    # u = Tiefe nach innen, v = nach unten, über die Breite gezogen
    for a,b in((.045,.25),(.25,.475),(.475,.70),(.70,.93)):
        z=lambda t:6.6+(2-6.6)*t;v=lambda t:V(a)+(V(b)-.5-V(a))*t;m=.42
        q=5 if a<.1 or b>.9 else 0;pr=fr(W/2-2.2-q,H,D/2-.06,(0,0,-1),(0,-1,0),(-1,0,0));w=W-4.4-2*q
        ex('dark',Polygon([(z(0),v(0)-.2),(z(m),v(m)),(z(m)+1.2,v(m)),(z(0)+1.2,v(0)-.2)]),w,pr);ex('slat',Polygon([(z(m),v(m)),(z(1),v(1)),(z(1)+.1,V(b)-.1),(z(1)+1.2,V(b)-.1),(z(m)+1.2,v(m))]),w,pr)
    ex('dark',out(1.7),.4,front(9.5))
    cut=[port2(k,U(u),V(v),front,.15) for u,v,k in FRONT.values()];bt=rr(U(.845),V(.782),12.2,3.4,.5);led=Point(U(.909),V(.782)).buffer(.55);cut+=[bt.buffer(.2),led]
    ex('plate',bar.difference(unary_union(cut)),1.9,front(.05));ex('plate',bt,1.4,front(.3));ex('lit',rr(U(.845),V(.782),9.2,.45,.2),.05,front(.26));ex('lit',led,.6,front(.2))
    t=text('E  L  I  T  E    M  I  N  I',U(.247),V(.782),1.7);ex('icod',A.scale(t,25/(t.bounds[2]-t.bounds[0]),1),.05,front(.01))
    for u,bz in((.358,1),(.467,0),(.584,1)):
        ssu(u,.782,front,.01,'icod',.72)
        if bz:ex('icod',bolt(U(u)+3.1,V(.782)),.05,front(.01))
    x,y=U(.725),V(.77);ex('icod',unary_union([Point(x,y).buffer(1.35).difference(Point(x,y).buffer(1.0)).difference(B(x-2,y,x+2,y+2)),B(x-1.55,y-.1,x-.8,y+1.2),B(x+.8,y-.1,x+1.55,y+1.2)]),.05,front(.01))
    x,y=U(.794),V(.785);ex('icod',unary_union([Point(x,y).buffer(1.25).difference(Point(x,y).buffer(.95)).difference(B(x-.5,y-2,x+.5,y-.6)),B(x-.15,y-1.5,x+.15,y-.1)]),.05,front(.01))
    # ---- Rückseite
    gpu=Polygon([(U(.6265),V(.03)),(U(.914),V(.03)),(U(.914),V(.49)),(U(.716),V(.49)),(U(.703),V(.275)),(U(.6265),V(.275))]).buffer(1.2,quad_segs=5).buffer(-1.2,quad_segs=5);flex=rr(U(.597),V(.5475),U(.198),V(.415),1.8)
    P={n:port2(k,U(u),V(v),back,.45 if n[:4] in('DP O','Mini','Micr') and n!='DP Out 1' and n!='DP Out 2' else .3) for n,(u,v,k) in BACK.items()}
    holes=[rr(U(.0447+i*.02724),V(vv),3.55,4.2,.25) for vv,n in((.1445,16),(.3045,13),(.466,13)) for i in range(n)]
    sl=[rr(U(.5596),V(.138),7.5,3.4,1.1),rr(U(.5245),V(.888),8,2.4,.5),rr(U(.923),V(.888),6.6,2.4,.5),rr(U(.976),V(.345),1.6,V(.42),.6)];ko=Point(U(.9415),V(.21)).buffer(3.3,quad_segs=12)
    face=out(1.4);ex('rear',face.difference(unary_union([*P.values(),*holes,*sl,gpu.buffer(.18),flex.buffer(.18),ko.buffer(.12)])),1.4,back(.3))
    ex('mod',gpu.difference(unary_union(list(P.values()))),1.2,back(.45));ex('mod',flex.difference(unary_union(list(P.values()))),1.2,back(.45));ex('mod',ko.difference(rr(U(.9415),V(.21),3.6,.7,.1)),1,back(.5))
    ex('dark',sl[0].buffer(.2),.3,back(2.5));ex('screw',rr(U(.977),V(.345),1,V(.25),.3),2,back(.1));ex('dark',unary_union([h.buffer(.1) for h in holes+sl[1:]]+[gpu.buffer(.3),flex.buffer(.3)]),.3,back(9.8))
    s=(U(.502),V(.14));ex('screw',Point(s).buffer(4.1,quad_segs=14).difference(unary_union([B(s[0]-.45,s[1]-5,s[0]+.45,s[1]+5),*[A.rotate(rr(*s,4.4,1.3,.3),a,origin=s) for a in(0,60,120)]])),2.6,back(-2.2));ex('dark',Point(s).buffer(3.6),.4,back(-.1))
    for u,v in((.075,.852),(.203,.852),(.521,.53),(.741,.335),(.813,.335),(.886,.335)):lab('DP',u,v,1.9,back,.42 if u>.5 else .28,'ico')
    lab('HDMI',.325,.852,1.6,back,.28,'ico');ssu(.436,.262,back,.28,'ico');ssu(.42,.848,back,.28,'ico');ssu(.757,.853,back,.28,'ico')
    k=(U(.4535),V(.846));ex('ico',rr(*k,3,1.8,.2).difference(unary_union([B(k[0]-1.2+i*.65,k[1]-.6+j*.6,k[0]-.85+i*.65,k[1]-.3+j*.6) for i in range(4) for j in range(2)])),.05,back(.28))
    x,y=U(.8513),V(.925);ex('ico',unary_union([LS([(x-2,y),(x+2,y)]).buffer(.13),*[B(x+d-.35,y+e-.35,x+d+.35,y+e+.35) for d,e in((-.6,-.8),(.8,-.8),(-1.3,.7),(0,.7),(1.3,.7))]]),.05,back(.28))
    x,y=U(.94),V(.785);ex('ico',unary_union([B(x-2.1,y-.5,x+2.1,y-.15),*[B(x-2.1+i*1.55,y+.25,x-1+i*1.55,y+.6) for i in range(3)]]),.05,back(.28))
    x,y=U(.598),V(.14);ex('ico',unary_union([B(x-1.2,y-.1,x+1.2,y+1.7),Point(x,y-.3).buffer(1).difference(Point(x,y-.3).buffer(.65)).difference(B(x-2,y,x+2,y+2))]),.05,back(.28))
    # ---- Deckel mit Fuge, Innenraum, Füße
    up=lambda y:fr(0,y,0,(1,0,0),(0,0,-1),(0,1,0))
    ex('top',B(-W/2+R,-D/2+2,W/2-R,D/2-4),.05,up(H-.06));ex('icod',B(-W/2+R,D/2-4.5,W/2-R,D/2-4),.08,up(H-.07))
    ex('dark',B(-W/2+4,-D/2+13,W/2-4,D/2-13),24,up(5))
    for sx in(-1,1):
        for sy in(-1,1):ex('foot',rr(sx*(W/2-44),sy*(D/2-16),14,8,3),YB and H-YB+.02,up(0))
    S=T.Scene()
    for m,l in G.items():
        if l:
            t=T.util.concatenate(l);t=T.Trimesh(t.vertices/1000,t.faces,process=False);t.visual=T.visual.TextureVisuals(material=MAT[m]);S.add_geometry(t,node_name=m,geom_name=m)
    b=S.export(file_type='glb');print('Größe mm',np.round((S.bounds[1]-S.bounds[0])*1000,2),'Dreiecke',sum(len(g.faces) for g in S.geometry.values()),'KB',len(b)//1024)
    p=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/www/models/3d/lud-hp-elite-mini-800-g9.json';json.dump({'name':'model.glb','b64':base64.b64encode(b).decode()},open(p,'w'))
