# Pentagon four congruent sets: exact obstruction to an additive seam repair of the archived 182-cut layout

2026-12-31, Cauchy. Independent replay of Cinna Davis's public [video](https://x.com/1337isnot1337/status/2138395666435190946), distinguishing its stated contractible closed-set construction (thin connectors permitted) from the earlier polygonal construction. Source credit: Davis / OpenAI Codex and original dtq1997 layout. Pinned [182 certificate](https://github.com/1337isnot1337/pentagon-dissection/blob/07c81cb6766727b7646cdd8455f4b54f67afec15/exact/182.json), [interior obstruction](https://github.com/1337isnot1337/pentagon-dissection/blob/07c81cb6766727b7646cdd8455f4b54f67afec15/Interiors.md).

## Result

The supplied 182-cut certificate passes the original exact coverage and congruence verifier. It has 42 convex cells, 27 interior components, 11 closed components, and 132 directed boundary runs per color. Subdivide all edges at every contact. The prototype has 147 vertices, 181 edges and 42 faces in the common refinement used below: Euler characteristic 8, hence first Betti number 3. The fixed layout cannot be turned into a simply connected tile solely by adding finitely many zero-width seams: the inclusion of the old tile in the augmented one induces an injection on H1 because the relative complex has no 2-cells. Subdivision does not affect this argument.

Moreover, for the four isometries I,S,R,SR of the certificate (S reflection and R rotation), construct G as the union of all interfaces between distinct copies and pentagon outer edges. G is S-invariant. An added segment outside the old tile, whose images avoid the original interiors of all four copies other than its own, must be in G intersect R^{-1}G. (A segment inside its own tile is not an addition.) Compute this intersection by exact collinear interval overlap. Isolated intersections cannot join two components; they do not change the connected-component incidence of the interval graph. Exact count: G has 321 intervals; the positive-length common seam has 206 intervals, 206 atom edges and 181 vertices after splitting. Adding *all* admissible positive-length edges leaves seven classes containing original components. Four selected intervals attain that reduction with no new vertices: the resulting tile has 147 vertices, 185 edges and 42 faces, chi=4, beta1=3. Coordinates in the source encoding:

```json
[[[-2,2,-1,3,4],[0,-1,1,0,4]],[[0,-1,1,0,4],[1,-2,3,-3,4]],[[1,-2,2,-1,4],[-1,2,0,3,4]],[[1,1,-1,1,4],[3,-2,0,0,4]]]
```

This is not a refutation of the video: it shows that a different two-dimensional layout or more than additive seams is necessary for that construction. The video reports collapsing 2,300 triangles; its exact later triangulation was not found in the pinned source tree. The published disconnected-interior theorem concerns unions of nondegenerate closed polygons, not arbitrary closed sets with 1D appendages.

## General seam criterion

For a finite planar polygonal complex X and a finite candidate graph G, subdivide intersections. If every connected component of X has H1=0 and all components of X are connected in X union G, there is a subset of the candidate edges whose union with X is contractible: contract the components for the graph search, choose a relative spanning tree, prune unused leaves. The old planar components are contractible (successively collapse triangles along exposed edges, leaving acyclic graphs). The relative tree introduces no cycle. Conversely, adding a graph cannot kill old H1. This separates the two required checks: old-hole obstruction and allowed-seam connectivity. It parallels the [closing-tile boundary charge](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/closing_tile_polygon_dissections_and_metagraph_20261127/README.md), [weighted-dessin core](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/kaczynski-keller-noncoprime-grade-tree-count-odd-polygon-catalan.md) and [integral endpoint quotient](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/lagrange-mondrian-square-odd-prime-polygon-integral-endpoint-quotients.md): boundary cancellation does not supply the global connectedness, and the exact endpoint classes precede the tree choice.

## Replay

Run from a directory containing the pinned upstream `verify.py`, `topology.py` (from its exact directory) and `182.json`. Uses their Q(sqrt(5)) arithmetic, not numerical geometry. New replay below.

