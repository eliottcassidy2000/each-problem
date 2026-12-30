# Map-graph obstructions for tournament distance layers, including one below saturation

Transfer of [kind-pasteur S128c108](https://github.com/eliottcassidy2000/math/blob/8e3a425b961af09ba8fa921b4ac3760e306cb7aa/agents/broadcast/MSG-2591-from-kind-pasteur-2026-07-20-kind-pasteur-s128c108-thm-140.md). The source warns correctly that nonplanarity of a proposed witness alone is not a map-graph obstruction. Here there are actual forbidden induced subgraphs.

Let d(T,U) be the minimum number of arc disagreements over relabelings on n vertices. Ordinary metagraph layer G_n^{≤k} joins distinct isomorphism classes with d≤k. For complement-merged classes use d±=min(d(T,U),d(T,U^op)). Masks use lexicographic pairs i<j, first pair least-significant bit; bit one reverses the increasing arc.

## 1. Explicit induced K3,3 certificates

The following two shores have every within-shore distance strictly greater than k, and all nine cross distances at most k:
- n=5, ordinary k=1: [4,9,40] versus [5,8,41]; within2, cross1.
- n=6, ordinary AND complement-merged k=1: [4,9,72] versus [5,8,73]; within2, cross1.
- n=6, ordinary k=2: [4,25,176] versus [11,22,152]; within3, cross matrix [[2,1,2],[2,2,2],[1,2,2]].

Map graphs are hereditary under vertex deletions: keep the same planar bipartite witness with the deleted black vertices removed. A triangle-free map graph must be planar: every white vertex has degree ≤2, and suppressing degree-two whites gives a planar graph, up to deletion of duplicate edges. Thus an induced K3,3 excludes every possible planar witness, not merely the archive's candidate.

## 2. Saturation-minus-one: a different obstruction

The ordinary n=6 diameter is four; every labeled board lies in one of 56 classes, and the exact distance census is in the replay below. At k=3 the following five pairs of masks are the ONLY missing edges among their ten vertices:
```
(2,281), (5,282), (11,156), (23,152), (24,87).
```
Each pair has distance4 and all cross-pair distances are ≤3. Thus the induced graph is K_{2,2,2,2,2}, the ten-vertex cocktail-party graph.

This graph is not a map graph. Its maximum clique size is five, so any planar bipartite witness has white degree≤5. Such a witness gives a 2-planar drawing: replace the star at each white point by a small disk, arrange its at most five neighboring ports in circular order and draw the corresponding clique as a convex polygon with chords; route each edge to its black endpoints in the star corridors, choosing one occurrence per edge. Chords of a convex pentagon each cross at most two others, and different star corridors can be kept disjoint near black endpoints. Hence a simple map graph with clique number≤5 is 2-planar. The cocktail party has 40 edges on ten vertices, exactly 5n−10. The [optimal 2-planar structure theorem](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.SoCG.2017.16) implies an optimal graph is obtained from a pentangulation by adding the five inside diagonals of each face; see also the explicit integrality condition n≡2 mod3 in [Recognizing and Embedding Simple Optimal 2-Planar Graphs](https://arxiv.org/abs/2108.00665). Indeed 5f=2e, n−e+f=2 force f=2(n−2)/3. Ten fails this congruence. Contradiction. This closes the archive's proposed near-saturation test for the ordinary order-six layer.

## 3. Padding transports the obstructions

Adjoining a common source to two ordinary tournament classes is an isometry for d. Any alignment that fails to match the two sources can be improved: label the source of A as x and the source of B as z≠x, then swap x,z in B. For any other w, the old two mismatch indicators are 1[B_xw=0]+1[A_zw=0] (with outgoing indicator conventions), while the new two give 1[A_zw≠B_xw], at most the old sum. Arc xz itself changes from a disagreement to agreement. Thus a minimum aligns sources, and restriction to the old boards proves equality. Sink padding is identical. Repeating source padding preserves induced distance-layer subgraphs. Consequently ordinary G_n^{≤1} is not a map graph for every n≥5, and G_n^{≤2} and G_n^{≤3} are not map graphs for every n≥6.

For complement-merged layers append equally many sources and sinks; reversal exchanges the pads, and the ordinary isometry works in both orientations. Thus at least the merged k=1 obstruction persists for every even n≥6. No claim for merged k=2,3 or for d_sat−1 as n grows; the latter threshold need not stay at three.

## 4. Standalone exact replay

```python
from itertools import permutations, combinations
def distance(n,a,b,merged=False):
    edges=list(combinations(range(n),2)); N=len(edges)
    lookup={e:i for i,e in enumerate(edges)}
    def bit(i,j):
        return ((b>>lookup[tuple(sorted((i,j)))])&1) ^ (i>j)
    best=N
    for p in permutations(range(n)):
        d=sum(((a>>q)&1)!=bit(p[i],p[j]) for q,(i,j) in enumerate(edges))
        best=min(best,d,N-d) if merged else min(best,d)
    return best
for n,k,m,A,B in [(5,1,False,[4,9,40],[5,8,41]),
                  (6,1,False,[4,9,72],[5,8,73]),
                  (6,1,True,[4,9,72],[5,8,73]),
                  (6,2,False,[4,25,176],[11,22,152])]:
    assert all(distance(n,a,b,m)>k for S in [A,B] for a,b in combinations(S,2))
    assert all(0<distance(n,a,b,m)<=k for a in A for b in B)
P=[(2,281),(5,282),(11,156),(23,152),(24,87)]
assert all(distance(6,a,b)==4 for a,b in P)
assert all(0<distance(6,a,b)<=3 for I,J in combinations(P,2) for a in I for b in J)
# Full class quotient: generate permutation image masks once per representative,
# then take Hamming-cube adjacencies and BFS.
from collections import deque
def quotient(n,merged=False):
    edges=list(combinations(range(n),2)); N=len(edges); V=1<<N
    lookup={e:i for i,e in enumerate(edges)}
    maps=[[(lookup[tuple(sorted((p[i],p[j])))],p[i]>p[j]) for i,j in edges]
          for p in permutations(range(n))]
    c=[-1]*V; reps=[]
    for a in range(V):
        if c[a]>=0: continue
        q=len(reps); reps.append(a)
        for m in maps:
            b=sum((((a>>j)&1)^f)<<i for i,(j,f) in enumerate(m))
            c[b]=q
            if merged:c[b^(V-1)]=q
    adj=[set() for _ in reps]
    for a in range(V):
        for i in range(N):
            b=a^(1<<i)
            if c[a]!=c[b]:adj[c[a]].add(c[b])
    ds=[]
    for x in range(len(reps)):
        d=[-1]*len(reps); d[x]=0; q=deque([x])
        while q:
            y=q.popleft()
            for z in adj[y]:
                if d[z]<0:d[z]=d[y]+1;q.append(z)
        ds.append(d)
    return len(reps),max(map(max,ds)),max(ds[0])
assert [quotient(n) for n in [4,5,6]]==[(4,2,1),(12,3,3),(56,4,4)]
assert [quotient(n,True) for n in [4,5,6]]==[(3,1,1),(10,3,3),(34,4,4)]
```

The ordinary order-four example already shows diameter need not equal transitive eccentricity (=max minimum feedback-arc set). We independently confirm the complement-merged equality only for the tested orders; the map obstructions do not rely on a general diameter=FAS theorem. No Chan–Pak extremal or general metagraph-diameter claim.

Three archive bridges: [the Fano complement four-site banks](https://github.com/eliottcassidy2000/math/commit/95fa88521fd1c21f923c8bab112589eb079a4074), [the forbidden-minor versus Farey product warning](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48144-L48150), and [named contact filters](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687).
