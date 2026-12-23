#!/bin/bash
# The eight world pictures of the download page, cut from the running game (needs the dev server).
set -e; cd "$(dirname "$0")/.."; node scripts/worlds.mjs shots/ww 390 844 2 9,13,16
python3 -c "
from PIL import Image
for w,l in zip(range(1,9),['16','09','13','13','09','16','13','16']): Image.open(f'shots/ww-{w}-{l}.png').convert('RGB').crop((10,520,770,1160)).resize((570,480),Image.LANCZOS).save(f'public/media/w{w}.jpg',quality=80,optimize=True)"
