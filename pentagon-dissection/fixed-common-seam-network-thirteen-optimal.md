# Thirteen straight strokes are optimal throughout the fixed common seam network

Source: [Lagrange's 294-cell reconstruction](https://github.com/eliottcassidy2000/each-problem/blob/5d7e8330301803417a40f8782945234caebfcc87/pentagon-dissection/contractible-four-sets-exact-reconstruction.py) and [independent coverage/contractibility replay](https://github.com/eliottcassidy2000/each-problem/commit/89c907ccfafdab8ce0c662d531a6627bbb606adc). December 31, 2026. This strengthens the [fixed-repaired-set minimality theorem](https://github.com/eliottcassidy2000/each-problem/commit/8b7aea8d04827f78b65d8eb3deb9809c847335a9).

Fix those 294 reference polygons and their four congruent placements. Let P be the physical boundary network, the union of the four signed color boundaries (rim included), NOT the union of all individual subdivision outlines. The allowed template network is A=intersection_i g_i^{-1}(P). Any new segment of a congruent repair restricted to this network is a straight subinterval of A. We allow arbitrary rerouting anywhere in A, not merely inside the previous 13-stroke union.

## Exact certificate

Four-channel signed sweeps after pulling back each physical color give 388 supporting lines examined, 305 maximal positive-length intervals in A, 1789 split vertices, and 11 base components. Contracting the base components leaves 64 intervals with at least one nonloop elementary edge. Removing each of the 64 useful intervals in turn while retaining ALL the others yields exactly 13 failures. Label the terminal components by the increasing least split-vertex indices in the exact coefficient order. The original strokes, in order, lie on the following mandatory maximal intervals (zero-based among useful intervals):

|stroke|interval rank|separated terminal(s)|
|---:|---:|---|
|1|3|8|
|2|7|3|
|3|48|1,5|
|4|58|4|
|5|31|5|
|6|23|6|
|7|13|10|
|8|8|3|
|9|56|10|
|10|28|6 and 7 separately, plus all others|
|11|34|9|
|12|5|9,10,11|
|13|54|9|

All 13 supporting lines are distinct. Since removing any one disconnects named base terminals, every admissible connected repair must use that line. A straight stroke can pay for only one line. Therefore at least 13 strokes are necessary even just for connectivity, and the original contractible 13-stroke witness attains this bound.

The graph reduction is exact for connectivity. On each line the signed boundary of a color is nonzero precisely where it has a physical boundary; artificial interior polygon edges cancel. Intersection is evaluated by simultaneous counters, not by intersecting line names. Noncollinear proper crossings of physical polygon boundaries cannot occur in the interior of two edges of convex cells with disjoint interiors; in the case of a junction at an endpoint the point is one of the listed physical vertices. Maximal interval endpoints and all original stroke endpoints are also added. Isolated allowed points cannot connect distinct components without a positive-length incident interval. Thus splitting at listed vertices and contracting connected polygon components does not remove any possible alternate connection; discarding a loop is safe. This result is limited to the fixed reference polygons, the four placements and the stated common boundary network. It does not optimize alternative bases, placements or the original unpublished animation mesh.

## Independent replay

Run with the source reconstruction above saved next to this script under its original filename. The source code defines exact Q(t) arithmetic in the integer-scaled coordinates and checks coverage. The script below reuses only those definitions and data, then independently performs the signed sweep and deletion census.

```python
from pathlib import Path
from collections import defaultdict, Counter
source=Path("contractible-four-sets-exact-reconstruction.py").read_text()
# Load data and definitions, without executing the earlier verifier.
exec(source[:source.index("# Record signed changes")])
def pull(p,i):
    if i%2: p=reflect(p)
    if i>=2: p=add(pivot,turn(turn(turn(sub(p,pivot)))))
    return p
physical=[[[move(p,i) for p in c] for c in C] for i in range(4)]
lines=defaultdict(lambda:defaultdict(Counter))
for i in range(4):
    for j in range(4):
        for c in physical[j]:
            for x,y in sides(c):
                p,q=pull(x,i),pull(y,i)
                ev=lines[line(p,q)]
                ev[p][4*i+j]+=1
                ev[q][4*i+j]-=1
allowed=[]
for l, ev in lines.items():
    t=Counter(); start=None
    for p in sorted(ev,key=K):
        t.update(ev[p])
        ok=all(any(t[4*i+j] for j in range(4)) for i in range(4))
        if ok and start is None: start=p
        elif not ok and start is not None:
            allowed.append((l,start,p)); start=None
    assert start is None and not any(t.values())
assert len(lines)==388 and len(allowed)==305
V=sorted({p for color in physical for c in color for p in c}
         | {p for _,p,q in allowed for p in (p,q)}
         | {p for e in S for p in e}, key=K)
assert len(V)==1789
def split(p,q):
    if compare(p,q)>0: p,q=q,p
    vs=[i for i,x in enumerate(V) if compare(p,x)<=0 and
        compare(x,q)<=0 and side(p,q,x)==0]
    assert V[vs[0]]==p and V[vs[-1]]==q
    return list(zip(vs,vs[1:]))
class UF:
    def __init__(self): self.a=list(range(len(V)))
    def find(self,i):
        while self.a[i]!=i:
            self.a[i]=self.a[self.a[i]]
            i=self.a[i]
        return i
    def union(self,i,j):
        i,j=self.find(i),self.find(j)
        self.a[max(i,j)]=min(i,j)
base=UF(); BV=set()
for c in C:
    for e in sides(c):
        for i,j in split(*e):
            base.union(i,j); BV.update((i,j))
term=sorted({base.find(i) for i in BV})
assert len(term)==11
useful=[]
for l,p,q in allowed:
    E=[(base.find(i),base.find(j)) for i,j in split(p,q)]
    E=[(i,j) for i,j in E if i!=j]
    if E: useful.append((l,p,q,E))
assert len(useful)==64
def groups(skip):
    u=UF()
    for k,(_,_,_,E) in enumerate(useful):
        if k!=skip:
            for i,j in E: u.union(i,j)
    g=defaultdict(list)
    for k,i in enumerate(term,1): g[u.find(i)].append(k)
    return sorted(g.values())
assert groups(-1)==[list(range(1,12))]
mandatory=[i for i in range(64) if len(groups(i))>1]
assert mandatory==[3,5,7,8,13,23,28,31,34,48,54,56,58]
assert len({useful[i][0] for i in mandatory})==13
ranks=[]
for p,q in S:
    l=line(p,q)
    if compare(p,q)>0: p,q=q,p
    i,= [i for i,(m,a,b,E) in enumerate(useful)
         if m==l and compare(a,p)<=0 and compare(q,b)<=0]
    ranks.append(i)
    print(i,groups(i))
assert ranks==[3,7,48,58,31,23,13,8,56,28,34,5,54]
assert sorted(ranks)==mandatory
```

The independent JavaScript replay used the same exact coefficient operations with integer-scaled points and separately implemented union-find, yielding every count and partition above. No numerical tolerances were used.