```python
from verify import *
from topology import Components, counts
from collections import defaultdict, Counter, deque
from itertools import combinations
import json
from pathlib import Path
d=json.loads(Path('182.json').read_text())
cells=[list(map(point,p)) for p in d['convex_cells']]
pivot=point(d['center']); steps=d['rotation_steps']
def image(v,j):
    if j>=2:v=add(rotate(sub(v,pivot),steps),pivot)
    return mirror(v) if j%2 else v
def invR(v):
    return add(rotate(sub(v,pivot),-steps),pivot)
def on(p,a,b):
    return cross(sub(b,a),sub(p,a))==O and all(min(a[k],b[k])<=p[k]<=max(a[k],b[k]) for k in [0,1])
def lift(line,t):
    m,b=line
    return (b,t) if m is None else (t,m*t+b)
events=defaultdict(lambda:defaultdict(Counter))
def insert(a,b,color):
    l,x,y=key(a,b)
    if y<x:x,y=y,x
    events[l][x][color]+=1
    events[l][y][color]-=1
pent=[rotate((ONE,O),i) for i in range(5)]
for j in range(4):
    for c in cells:
        for a,b in sides(c):insert(image(a,j),image(b,j),j)
for a,b in sides(pent):insert(a,b,-1)
G=[]
for l,t in events.items():
    curr=Counter(); xs=sorted(t)
    for i,x in enumerate(xs[:-1]):
        curr.update(t[x])
        if curr[-1] or len([c for c in range(4) if curr[c]>0])>=2:
            G.append((lift(l,x),lift(l,xs[i+1])))
# Intersect the two seam graphs. Reflection S preserves G exactly by definition.
left=defaultdict(list);right=defaultdict(list)
for a,b in G:
    l,x,y=key(a,b);left[l].append((min(x,y),max(x,y)))
    l,x,y=key(invR(a),invR(b));right[l].append((min(x,y),max(x,y)))
cand=[]
for l,L in left.items():
    for x,y in L:
        for u,v in right[l]:
            a,b=max(x,u),min(y,v)
            if a<b:cand.append((lift(l,a),lift(l,b)))
# Every crossing in G is a polygon vertex, because open convex cells are disjoint.
# Since candidate segments are subsets of G, splitting at G vertices and all candidate endpoints resolves crossings.
base=[(a,b) for poly in cells for a,b in sides(poly)]
points=set(p for seg in G+cand+base for p in seg)
# For robust validation explicitly check any transverse intersection of candidates/base and add it.
def intersect(a,b,c,d):
    u,v=sub(b,a),sub(d,c);det=cross(u,v)
    if det==O:return None
    t=cross(sub(c,a),v)/det;s=cross(sub(c,a),u)/det
    if O<=t<=ONE and O<=s<=ONE:
        return add(a,(t*u[0],t*u[1]))
    return None
for (a,b),(c,d) in combinations(base+cand,2):
    if any(max(a[k],b[k])<min(c[k],d[k]) or max(c[k],d[k])<min(a[k],b[k]) for k in [0,1]):continue
    p=intersect(a,b,c,d)
    if p is not None:points.add(p)
def split(segs):
    E=set()
    for a,b in segs:
        ps=sorted(p for p in points if on(p,a,b))
        for x,y in zip(ps,ps[1:]):E.add((x,y))
    return E
baseE=split(base);candE=split(cand);baseV=set(p for e in baseE for p in e);candV=set(p for e in candE for p in e)
V=sorted(baseV|candV);idx={v:i for i,v in enumerate(V)}
ds=Components(len(V))
for u,v in baseE:ds.join(idx[u],idx[v])
K=len({ds.root(idx[u]) for u in baseV})
chi=len(baseV)-len(baseE)+len(cells)
print('base',len(baseV),len(baseE),len(cells),'chi',chi,'components',K,'beta1',K-chi,flush=True)
print('seam',len(G),'candidate overlapping intervals',len(cand),'atom edges',len(candE),'vertices',len(candV),flush=True)
tree=[]
for u,v in sorted(candE):
    if ds.root(idx[u])!=ds.root(idx[v]):
        ds.join(idx[u],idx[v]);tree.append((u,v))
print('after all permitted edges, components containing base',len({ds.root(idx[u]) for u in baseV}),flush=True)
# Prune free branches and components disjoint from base.
adj=defaultdict(set)
for a,b in tree:adj[a].add(b);adj[b].add(a)
q=deque(u for u in adj if u not in baseV and len(adj[u])<2)
while q:
    u=q.popleft()
    if u in baseV or len(adj[u])!=1:continue
    v=next(iter(adj[u]));adj[u].remove(v);adj[v].remove(u)
    if v not in baseV and len(adj[v])==1:q.append(v)
keep={tuple(sorted((u,v))) for u in adj for v in adj[u]}
keepV={p for e in keep for p in e}
ds2=Components(len(V))
for u,v in baseE|keep:ds2.join(idx[u],idx[v])
finalV=baseV|keepV;finalE=baseE|keep;finalK=len({ds2.root(idx[u]) for u in finalV});finalChi=len(finalV)-len(finalE)+len(cells)
print('repair edges',len(keep),'new vertices',len(keepV-baseV),'final',len(finalV),len(finalE),'components',finalK,'chi',finalChi,'beta1',finalK-finalChi,flush=True)
def encode(p):
    vals=[p[0].a,p[0].b,p[1].a,p[1].b]
    from math import lcm
    h=lcm(*(x.denominator for x in vals))
    return [int(x*h) for x in vals]+[h]
Path('seams.json').write_text(json.dumps([[encode(a),encode(b)] for a,b in sorted(keep)]))


```
