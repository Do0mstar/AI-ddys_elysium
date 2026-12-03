# AI-ddys elysium

Ein kleines 16-Bit-Browserspiel: Vom Schrottplaneten mit Fahrrad, Drohne und Gleiter nach Elysium und mit der Rakete zum Mond.

Spielen: https://do0mstar.github.io/AI-ddys_elysium/

Am Handy: Seite öffnen, dann im Browsermenü „Zum Startbildschirm hinzufügen“.

## Entwicklung

Der Quellcode liegt in `src/`, `index.html` wird daraus gebaut.

```sh
npm install
npm run build        # index.html bauen
npm run check        # Build aktuell? Lint, Smoke-Test
npm run test:bots    # Balance-Bots (Fahrrad, Gleiter)
./deploy.sh "Nachricht"   # bauen, prüfen, Cache-Version hochzählen, pushen
```

Mehr zur Struktur in [AGENTS.md](AGENTS.md).
