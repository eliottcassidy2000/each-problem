# S77 geometric cycle question: exactly fourteen cyclic faces on the icosahedron

The archived exceptional_platonic_tournament.py explicitly asks whether all twenty icosahedral facet triples can be cyclic in a tournament. Correct answer: maximum FOURTEEN, with exact census. Source https://github.com/eliottcassidy2000/math/commit/e17fdf118f85e297919ed88bc9d1cd6195df94eb (actual script read in full). This counts faces of a Platonic triangulation, not all directed triangles or Hamilton extremality.

## General orientable triangulation law

In a closed orientable triangulated surface fix coherent face orientations. A cyclic directed facet's orientation is either positive or negative relative to its coherent orientation. Across a common edge, adjacent coherent face orientations induce opposite directions. The actual directed edge must have the same direction in both facets, so two cyclic adjacent facets require opposite signs. Therefore a prescribed set S of cyclic facets is possible exactly when its induced subgraph in the dual facet adjacency graph is bipartite. Sufficiency: choose a bipartition sign per component and orient all incidences accordingly; each common edge agrees. Orient every remaining edge arbitrarily. If c(S) counts connected components and u(S) counts primal edges not touching S, the exact number of orientations realizing all the prescribed cyclic facets is 2^(c(S)+u(S)). When counting whole tournaments on the surface vertices, further multiply by 2 for each non-geometric pair. Equivalently the cycle-face polynomial for geometric-edge orientations is Σ_(S induced bipartite) 2^(c(S)+u(S))(z−1)^|S|. At a maximum-size S, no extra cyclic facets can occur, so summing these weights over maximum S counts each extremal orientation once.

This immediately gives maxima 2 for tetrahedron (dual K4), 8 for octahedron (dual cube bipartite). For icosahedron the dual is the dodecahedral graph, and its minimum odd-cycle-transversal size is six, by the following small exact census.

## Exact twelve-site replay

The geometric faces, zero-based, are
[[0,1,2],[0,1,7],[0,2,6],[0,5,6],[0,5,7],[1,2,8],[1,3,7],[1,3,8],[2,4,6],[2,4,8],[3,7,11],[3,8,9],[3,9,11],[4,6,10],[4,8,9],[4,9,10],[5,6,10],[5,7,11],[5,10,11],[9,10,11]]
These follow from vertices (0,s,tφ),(s,tφ,0),(tφ,0,s) for s,t∈{−1,+1} in that loop order; two sites adjacent at distance²=4. Exact coordinate arithmetic uses φ²=φ+1, not a floating tolerance. There are 30 edges, 20 faces, every edge in two facets. Dual edges join two faces sharing two sites.

Enumerate all subsets of deleted dual vertices of sizes 0..6 and test bipartiteness of the remainder. There are no solutions through five deletions, and exactly 3240 at six. For those maximum surviving sets the histogram of (components c, unconstrained primal edges u) is (1,1):1860, (2,0):660, (1,2):660, (2,1):30, (1,3):20, (3,0):10. Hence the extremal geometric-edge orientation count is exactly 16000; the full twelve-site labeled tournament count is 16000·2^36=1099511627776000.

```python
from itertools import combinations
from collections import Counter
F=[[0,1,2],[0,1,7],[0,2,6],[0,5,6],[0,5,7],[1,2,8],[1,3,7],[1,3,8],[2,4,6],[2,4,8],[3,7,11],[3,8,9],[3,9,11],[4,6,10],[4,8,9],[4,9,10],[5,6,10],[5,7,11],[5,10,11],[9,10,11]]
D=[(a,b) for a,b in combinations(range(20),2) if len(set(F[a])&set(F[b]))==2]
assert len(D)==30
adj=[[] for _ in F]
for a,b in D: adj[a].append(b);adj[b].append(a)
hist=Counter()
for k in range(7):
    for T in combinations(range(20),k):
        S=set(T); c={};comp=0;ok=True
        for v in range(20):
            if v in S or v in c:continue
            comp+=1;c[v]=0;q=[v]
            for a in q:
                for b in adj[a]:
                    if b in S:continue
                    if b not in c:c[b]=1-c[a];q.append(b)
                    elif c[b]==c[a]:ok=False
            if not ok:break
        if ok:
            u=sum(a in S and b in S for a,b in D)
            hist[comp,u]+=1
    if hist:
        assert k==6
        break
assert sum(hist.values())==3240
assert sum(v*2**(c+u) for (c,u),v in hist.items())==16000
```

The source's random face cyclic probability is 1/4, not 3/4, so the average cyclic faceted count is 5, not 15. Its attempted octahedron face list also includes antipodal pairs and is not the literal physical surface. The general dual bipartite mechanism is independent of those errors. It retains the named edge constraints and generalizes to arbitrary closed orientable triangulated surfaces; for nonorientable surfaces one needs a signed dual condition tracking the local orientation transition, not ordinary bipartiteness.

## Rotation-orbit refinement (exact finite check)

The icosahedral graph automorphism group of size 120 has element orders 1:1,2:31,3:20,5:24,6:20,10:24, obtained by backtracking edge-preserving permutations. Odd-order elements are rotations; any nonidentity even-order permutation of physical sites cannot preserve a tournament, since its suitable power transposes a pair. In the rotation group of order 60, the identity fixes the above count, 20 order-three rotations fix 40 extremal geometric-edge orientations each (10 geometric edge orbits and 22 complete-pair orbits, leaving 12 free non-geometric edge orbits). All 24 order-five rotations fix no extremal orientation: their facet labels form orbits of length five so 14 cyclic facets is impossible. To reproduce the order-three count, use permutation [1,2,0,4,5,3,7,8,6,10,11,9], orient its ten edge orbits and enumerate their 1024 orientation choices, with 40 attaining 14 facets. The automorphism group is transitive on axis choices and inverse rotations give identical fixed sets, so all 20 have this count. Consequently the number of extremal tournaments modulo spatial rotations is (16000·2^36+20·40·2^12)/60=18325193850880. Modulo full spatial symmetry it is half that. Not an unmarked tournament isomorphism count: distinct geometries can represent the same underlying tournament class.
