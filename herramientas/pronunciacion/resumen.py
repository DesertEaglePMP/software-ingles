import json,glob,sys
from collections import defaultdict,Counter
R=sum((json.load(open(x)) for x in glob.glob(sys.argv[1]+'.ev*')),[])
print('estado',Counter(r['st'] for r in R));ok=[r for r in R if r['st']=='ok'];c=ok
print('frases',len(c),'falsas alarmas claras/frase %.2f'%(sum(e[2] for r in c for e in r['fa'])/len(c)),'quizá/frase %.2f'%(sum(not e[2] for r in c for e in r['fa'])/len(c)),'frases sin ninguna alarma clara %.2f'%(sum(not any(e[2] for e in r['fa']) for r in c)/len(c)))
D=defaultdict(list)
for r in ok:
    if r['err']:D[r['err']['r']].append(r)
tot=[0,0,0,0]
for k,l in D.items():
    a=sum(any(h[0]==k for h in r['hit']) for r in l);s=sum(any(h[0]==k and h[1] for h in r['hit']) for r in l);w=sum(bool(r['hit']) for r in l);print(f'{k:7} {len(l)} palabra marcada {w/len(l):.2f} sonido exacto {a/len(l):.2f} claro {s/len(l):.2f}');tot=[tot[0]+len(l),tot[1]+w,tot[2]+a,tot[3]+s]
print('total',[round(x/tot[0],2) for x in tot[1:]]);print(Counter((e[0],e[1]) for r in c for e in r['fa']).most_common(12))
