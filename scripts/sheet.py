import sys
from PIL import Image
out, cols, w, *fs = sys.argv[1:]; cols=int(cols); w=int(w)
ims=[Image.open(f).convert('RGB') for f in fs]; ims=[i.resize((w,round(i.height*w/i.width)),Image.LANCZOS) for i in ims]
rows=[ims[i:i+cols] for i in range(0,len(ims),cols)]; H=[max(i.height for i in r) for r in rows]
s=Image.new('RGB',(cols*w+(cols-1)*6,sum(H)+6*(len(rows)-1)),'#444'); y=0
for r,h in zip(rows,H):
    for k,i in enumerate(r): s.paste(i,(k*(w+6),y))
    y+=h+6
s.save(out,quality=90)
