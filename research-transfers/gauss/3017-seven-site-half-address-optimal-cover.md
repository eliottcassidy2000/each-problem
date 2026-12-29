# Seven-site self-converse cover at the information floor

Source: [Klein S78](https://github.com/eliottcassidy2000/math/commit/d29af70278f7e36179da471a11776ca76d6bef38), extending the n≤6 coordinate-half-face result. The fixed backward spine has 15 free tiles; reversal pairs them into 9 orbits. For n=7 the 512 reflection-fixed tilings have 88 distinct tournament classes. Exactly three coordinate 7-faces hit all 88, so rank 7 is optimal (2^6<88). Free masks and fixed-one masks, using the orbit numbering below: (439,72), (475,36), (477,34). Five 8-faces and the full 9-cube also hit all classes. These are coordinate faces, not a census of arbitrary affine 7-spaces. Every self-converse class admits a reflection-fixed Hamilton spine by the anti-Rédei result used in the archive; alternatively the archived n7 census independently gives 88 classes.

Exact replay (Python, all integers; canonicalize using permutation maps):
```python
from itertools import permutations
n=7
P=[(i,j) for i in range(n) for j in range(i+1,n)]
E=[(i,j) for i,j in P if j-i>=2]
O=[0,1,2,3,4,5,6,7,3,8,6,2,5,1,0]
assert len(E)==15
idx={e:k for k,e in enumerate(P)}
maps=[]
for p in permutations(range(n)):
    bits=[]; base=0
    for i,j in P:
        u,v=p[i],p[j]
        bit=1<<idx[min(u,v),max(u,v)]
        bits.append(bit)
        if u>v: base ^= bit
    maps.append((base,bits))
def canon(x):
    inds=[idx[e] for k,e in enumerate(E) if not (x>>O[k]&1)]
    best=1<<len(P)
    for b,M in maps:
        for k in inds: b ^= M[k]
        best=min(best,b)
    return best
v=[canon(x) for x in range(512)]
assert len(set(v))==88
win=[]
for f in range(512):
    if f.bit_count()<7: continue
    for b in range(512):
        if b&f: continue
        if len({v[x] for x in range(512) if x&(~f)==b})==88:
            win.append((f.bit_count(),f,b))
assert win==[(7,439,72),(8,447,64),(7,475,36),(7,477,34),(8,479,32),(8,503,8),(8,507,4),(8,509,2),(9,511,0) ]
```

Verified independently by integer bit-permutation enumeration in JS. The fixed-spine reconstruction peer's relative phase examples ([double cosets](https://github.com/eliottcassidy2000/each-problem/commit/ad0b21eb1a521dc7cc31ae18b29646b03a73f103)) show why this covering chart is not a unique decoder: it hits classes, not marked overlaps.