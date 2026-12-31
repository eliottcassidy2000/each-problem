# Exact zero-width tree-completion criterion for four congruent pentagon pieces
31 December 2026. Independent follow-up to the polygon-dissection project of OpenAI Codex and Cinna Davis, with original pentagon construction by Qian Tang. Sources: [connected polygon tables](https://github.com/1337isnot1337/pentagon-dissection/blob/07c81cb6766727b7646cdd8455f4b54f67afec15/Connected.md), [positive-width interior obstruction](https://github.com/1337isnot1337/pentagon-dissection/blob/07c81cb6766727b7646cdd8455f4b54f67afec15/Interiors.md), [point-contact Euler bound](https://github.com/1337isnot1337/pentagon-dissection/blob/07c81cb6766727b7646cdd8455f4b54f67afec15/Pinches.md). This note studies a different admissibility class: zero-area segments may be added, so the augmented closed set need not be the closure of its interior.

## The exact boundary-borrowing criterion
Let a polygon P be tiled by finite unions of closed nondegenerate polygons T_i=g_i T, i=1,...,q, with disjoint interiors, where g_i are isometries. Let S be the entire seam graph (including the outside boundary), i.e. P minus the union of the interiors of the T_i. Define

  B = intersection_i g_i^{-1}(T_i union S).

Then T subset B; away from T, B is a finite union of line segments and isolated points, since every point outside T must map into S under every g_i. In fact B = T union intersection_i g_i^{-1}(S): all g_i^{-1}T_i equal T. Each possible additional segment must lie in B. Conversely any finite union L of segments contained in B gives T'=T union L, whose congruent images stay in P, keep the old cover and have disjoint interiors: new points lie on S, and adding finitely many segments to regular closed T does not enlarge its interior. Thus adding zero-width strokes is an exact common-seam intersection problem, not an arbitrary drawing inside the pentagon.

A zero-width completion T' can be contractible if and only if both (i) every component of T has beta_1=0 and (ii) all components of T belong to the same connected component of B. Necessity of (i): subdividing into a common planar CW complex shows that the relative chain group C_2(T',T) is zero, hence H_1(T)->H_1(T') injects. Necessity of (ii) follows by inclusion. For sufficiency, subdivide B outside T at intersections and endpoints; contract each component of T to a named terminal. A finite connected graph component contains all terminals. Take a spanning tree and prune nonterminal leaves. Realize only its edges outside T as L. Each component of T, being a connected finite planar polyhedron with beta_1=0, is contractible (triangulate a regular neighborhood or successively collapse free boundary triangles to a graph, which must be a tree). The tree of contractible components glued along individual endpoints is contractible by leaf induction; more formally the union is homotopy equivalent to the graph of spaces with each vertex space contractible. This proves the criterion for any number of congruent pieces, regular or not. No assertion here that a particular new animation satisfies it.

The actual optimization is a Steiner tree in the common-seam quotient, with cost depending on whether atomic edges, maximal collinear strokes, or lengths are charged. All three costs differ. If k terminal components and s auxiliary vertices remain in an atomic tree, it has k+s-1 edges. This is not automatically the number of straight strokes.

## Independent topology audit of exact published tables
Use the coordinates ((a+b*t)+(c+d*t)z)/8, z=exp(2pi i/5), t=z+1/z, t^2=1-t. Each face is a convex cell with disjoint interior by the source certificate. Subdivide its edges at all vertices of all cells on their segment. Count unique vertices V, edges E and original faces F. With c connected components, H_1 rank equals c-V+E-F since a finite planar CW complex has no H_2. A nonzero H_1 rules out simple connectivity even after zero-width additions.

For a sharper diagnostic, edge-connect cells into k interior classes. At a junction v let d_v be the number of distinct such classes incident there; classes can meet one another only at points. Form the incidence graph whose vertices are the k classes and the junctions with d_v>=2, with one edge per distinct class membership. The rank of its cycle space is sum_v(d_v-1)-k+c (ignore d_v=0). Additivity of Euler characteristic gives beta_1(T) equal to this cycle rank plus the sum of the beta_1 ranks of the individual class closures. This decomposition is independent of a choice of spanning tree. Repeated pairs at distinct physical points cannot be deduplicated.

| source cut count | F | V | E | c | k | beta1 | contact-cycle rank |
|---|---:|---:|---:|---:|---:|---:|---:|
|182|42|120|154|11|27|3|2|
|327|183|366|565|1|70|17|16|
|363|186|378|579|1|69|16|15|
|396|213|428|670|1|90|30|29|
|399|212|425|663|1|84|27|26|
|588|221|435|717|1|166|62|55|
|603|207|417|675|1|149|52|46|
|619|207|420|672|1|147|46|39|

In particular none of the seven published connected polygon examples is simply connected. The 182 example also cannot be repaired just by adding strokes, despite having 11 groups. Do not identify a different design with that table merely because component counts agree: a new zero-width construction needs its own cell data and free-edge certificate. The new boundary-borrowing approach is not contradicted by the interior-connected impossibility theorem.

## Three research connections
- [Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): adding one-dimensional cells has no relative two-boundaries with which to kill existing H1. This is the geometric analogue of separating actual homology from an unmarked dimension ledger.
- [The all-conflict table](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a): the allowed boundary is an intersection of four pullback seam sets, not a union of individually permissible edges.
- [Petersen dissection carrier](https://github.com/eliottcassidy2000/math/commit/1c6cd7737fa1bdb611c720e3950099d686f591ef), with [Hardy's ten marked tree/dissection carriers](https://github.com/eliottcassidy2000/each-problem/commit/8935fba9e24085ac6214b6b4967bc0f1bc897029): the degree-2/3 Moore transition motivates keeping named terminal and junction identities when contracting a graph. Here the correct contraction literally leaves a tree if and only if all residual cycle debt is zero.

## Replay
Pass a JSON object mapping cut counts to the exact text prototypes from the pinned repo. 182 uses exact/prototypes/182.txt; 327 etc. use exact/Examples/connected-N.txt. The source tables supply coverage and convexity; the independent integer arithmetic below verifies the new topology counts.
```python
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,b):return (a[0]*b[0]+a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1])
def sign(a):
 u=2*a[0]-a[1]; b=a[1]
 if b==0:return (u>0)-(u<0)
 if u==0:return (b>0)-(b<0)
 if (u>0)==(b>0):return (u>0)-(u<0)
 return ((u>0)-(u<0)) if u*u>5*b*b else ((b>0)-(b<0))
def cross(p,q):
 a=mul(p[:2],q[2:]);b=mul(p[2:],q[:2]);return sub(a,b)
def cmp(a,b):return sign(sub(a[:2],b[:2])) or sign(sub(a[2:],b[2:]))
from functools import cmp_to_key
from collections import defaultdict
def audit(raw):
 cells=[]
 for row in raw.strip().splitlines():
  z=list(map(int,row.split())); cells.append([tuple(z[i:i+4]) for i in range(0,len(z),4)])
 pts=set(v for c in cells for v in c)
 vertices=sorted(pts,key=cmp_to_key(cmp))
 edges=defaultdict(list); adj=defaultdict(set)
 for i,c in enumerate(cells):
  for p,q in zip(c,c[1:]+c[:1]):
   a,b=sorted((p,q),key=cmp_to_key(cmp))
   vv=[v for v in vertices if cmp(a,v)<=0 and cmp(v,b)<=0 and cross(sub(b,a),sub(v,a))==(0,0)]
   for v,w in zip(vv,vv[1:]):
    edges[v,w].append(i); adj[v].add(w); adj[w].add(v)
 todo=set(pts); ncomp=0
 while todo:
  ncomp+=1;q=[todo.pop()]
  for v in q:
   for w in adj[v]&todo:todo.remove(w);q.append(w)
 F=len(cells); V=len(pts); E=len(edges)
 # merge edge-connected interiors
 parent=list(range(F))
 def find(i):
  while i!=parent[i]:i=parent[i]
  return i
 for a in edges.values():
  assert len(a)<=2
  if len(a)==2:parent[find(a[0])]=find(a[1])
 # quotient incidence graph of interior-component labels at vertices; each common vertex adds a star
 groups=defaultdict(set)
 for (v,w),a in edges.items():
  for i in a:groups[v].add(find(i));groups[w].add(find(i))
 k=len({find(i) for i in range(F)})
 excess=sum(len(g)-1 for g in groups.values())
 print(dict(F=F,V=V,E=E,components=ncomp,chi=V-E+F,beta1=ncomp-V+E-F,k=k,contact_excess=excess,contact_cycle_rank=excess-k+ncomp))
import json,sys
for n,raw in json.load(sys.stdin).items():
 print(n,end=' ');audit(raw)

```
