# AGENTS.md: AI-ddys elysium

Ein 16-Bit-Browserspiel als PWA auf GitHub Pages. Vanilla JS mit Canvas, ohne Framework. Die Texte im Spiel und die Kommunikation mit dem Autor sind auf Deutsch.

## Arbeitsablauf

- **Nur `src/` bearbeiten.** `index.html` wird gebaut und nie von Hand geändert.
- `node tools/build.mjs` baut `index.html` aus `src/shell.html`, `src/style.css` und `src/js/*.js`. Die Module werden in Dateinamen-Reihenfolge aneinandergehängt.
- `npm run check` prüft, ob der Build aktuell ist, und führt Lint und Smoke-Test aus.
- `npm run test:bots` lässt die Balance-Bots für alle Minispiele laufen (Fahrrad, Lieferdienst, Gleiter, Rakete). Es gibt zwei Sorten:
  - **Profi-Bots** reagieren sofort und zeigen, dass etwas schaffbar ist.
  - **Menschliche Bots** reagieren 0,25 s verzögert, zittern und korrigieren schwächer. Gegenproben wie Dauergas oder „gar nicht gegensteuern“ dürfen nicht gewinnen.
  - Nach jeder Änderung am Spielgefühl laufen lassen. Fällt ein menschlicher Bot durch, ist das Spiel vermutlich zu schwer geworden. Fällt eine Gegenprobe durch, ist es zu leicht geworden.
  - Der Zufall hat in den Bots einen festen Startwert. Bei gleichem Code kommt immer dasselbe heraus, ein roter Bot hat also eine echte Ursache. `SEED=<Zahl> npm run test:bots` probiert einen anderen Verlauf aus.
- Der Smoke-Test enthält eine **Touch-Probe**: Sie drückt Touch-Knöpfe mit echten Fingern (wie am Handy). Neue Knöpfe, die während eines Laufs auftauchen oder verschwinden, gehören dort hinein.
- Im Cloud-Container braucht Playwright `CHROME_PATH=/opt/pw-browsers/chromium`.
- Screenshots vom Smoke-Test landen in `tests/out/`. Schau sie dir nach jeder sichtbaren Änderung an.
- Veröffentlichen geht mit `./deploy.sh "Nachricht"`. Das Skript baut, lintet, testet, zählt die Cache-Version in `sw.js` hoch, committet und pusht. GitHub Pages liefert den Repo-Root aus.
- Das Claude-Artifact (Vorschau) muss danach extra mit `index.html` veröffentlicht werden.

## Architektur

- Alle Module teilen sich einen gemeinsamen Block-Scope: `00-core.js` öffnet `{` und `17-hauptschleife.js` schließt ihn.
- Die Module in `src/js/` (`npm run lint` prüft, dass diese Liste vollständig ist):
  - `00-core.js`: Canvas, Zeichenhelfer, Zufall
  - `01-spielstand.js`: Spielstand `S`, `fresh()`, Speichern
  - `02-ton.js`: Soundeffekte
  - `03-kosmetik.js`: prozedurale Items, Kisten
  - `04-figur.js`: Spielfigur `avatar` und Teile
  - `05-szenen-bausteine.js`: Elysium, Titel-Logo und andere Szenen-Bausteine
  - `06-szenen.js`: Story-Szenen `SCN` und `SCENEDRAW`, Titel-Nacht `sceneNight`, Hub `sceneHub`
  - `07-eingabe.js`: Tastatur und Touch-Steuerung
  - `08-ui.js`: HTML-Oberfläche, Titel und Menüs
  - `09-cheats.js`: Cheat-Menü
  - `10-werkstatt-skilltree.js`: Upgrades und Werkstatt
  - `11-lauf.js`: Gemeinsames für alle Minispiele (Pause, HUD, Partikel)
  - `12-fahrrad.js`: Fahrrad
  - `13-drohne.js`: Lieferdienst
  - `14-rakete.js`: Raketenstart und Mondlandung
  - `15-gleitflug.js`: Gleiter
  - `16-ende-eines-laufs.js`: Ergebnis und Belohnungen (`finish`)
  - `17-hauptschleife.js`: `frame()` und Rendern je nach `mode`
