# Sprites

Fertige Bilder, die das Spiel direkt zeichnet. `tools/build.mjs` bettet jede PNG hier als `SPRITES[name]` ein (Name ohne `.png`), im Code holt man sie mit `spr('name')`.

Fremde Grafiken stehen mit Lizenz in `CREDITS.md`. Neue Bilder nur aus Packs mit freier Lizenz (CC0 bevorzugt, sonst CC-BY oder OGA-BY) und immer dort eintragen.

## Herkunft

`ruine-hochhaus.png`, `kulisse-fern.png` und `kulisse-nah.png` stammen aus „Post Apocalyptic Pixel Art Backgrounds“ von CraftPix (OGA-BY 3.0). Neu erzeugen:

1. `postapocalypse_bg_pixel_png.zip` von https://opengameart.org/content/post-apocalyptic-pixel-art-backgrounds laden und entpacken.
2. `python3 tools/sprites-umfaerben.py <entpackter Ordner>` (braucht Pillow).

Das Skript verkleinert die 4×-Bilder auf echte Pixelgröße, schneidet das Hochhaus aus und färbt alles in die Rost-Palette des Spiels um.

## Ruinen-Hochhaus

`facade()` in `13-drohne.js` schneidet das Bild in Stücke (`RUI`): oben das kaputte Dach, darunter 22 px hohe Etagen, links und rechts Kanten, dazwischen 13 px breite Fensterspalten. So passt es auf jede Fassadengröße aus der Tiled-Karte.

## Fahrrad-Schrottwüste

`schrott-zacken.png` (zackige Schrottberge hinter der Strecke) und `schrott-boden.png` (Erdkante und Gestein unter der Strecke) stammen aus „Gothicvania Junk Wasteland“ von ansimuz (CC0). Sie sind in 5 Graustufen gespeichert, `tintSpr()` in `12-fahrrad.js` färbt sie je Strecke mit deren Farben ein. Neu erzeugen:

1. `junk_wastelands_files.zip` von https://opengameart.org/content/gothicvania-junk-wasteland-environment laden und entpacken.
2. `python3 tools/sprites-schrottwueste.py "<entpackt>/Junk Wastelands Files/layers"` (braucht Pillow).

## Deko nur für eine Strecke

`deko-*.png` erscheinen jeweils nur auf einer Fahrrad-Strecke (`lvlDeko()` in `12-fahrrad.js`): Schrottautos und Greifvogel im Schrotthügel, Stahlpfeiler und Industrie-Teile im Schrottwerk, Ölquellen und Giftfässer am Ölsee. Quellen und Lizenzen stehen in `CREDITS.md`. Neu erzeugen: die Originaldateien von den dort verlinkten Seiten in einen Ordner laden, dann `python3 tools/sprites-level-deko.py <Ordner>` (Dateinamen stehen oben im Skript).
