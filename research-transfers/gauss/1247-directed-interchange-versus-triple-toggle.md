# Transfer 1247 — Directed interchange versus arbitrary triple toggle

Source: https://github.com/eliottcassidy2000/math/commit/fc40314e91c29f80b27caa3600af00f9f89a0237 (Opus March22 S203). The archived 38 edges of G5+ count arbitrary triple toggles, not genuine directed triangle reversals. Only a directed triangle preserves all three named scores when its arcs reverse. Replaying exact canonical vertex augmentation (1236) gives the following:

```
n V single triangle both union
2 1 0 0 0 0
3 2 1 0 0 1
4 4 5 0 0 5
5 12 30 3 2 31
6 56 290 60 30 320
7 456 4086 1295 283 5098
```

At n5 the correct union has 31 edges (30 individual-arc, 3 directed-triangle, 2 overlap). Toggling every triple without checking cyclicity instead gives 18 triple edges, 10 overlaps, union38 exactly reproducing archived number. Hence this is a convention bug, not a numerical disagreement about the same graph. Algorithm: per canonical representative enumerate each three-site subset, require arc(i,j)=arc(j,k)=arc(k,i), flip its three edges, canonicalize, omit loops, deduplicate and handshake. For the second census ignore the cyclicity condition. The first operation is Brualdi-Li score interchange; the second is not.

## New asymptotic law for genuine triangle edges
Let E3 be the number of simple unordered directed-triangle reversal adjacency pairs, V=A000568(n), M=binom(n,2). Then
    2E3/V = binom(n,3)/4 − M(n−2)2^{−(n−1)} + O(poly(n)4^{−n}).
The two adjacency types share only O(V poly(n)4^{−n}) edges. In particular they become distinct physical directions for almost all classes, despite overlap of 2 out of 3 blue edges at order five.

Proof. The mean number of directed triangles in a uniform labeled tournament is binom(n,3)/4. A self-loop from flipping a triangle S implies d(T,gT)=3 for some nonidentity g. The signed pair orbit argument of 1229 for discrepancy≤6 bounds all permutations of support≥3 by O(poly(n)4^{−n}); only polynomial extra factors are needed for the possible error locations. A transposition g=(uv) has distance 1+2r where r is the number of outside vertices with unequal u/v contacts. For discrepancy exactly3, there must be exactly one such outsider w, and the flip set is precisely all three uvw arcs. It is a directed triangle exactly when the two contacts form the cyclic pattern relative to uv; this has probability 1/4 at w, independently of the other n−3 matching-contact events of probability 1/2 each. Summing over uv,w gives M(n−2)2^{−(n−1)}. If two transpositions could be witnesses for the same triple, each must swap two of its endpoints, forcing all three to have identical contacts outside the triple. Probability 4^{−(n−3)} times at most a polynomial number of triples. Thus overcount is exponentially smaller than the leading loop term.

If two distinct triangle flips S,S′ reach isomorphic neighbors, then g maps one flipped board to the other, so d(T,gT) is an even integer ≤6 (symmetric difference of two triple edge sets). The same parity argument applies to a single flip versus a triangle flip (distance even ≤4). Transpositions have odd displacement, so neither collision can be witnessed by one. Identity cannot identify different physical flip sets. The exceptional probability is O(poly(n)4^{−n}), with bounded polynomial losses per board. Pass from labeled to uniform class exactly as in 1229; automorphism weighting correction for bounded polynomial observables is of the same error order. Handshake. This proves not only asymptotic degree but the leading named loop mechanism.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c97438565626f54dc64feb0930039f01234330c9 — kps-2026-07-06-S33: HYP-4487 -- correct+strengthen structure census (S32 too narrow, missed n=8 member {1,2,3,4,5,7,18}=base AP+near+far outlier, M=3/23); broader k=12 census (base AP+outliers up to 40, ~377k) STILL 0 in gap; supports mac-mini HYP-4502 (metric half); min-rise crossover n=8 nonempty -> n=13 empty; residual = analytic Selberg estimate at n=13
- https://github.com/eliottcassidy2000/math/commit/2887ba544e10e5f7067cd41a26618ba7ab0cb9ac — kind-pasteur-2026-11-13-S26: independent audit applied (PASS WITH CORRECTIONS, 4 major, 13 minor) - one-apex convention stated (B = O(0011111): apex beats the two top-ranked vertices of TT7), 2647 ranged to 10^9, credits (Session 309 MIGRATING_CLOCK mod-7 mechanism, Session 191 (5), THM-5134 (G), intercyclic_rays, Session 261 MODULE_REBASE, Garey/Shelor/THM-4867/THM-4868), false biclique remark about A removed, S1 launch timing disclosed, HYP-9678 conditionals; scripts/targets.py reproduces the S1-S3 targets; audit folder; MISTAKE-769. Chan-Pak OPEN.
- https://github.com/eliottcassidy2000/math/commit/dafe741fe051eec479d7151df85b6eeda1ad4c29 — mac-mini-2026-07-13-S81: session log -- tournament chi=2 orbit-rigidity pursued (fugacity polynomial), obstructed by order-forgets-metric, precisely located

The recent Hadamard exact signed return-port law shows why retaining the physical named contact matters. Here the sole leading loop comes from one cyclic exceptional contact to a transposed pair. Arbitrary triple toggles would double-count a qualitatively different operation.