- Die Welt des Lieferdienstes ist eine Tiled-Karte: `src/welten/drohne.tmj` mit Kachelsatz `objekte.tsj` (Bilder in `src/welten/bilder/`). `build.mjs` bettet beide als `WELT_TILED` ein, `weltDrohne()` in `13-drohne.js` übersetzt sie, `dWorld()` setzt die Tabellen (`DBG`, `DLOCR`, `WD` …). Positionen von Gebäuden und Deko gehören in die Karte, nicht in den Code. Nach Änderungen am Aussehen eines Kartenobjekts `node tools/welten-tiled.mjs` laufen lassen. Anleitung für den Autor: `src/welten/LIESMICH.md`.
- Fertige Bilder liegen in `src/sprites/` (Anleitung: `src/sprites/LIESMICH.md`). `build.mjs` bettet sie ein, `spr('name')` liefert das Bild, sobald es geladen ist. Fremde Grafiken immer mit Lizenz in `CREDITS.md` eintragen. Die Fassaden im Lieferdienst sind ein gekacheltes Ruinen-Hochhaus.
- **Neue Top-Level-Namen müssen eindeutig sein.** Kurze Namen wie `CR`, `BR` und `TR` sind schon vergeben. `npm run lint` meldet doppelte Namen.
- Der Canvas hat intern 320×180 Pixel und wird hochskaliert.
- Die Zeichenhelfer aus `00-core.js`:
  - `P(x,y,w,h,c)` füllt ein Rechteck.
  - `px` setzt einen einzelnen Pixel.
  - `L` zeichnet eine Linie.
  - `D` zeichnet eine gefüllte Scheibe, `O` einen Kreis.
  - `TX` schreibt Text mit Umriss.
  - `mk(w,h,fn)` zeichnet auf einen Offscreen-Canvas, `cache` hält solche Bilder.
  - `hash(n)` liefert einen deterministischen Zufallswert.
- Die globale Zustandsmaschine `mode` kennt diese Werte: `title`, `editor`, `story`, `hub`, `shop`, `bike`, `drone`, `glide`, `fly` (Rakete), `pause`, `result` und `crate`.
- `frame()` in `17-hauptschleife.js` simuliert mit festem Zeitschritt und rendert dann je nach `mode`.
- Die HTML-Oberfläche liegt über dem Canvas:
  - `setUI(html, cls)` setzt sie.
  - Buttons tragen `data-a="aktion"`, und Aktionen werden mit `A('aktion', fn)` registriert.
- Der Spielstand `S` liegt in `localStorage` unter `vom-schrott-zum-mond-v1`. Wichtige Felder:
  - `lvl`, `xp`, `coins`
  - `found`: seltene Teile
  - `u`: Upgrades nach ID
  - `best`, `bestD`, `bestG`, `bestGd`, `bestR`: Rekorde
  - `seen`: bereits gesehene Storys
  - `inv`: Kosmetik-Seeds
  - `crates`: ungeöffnete Kisten
  - `av`: Figur, mit `av.wear = {k,h,r}`
- Neue Felder kommen in `fresh()`, damit alte Spielstände weiter funktionieren.
- Touch-Knöpfe entstehen in `setTouch(m)`. Es lässt vorher alle gehaltenen Eingaben los (`releaseHeld`), weil ein Knopf, der unter dem Finger verschwindet, sein Loslassen nie bekommt.
- **Jedes Fahrzeug wird nur an einer Stelle gezeichnet** und in Minispiel, Hub, Story und Garderobe wiederverwendet (beim Gleiter `gliderSprite`). Ändert sich das Aussehen, ändert es sich überall gleichzeitig.

## Story

