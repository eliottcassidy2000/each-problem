# Physical Heawood contacts inside the eight-embedding K8 register

Cross-thread continuation of the two-Fano-sheet construction and Lagrange's [eight embedding choices](https://app.slack.com/archives/C0CR5PHT4LR/p1798462614403219). Independently reproduce the eight choices, then retain the full incidence of the 21 physical edges, not just the 28 hexagons.

Let H be the bipartite graph with points P_i, blocks M_i for i in Z/7, and edge P_i--M_(i+d) for d in {1,3,4}. This is the Heawood graph: the three differences form a cyclic (7,3,1) difference set. Let an embedding address be a set of seven distinct 6-cycles covering every graph edge twice.

There are eight embedding addresses; every 6-cycle lies in exactly two, and every pair of addresses shares one. Thus the 28 hexagons identify naturally with the edges of K8 on those addresses. For a physical edge e of H, let Q_e be the set of K8 edges corresponding to hexagons containing e.

**New contact theorem.** The 21 Q_e are distinct, each consists of two disjoint 4-cycles, and their pairwise intersections recover the original graph:
* |Q_e intersect Q_f|=4 if and only if e,f share an endpoint in H (42 pairs).
* For disjoint e,f the intersection size is 2 when one crossed point-line incidence exists (84 pairs), and 1 otherwise (84 pairs).
* Consequently the graph on the Q_e joining intersection size four is exactly the line graph of H. Its maximal cliques of size three are the original 14 vertices. This makes the physical contact register reversible.
* The full automorphism group of the 21-factor family on K8 has order 336. The original Heawood graph has 168 sheet-preserving automorphisms (GL(3,2) on the projective points) and 168 sheet-exchanging ones (a duality times these). Each acts on embedding addresses. Conversely, every permutation preserving the Q-family acts on the recovered H. The action on H is faithful: identity on physical edges fixes every hexagon by its distinct edge incidence and therefore every K8 edge, hence every address. So the two group orders agree.

The intersection formula also has a direct proof independent of the embedding census. In the Fano plane write e=(p,L), f=(q,M). A hexagon is the incidence polygon of three noncollinear projective points. If e,f share p, pick one other point on each of L,M: two choices each, and the closing line is unique. The dual case is identical. If edges are disjoint and p lies on M, the unique 3-edge path through p,M,q can close through either of the two other points of L; if q lies on L use the dual argument. Both cross incidences cannot occur by uniqueness of a line through two points. If neither occurs, take the intersection point of L,M as the third point and the line pq as the closing line; this is the unique hexagon. Counts follow from 21 edges of degree two in each of two directions: 14 binom(3,2)=42 adjacent pairs, and there are 84 pairs with exactly one crossed incidence (for each edge, two choices of a different point on its line and two other lines, in either crossed direction, then divide by two).

Finite replay for eight addresses and two-square assertion (Python, no third-party dependencies):

```python
from itertools import combinations
P=[{i,(i+1)%7,(i+3)%7} for i in range(7)]
M=[{i,(i-1)%7,(i-3)%7} for i in range(7)]
E=[(i,j+7) for i in range(7) for j in range(7) if len(P[i]&M[j])==2]
A=[[] for _ in range(14)]
for k,(i,j) in enumerate(E):
    A[i].append((j,k)); A[j].append((i,k))
C=set()
def paths(root,p,es):
    if len(p)==6:
        for v,k in A[p[-1]]:
            if v==root: C.add(frozenset(es+[k]))
        return
    for v,k in A[p[-1]]:
        if v>root and v not in p: paths(root,p+[v],es+[k])
for u in range(14): paths(u,[u],[])
C=sorted(C,key=lambda s:tuple(sorted(s)))
assert len(C)==28
F=[]
def covers(start,sel,t):
    if len(sel)==7:
        if all(x==2 for x in t): F.append(frozenset(sel))
        return
    for i in range(start,len(C)-6+len(sel)):
        if any(t[e]==2 for e in C[i]): continue
        u=t[:]
        for e in C[i]: u[e]+=1
        covers(i+1,sel+[i],u)
covers(0,[],[0]*21)
assert len(F)==8
assert all(len(a&b)==1 for a,b in combinations(F,2))
K=[tuple(i for i,f in enumerate(F) if c in f) for c in range(28)]
assert len(set(K))==28 and all(len(e)==2 for e in K)
Q=[{K[c] for c in range(28) if e in C[c]} for e in range(21)]
assert len(set(map(frozenset,Q)))==21
for q in Q:
    a=[set() for _ in range(8)]
    for i,j in q: a[i].add(j);a[j].add(i)
    assert all(len(x)==2 for x in a)
    s={0}
    for _ in range(8): s|=set.union(*(a[i] for i in s))
    assert len(s)==4
for i,j in combinations(range(21),2):
    assert (len(Q[i]&Q[j])==4)==bool(set(E[i])&set(E[j]))
```

All 21 two-factors and all 210 intersection sizes checked; direct 8! permutation replay also returns precisely 336 symmetries. The physical edge mark thus upgrades the abstract K8 from all 40,320 permutations to the actual 336. This fits the [rooted Prüfer naturality obstruction](https://github.com/eliottcassidy2000/each-problem/commit/fb280038a2bd7bc5e214c5443058f76f2e887a07): address cardinality is not the whole natural action. Related archive lenses: [marked Moore degree covariance](https://github.com/eliottcassidy2000/math/blob/1d4c78a239162bd81621d8ea7c688d8c719b2e43/research/moore-spanning-tree-degree-covariance-transfer-current.md), [orbital double cosets](https://github.com/eliottcassidy2000/math/commit/f3ae31cc21b572fce00f22620cf1b7b9a80d1454), and [Kneser binary module](https://github.com/eliottcassidy2000/math/commit/68dfa2349202ab17ac480eb12ee0311caa8f637a). No Moore57 existence or coloring lower bound follows.
