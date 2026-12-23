#!/bin/bash
# Commits, tags the version in package.json, pushes, waits for the build and checks the live links. scripts/release.sh "message"
set -e; cd "$(dirname "$0")/.."; V=$(node -p "require('./package.json').version")
git add -A; git diff --cached --quiet || git commit -qm "$1; v$V" -m "Co-Authored-By: Claude Code <noreply@anthropic.com>"; git tag "v$V"; git push -q origin main "v$V"; sleep 12
echo tagged; ID=$(gh run list --workflow Release -L 1 --json databaseId -q '.[0].databaseId'); gh run watch "$ID" --exit-status >/dev/null || { echo "build failed $ID"; exit 1; }
for i in $(seq 20); do curl -s "https://israelb014.github.io/od-hazaza/download/?$RANDOM" | grep -q "$V" && break; sleep 10; done; bash scripts/links.sh | grep -v '^200' || echo "v$V live, all links ok"
