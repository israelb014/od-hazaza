#!/bin/bash
# After a release: every link on the live download page must answer, and every file must have a real size.
B=https://israelb014.github.io/od-hazaza; curl -s "$B/download/" -o /tmp/dl.html; echo "page version: $(grep -o '<bdi>[0-9.]*</bdi>' /tmp/dl.html | head -1)"
for u in $(grep -o 'href="https[^"]*"\|src="\.\./[^"]*"\|srcset="\.\./[^"]*"' /tmp/dl.html | sed 's/^[a-z]*="//;s/"$//;s#^\.\./#'"$B"'/#') "$B/" "$B/sw.js" "$B/manifest.webmanifest"; do curl -sIL -o /dev/null -w '%{http_code} %header{content-length} ' "$u"; echo "$u"; done
