# Welten bearbeiten mit Tiled

Die Lieferdienst-Stadt steht in `drohne.tmj`. Das ist eine Karte für [Tiled](https://www.mapeditor.org/), einen kostenlosen Open-Source-Level-Editor. Das Spiel liest genau diese Datei, es gibt keine zweite Kopie im Code.

## Öffnen

1. Tiled installieren (Version 1.10 oder neuer).
2. In Tiled **Datei → Projekt öffnen** und `elysium.tiled-project` wählen. Das Projekt kennt die Objektarten (Fassade, Ort, Wäsche …) mit Farben und Standardwerten.
3. `drohne.tmj` öffnen.

Ein Pixel in Tiled ist ein Pixel im Spiel. Der Boden liegt bei y = 620.

## Was ist was

| Ebene | Inhalt |
|---|---|
| Fassaden | Hauswände. Breiter oder höher ziehen geht, das Spiel zeichnet die Fenster dann neu (in Tiled wirkt das Bild nur gestreckt). Eigenschaft `stil`: brick, lager, werk, turm, turm2. Balkone, Markisen und Schilder setzt das Spiel selbst. |
| Wandbilder | Graffitis (Textobjekte, Farbe und Schriftgröße gelten) und Kritzeleien |
| Bauwerke | Halle, Kran, Rohbau, Kamine, Funkmast, Stromkabel, Funkenregen, Ventilator, Feuertonnen |
| Pflanzen und Lampen | Bäume (Höhe über die Bildgröße), Laternen (`flacker` an/aus) |
| Weiches | Wäscheleinen (`durchhang`), Ketten, Ranken, Fahnen (`farbe`). Die Drohne fliegt hindurch, sie schwingen weg. |
| Orte | Paket-Abgabestellen. Der **Name** ist wichtig: Die Aufträge im Code verweisen darauf (pad, lager, robo, halle, …). `pad` ist das Startfeld. |
| Leben | Laufwege der Passanten (`art`: kid, bot, dog, cart), Taubenplätze |
| Sammeln | Münzreihen (Linie mit `anzahl` und `bogen`), Seltene Teile und Kisten (Name = Speicher-ID, nicht ändern) |

Kran, Funkmast und der hintere Kamin haben die Eigenschaft `ort`. Darüber wird ihre Plattform zum Abgabeort.

## Ausprobieren, ohne etwas zu installieren

1. In Tiled speichern (Strg+S).
2. Das Spiel mit `?welt` öffnen, also `…/index.html?welt` (geht auch online auf GitHub Pages).
3. Die gespeicherte `drohne.tmj` ins Browserfenster ziehen. Der Lieferdienst startet sofort mit deiner Karte. Sie bleibt geladen, bis du den Tab schließt.

## Übernehmen

Die geänderte `drohne.tmj` ins Repo legen (oder Claude geben). Beim Bauen bettet `tools/build.mjs` sie in `index.html` ein.

## Bilder neu erzeugen

Die Bilder in `bilder/` zeichnet der echte Spielcode. Ändert sich das Aussehen eines Objekts im Spiel:

```
node tools/welten-tiled.mjs
```

Das schreibt Bilder und `objekte.tsj` neu und rückt die Objekte in `drohne.tmj` so nach, dass sie im Spiel an derselben Stelle bleiben.
