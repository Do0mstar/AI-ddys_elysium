#!/usr/bin/env python3
# Erzeugt die Graustufen-Sprites der Fahrrad-Schrottwüste (braucht Pillow).
# Quelle: „Gothicvania Junk Wasteland“ von ansimuz (CC0),
# https://opengameart.org/content/gothicvania-junk-wasteland-environment
# python3 tools/sprites-schrottwueste.py <Ordner „Junk Wastelands Files/layers“>
# Jede Farbe wird nach Helligkeit auf N Stufen verteilt und als Grau gespeichert.
# Das Spiel färbt die Stufen je Strecke ein (tintSpr in 12-fahrrad.js).
import os, sys
from PIL import Image

def stufen(im, n):
    im = im.convert('RGBA'); px = im.load()
    lum = lambda c: .3*c[0] + .55*c[1] + .15*c[2]
    cs = sorted({px[x, y][:3] for x in range(im.width) for y in range(im.height) if px[x, y][3]}, key=lum)
    lv = {c: min(n-1, i*n//len(cs)) for i, c in enumerate(cs)}
    out = Image.new('LA', im.size)
    o = out.load()
    for y in range(im.height):
        for x in range(im.width):
            p = px[x, y]
            if p[3] > 127: o[x, y] = (round(lv[p[:3]]*255/(n-1)), 255)
    return out

if __name__ == '__main__':
    src = sys.argv[1]; out = os.path.join(os.path.dirname(__file__), '..', 'src', 'sprites')
    # Zackige Schrottberge: mittlere Ebene, unten abgeschnitten
    stufen(Image.open(os.path.join(src, 'middle.png')).crop((0, 54, 336, 172)), 5).save(os.path.join(out, 'schrott-zacken.png'))
    # Boden: mittlere Kachel (Erdkante + Gestein) und das Gestein darunter, das sich wiederholt
    ts = Image.open(os.path.join(src, 'tileset.png'))
    b = Image.new('RGBA', (32, 80)); b.paste(ts.crop((64, 0, 96, 64)), (0, 0)); b.paste(ts.crop((64, 80, 96, 96)), (0, 64))
    stufen(b, 5).save(os.path.join(out, 'schrott-boden.png'))