- `SCN[i]` in `06-szenen.js` enthält die Story-Einträge, `SCENEDRAW[i]` die Funktion, die die Szene zeichnet.
- Alle Szenen sind **stumm**: Sie haben `silent:1`, `dur:[...]` pro Einstellung und leere `lines`. Erzählt wird mit nonverbalem Slapstick, ganz ohne Text.
- Die Reihenfolge der Szenen:
  - 0: Schrottplanet. Eine Dose fällt auf den Kopf.
  - 1: Werkstatt mit Tafel.
  - 2: Erste Drohne. Klebeband, die Katze wird rasiert.
  - 3: Gleiter. Ein Papierflieger, dann ein Windstoß.
  - 4: Elysium. Verlassene Stadt, Flyer „TO THE MOON“.
  - 5: Mond. Freiheitsstatue, Kniefall, Abspann mit tanzender Banane.
- **Die Freiheitsstatue ist der Twist am Ende.** Sie erscheint nur in Szene 5 und nirgends vorher, auch nicht als Andeutung im Raketenspiel. Auf dem Mond im Minispiel liegen stattdessen Anspielungen auf andere Sci-Fi-Filme (UFO, Monolith, Rover).
- „Anspielungen“ meint beim Autor meist Anspielungen auf Filme und Popkultur, nicht Andeutungen auf die eigene Story.

## Glossar

Diese Begriffe benutzt der Autor so:

- **Elysium**: die schwebende Steampunk-Stadt, gezeichnet mit `elysium(cx,cy,t,s)`.
- **„der Mond“ im Hub/Himmel**: der schwache gelbe Schein *hinter* Elysium, der zu `elysium()` gehört. Kein eigener Mond.
- **Startbildschirm / Titel**: der allererste Bildschirm mit dem Schriftzug „AI-ddys elysium“ in einer Nachtszene mit Lagerfeuer (`mode` `title`, `showTitle`, `sceneNight`, `titleLogo`). Das ist **nicht** der Hub.
- **Hub**: das Hauptmenü nach dem Titel, mit Werkstatt-Hütte, Katze, Fahrrad, Gleiter und Startrampe (`sceneHub`).
- **Werkstatt**: einerseits die Hütte im Hub, andererseits das Upgrade-Menü (`showShop`) mit den Zweigen Fahrrad, Drohne, Gleiter, Allgemein und Rakete.
- **Spiegel**: der Figuren-Editor (`showEditor`).
- **Garderobe**: das Kosmetik-Inventar (`showWardrobe`).
- **Gleiter**: hat den früheren Heli ersetzt. Die IDs `h1` bis `h5` und die Aktion `heli` sind Altlasten und bedeuten Gleiter.
- **Lieferdienst**: das Drohnen-Minispiel. Eine erkundbare, verwilderte Schrottstadt mit Startfeld in der Mitte und Zwei-Daumen-Steuerung.
- **Startrampe**: der Raketenturm als Silhouette auf dem Müllberg im Hintergrund des Hubs (`farPad`).
- **Seltene Teile**: `S.found`. Sie schalten Teile im Spiegel frei.
- **Kisten**: Drops aus den Minispielen. Sie enthalten prozedurale Kosmetik (`itemGen(seed)`) in vier Seltenheiten: Gewöhnlich, Selten, Episch, Legendär.
- **Cheats**: 5× auf die Katze im Hub tippen (oder 5× auf den Titel über dem Spiel). Einen sichtbaren Cheat-Button gibt es absichtlich nicht.

## Zusammenarbeit

- Bei Story- und Design-Ideen will der Autor erst Vorschläge mit Varianten sehen, bevor gebaut wird.
- Entwürfe für Figuren und Fahrzeuge zeichnen wie im Spiel: in der Seitenansicht des Spiels, in Spielgröße und mit der echten Spielfigur samt Kleidung, nicht mit einem Platzhalter-Kopf. Schräge Ansichten und hochskalierte Skizzen führen sonst zu mehreren Nachbesserungsrunden.
- Bei mehrdeutigen Bildbeschreibungen lieber kurz nachfragen oder nachsehen, was gemeint ist, statt etwas Neues zu zeichnen.
- Das Spiel ist öffentlich. Echte Namen kommen nicht in die Credits, dort steht „AI-ddy“.
