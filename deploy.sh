#!/usr/bin/env bash
# Baut, prüft und veröffentlicht das Spiel auf GitHub Pages.
#   ./deploy.sh "Commit-Nachricht"
# Optional: MIRROR=/pfad/zum/ordner kopiert index.html und sw.js zusätzlich dorthin.
set -euo pipefail
cd "$(dirname "$0")"
msg="${1:?Bitte eine Commit-Nachricht angeben}"
node tools/build.mjs
npm run --silent lint
npm test --silent
# Cache-Version des Service Workers hochzählen, damit Handys die neue Version laden
n=$(grep -o "elysium-v[0-9]*" sw.js | grep -o "[0-9]*$")
perl -pi -e "s/elysium-v$n\b/elysium-v$((n+1))/" sw.js
echo "Cache-Version: elysium-v$((n+1))"
if [ -n "${MIRROR:-}" ]; then cp index.html sw.js "$MIRROR"/; echo "Kopie in $MIRROR"; fi
git add -A
git commit -m "$msg"
for i in 1 2 3 4; do git push -u origin HEAD && break; sleep $((i*2)); done
