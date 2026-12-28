"""Setzt die eigenen Gerätemodelle (NUC, HP Elite Mini, Blackmagic-Fronten) als einen Block in die Ausgangsseite ein: python3 original.py EIN AUS
Beim Umbau zur App nimmt umbau.py den Block wieder heraus, weil die App dieselben Teile aus neu.js und fronten.js bekommt."""
import sys,os,re;sys.dont_write_bytecode=True
A='/*MODELLE-ANFANG*/';E='/*MODELLE-ENDE*/';d=os.path.dirname(os.path.abspath(__file__))
def block():
    n=open(d+'/neu.js',encoding='utf8').read();L=n.split('\n')
    def ab(anf,bis):
        i=next(k for k,l in enumerate(L) if l.startswith(anf));j=next(k for k in range(i+1,len(L)) if L[k].startswith(bis));return '\n'.join(L[i:j])
    t=[ab('/* NUC 13 Pro (Slim): eigenes','/* Stecker immer passend'),'let uiSnapNuc;',ab('/* NUC: jeder Anschluss bekommt','/* Kabel mit altem'),'{const f=buildCables3D;buildCables3D=function(){try{uiSnapNuc()}catch(e){console.warn(e)}return f()}}',n[n.index('/* HP Elite Mini 800 G9: eigenes'):].rstrip(),open(d+'/fronten.js',encoding='utf8').read().rstrip()]
    return A+'\n(()=>{\n'+'\n'.join(t)+'\n})();\n'+E
def ohne(s):
    """Block entfernen; Rückgabe (Seite, wurde von Hand geändert)"""
    m=re.search(re.escape(A)+r'.*?'+re.escape(E)+r'\n?',s,re.S)
    if not m:return s,False
    return s[:m.start()]+s[m.end():],m.group(0).strip()!=block().strip()
if __name__=='__main__':
    s,_=ohne(open(sys.argv[1],encoding='utf8').read());i=s.rindex('</script></body></html>');open(sys.argv[2],'w',encoding='utf8').write(s[:i]+block()+'\n'+s[i:])
