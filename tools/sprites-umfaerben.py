#!/usr/bin/env python3
# Färbt Sprites aus freien Packs in die Spielpalette um (braucht Pillow).
import sys
from PIL import Image
H=lambda h:tuple(int(h[i:i+2],16) for i in (1,3,5))
RAMP=[H(c) for c in ['#120c18','#1e1420','#2a1a1c','#3a2422','#4a3020','#5e3a24','#7a4428','#8a4a22','#a85a2e','#c8703a','#d8a845','#efe4c8']]
LITE=[H(c) for c in ['#c8703a','#f2c14e','#ffd27a','#fff3b0']]
def recolor(im,lo=0,hi=.75,shift=.05,mix=.55,nolite=False):
    im=im.convert('RGBA');px=im.load()
    for y in range(im.height):
        for x in range(im.width):
            r,g,b,a=px[x,y]
            if not a: continue
            R,G,B=r/255,g/255,b/255;mx=max(R,G,B);mn=min(R,G,B);l=.3*R+.55*G+.15*B;s=(mx-mn)/mx if mx else 0
            if s>.45 and mx>.6 and not nolite: c=LITE[min(3,int(l*4.5))]
            else:
                t=(l-lo)/(hi-lo)+shift;t=max(0,min(.999,t));c=RAMP[int(t*len(RAMP))]
            px[x,y]=tuple(int(o*(1-mix)+n*mix) for o,n in zip((r,g,b),c))+(a,)
    return im
def nat(p): im=Image.open(p).convert('RGBA'); return im.resize((im.width//4,im.height//4),Image.NEAREST)

# Erzeugt src/sprites/*.png aus dem entpackten CraftPix-Pack (siehe src/sprites/LIESMICH.md).
# python3 tools/sprites-umfaerben.py <Ordner mit PNG/Postapocalypce1..4>
if __name__=='__main__':
    import os
    src=sys.argv[1]; out=os.path.join(os.path.dirname(__file__),'..','src','sprites')
    P=lambda n,f:nat(os.path.join(src,'PNG','Postapocalypce'+n,'Bright',f))
    # Ruinen-Hochhaus für die Fassaden
    recolor(P('2','houses.png').crop((175,0,365,270))).save(os.path.join(out,'ruine-hochhaus.png'))
    # Ruinen-Silhouetten für die Kulisse, flach eingefärbt
    def flat(im,fill,edge):
        im=im.crop(im.getbbox());px=im.load()
        cs=sorted({px[x,y][:3] for x in range(im.width) for y in range(im.height) if px[x,y][3]},key=sum)
        for y in range(im.height):
            for x in range(im.width):
                if px[x,y][3]: px[x,y]=(H(fill) if px[x,y][:3]==cs[0] else H(edge))+(255,)
        return im
    flat(P('2','houses&trees_bg.png'),'#3e2a34','#4e3440').save(os.path.join(out,'kulisse-fern.png'))
    flat(P('1','ground&houses_bg.png'),'#4a2f30','#6a3e36').save(os.path.join(out,'kulisse-nah.png'))
