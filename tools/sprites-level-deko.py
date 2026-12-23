#!/usr/bin/env python3
# Erzeugt die Deko, die nur auf einer Fahrrad-Strecke vorkommt (braucht Pillow).
# python3 tools/sprites-level-deko.py <Ordner mit den Original-Dateien>
# Erwartete Dateien (alle von opengameart.org, Quellen in CREDITS.md):
#   cars_0_0.png (Wrecked Cars), hawk.gif (Birds), roughprops_all.png (Rough Industrial Props),
#   platformerTileset-1.png (Platformer Tileset), oil_geyser.gif (Oil Geyser),
#   ToxicBarrelAnimation.png (Toxic Barrel Drip)
import os, sys
from PIL import Image, ImageSequence
sys.path.insert(0, os.path.dirname(__file__))
from importlib import import_module
recolor = import_module('sprites-umfaerben').recolor

def halb(im):
    # Halbe Größe: jeweils 2x2 Pixel zusammenfassen, Transparenz scharf halten
    im = im.convert('RGBA'); s = im.resize((im.width//2, im.height//2), Image.BOX); px = s.load()
    for y in range(s.height):
        for x in range(s.width):
            r, g, b, a = px[x, y]; px[x, y] = (r, g, b, 255) if a > 140 else (0, 0, 0, 0)
    return s

def reihe(bilder):
    w = sum(b.width for b in bilder); h = max(b.height for b in bilder)
    out = Image.new('RGBA', (w, h)); x = 0
    for b in bilder: out.paste(b, (x, h-b.height)); x += b.width
    return out

if __name__ == '__main__':
    src = sys.argv[1]; out = os.path.join(os.path.dirname(__file__), '..', 'src', 'sprites')
    o = lambda n: os.path.join(out, n + '.png'); s = lambda n: os.path.join(src, n)
    # Schrotthügel: vier Schrottautos (gleich breit, damit das Spiel sie per Index findet) und ein Greifvogel
    cars = Image.open(s('cars_0_0.png'))
    autos = [recolor(halb(cars.crop(b)), shift=-.2, mix=.75, nolite=True) for b in [(4, 4, 179, 78), (180, 1, 344, 65), (1, 79, 176, 129), (176, 65, 353, 129)]]
    w = max(a.width for a in autos); h = max(a.height for a in autos); sheet = Image.new('RGBA', (w*4, h))
    for i, a in enumerate(autos): sheet.paste(a, (i*w + (w-a.width)//2, h-a.height))
    sheet.save(o('deko-autos'))
    hawk = [halb(f.convert('RGBA')) for f in ImageSequence.Iterator(Image.open(s('hawk.gif')))][:5]
    reihe(hawk).save(o('deko-greif'))
    # Schrottwerk: Tank, Stahlkisten und Fässer, dazu ein Stahlpfeiler
    pr = Image.open(s('roughprops_all.png'))
    teile = [halb(pr.crop(b)) for b in [(7, 7, 48, 74), (58, 7, 94, 55), (104, 7, 152, 55), (161, 7, 201, 47), (56, 71, 79, 105), (91, 71, 114, 105)]]
    w = max(t.width for t in teile); h = max(t.height for t in teile); sheet = Image.new('RGBA', (w*len(teile), h))
    for i, t in enumerate(teile): sheet.paste(t, (i*w + (w-t.width)//2, h-t.height))
    sheet.save(o('deko-werk'))
    Image.open(s('platformerTileset-1.png')).convert('RGBA').crop((0, 0, 32, 48)).save(o('deko-pfeiler'))
    # Ölsee: sprudelnde Ölquelle (Bilder ohne Gesicht) und tropfendes Giftfass
    gey = [f.convert('RGBA') for f in ImageSequence.Iterator(Image.open(s('oil_geyser.gif')))]
    reihe([gey[i] for i in (2, 3, 4)]).save(o('deko-oelquelle'))
    tb = Image.open(s('ToxicBarrelAnimation.png')).convert('RGBA')
    reihe([tb.crop((x, y, x+16, y+16)) for y in (0, 16) for x in (0, 16)]).save(o('deko-giftfass'))
