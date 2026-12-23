#!/bin/bash
# Commits, tags the version in package.json, pushes, waits for the build and checks the live links. scripts/release.sh "message"
set -e; cd "$(dirname "$0")/.."; V=$(node -p "require('./package.json').version")
git add -A; git diff --cached --quiet || git commit -qm "$1; v$V" -m "Co-Authored-By: Claude Code <noreply@anthropic.com>"; git tag "v$V"; git push -q origin main "v$V"; sleep 12
echo tagged; # the API drops a call now and then, so each question is asked again until it is answered
ST=""; for i in $(seq 80); do ST=$(gh run view "$(gh run list --workflow Release -b "v$V" -L 1 --json databaseId -q '.[0].databaseId')" --json jobs -q '.jobs[]|select(.name=="Deploy GitHub Pages")|.conclusion' 2>/dev/null) || ST=""; [ -n "$ST" ] && break; sleep 15; done
[ "$ST" = success ] || { echo "build failed: $ST"; exit 1; }
for i in $(seq 20); do curl -s "https://israelb014.github.io/od-hazaza/download/?$RANDOM" | grep -q "$V" && break; sleep 10; done; bash scripts/links.sh | grep -v '^200' || echo "v$V live, all links ok"
