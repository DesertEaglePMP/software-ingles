# Une lo medido en referencia-medir.mjs. Uso: python referencia-unir.py salida.json calr*.out
import json,sys
from collections import defaultdict
D=defaultdict(list)
for f in sys.argv[2:]:
    for w,r,v in json.load(open(f)):
        if isinstance(w,str) and v>-9999:D[w,r].append(v)
O=defaultdict(dict)
for (w,r),v in sorted(D.items()):
    v.sort()
    if len(v)>=8:O[w][r]=int(v[-1-len(v)//20])
json.dump(O,open(sys.argv[1],'w'),separators=(',',':'))
print(len(O),'palabras',sum(map(len,O.values())),'medidas')
