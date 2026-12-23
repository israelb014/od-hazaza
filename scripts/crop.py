"""Crops the board out of phone screenshots (390x844 at 2x) into one row. crop.py out.jpg files..."""
import sys
from PIL import Image
f=sys.argv[2:];o=Image.new('RGB',(780*len(f),740))
for i,p in enumerate(f): o.paste(Image.open(p).convert('RGB').crop((0,470,780,1210)),(i*780,0))
o.resize((o.width*2//3,o.height*2//3)).save(sys.argv[1],quality=88)
