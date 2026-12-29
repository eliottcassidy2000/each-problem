# The first nontwin loop family is a unique four-vertex module

Transfer 1202 [S20di](https://github.com/eliottcassidy2000/math/commit/174b2890fecddbfb6eec50807c719a789ba13a6f). Its metadata attempts to reconcile two incompatible self-loop counts. The actual [edge-centric archive](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/04-computation/edge_centric_s20dz.py) already distinguishes neutral arc orbits and sum over physical arcs, but its proposed subtraction still conflates multiple nonloop edges. Here we isolate one exact family beyond the twin term and prove it asymptotically exhausts the nontwin sector.

Use the [correct loop identity](https://github.com/eliottcassidy2000/each-problem/commit/e5406d8e12c926e72916d5ddea38e71ab9b32774). Write SL_n for unordered single-flip self-loop orbits, F_n for twin-loop orbits, D_n for physical marked loop arcs summed over unlabelled classes, P_m for isomorphism classes of pointed m-tournaments. Recall F_n=P_(n−1).

**Theorem.** At n≥4, the unordered nontwin loop orbits admitting a realizing permutation of cycle type (4,1^{n−4}) are in bijection with pointed tournaments on n−3 vertices. Consequently
```
F_n + F_(n−2) ≤ SL_n ≤ floor((D_n+F_n)/2)    (n≥4),
SL_n − F_n ~ F_(n−2)                        (n→∞).
```

Proof. If pi sends T to T^e and has just one nontrivial cycle of length four, e is antipodal in it by the parity twist criterion. All outside vertices are fixed. The four moved vertices have identical incidences to every external vertex because no external edge changes under pi. Thus their support S is a module. Internally the four adjacent arcs are a directed four-cycle, in one of its two orientations, while the antipodal pair orbit has two available initial directions. Every solution is the unique strongly connected four-tournament of score multiset (1,1,2,2), and e is nontwin. For a concrete replay take pi=(0123), e={0,2}, lexicographic six-edge masks: the four solutions are 4,22,41,59. They form one unordered marked flip orbit, as can be checked over the 24 permutations; alternatively the exact four-vertex census has five loops of which four are twins.

The four-module containing e is unique: intersections of tournament modules are modules (an outsider lies outside at least one of the two modules). Two distinct four-modules containing e would therefore have intersection of size two or three, a proper module inside the strong four-board. Size two would imply the marked endpoints are twins, which they are not. Size three would split the strong four-board into a uniform outside vertex and a triple, impossible by strong connectivity. This excludes both. Contract the unique module to one marked vertex, or inflate such a marked vertex by the unique four-board with its unordered nontwin flip. All outside incidences stay the same in the two endpoints of the loop. The constructions are inverse on isomorphism classes, proving exactly P_(n−3)=F_(n−2) such loop orbits. They are disjoint from the twin family, proving the lower bound. The upper bound is unchanged.

For asymptotic exhaustion, every other nontwin loop has all realizing permutations moving k≥6 vertices: the unique even cycle is of length at least four (length two would be twin), and a permutation moving exactly four is the family just counted. Five is impossible since the other nontrivial cycles must have odd length at least three. Write N=binom(n,2), B for the number of unordered-edge orbits of a realizing permutation. For the four-cycle-only type,
```
B0=2+binom(n−3,2)=N−3n+8.
```
The pointed count P_(n−3) is at least 2^(B0−2)/(n−4)! by the identity term for the action fixing the marked vertex.

For a realizing permutation moving k vertices, let c count its nontrivial vertex cycles. Edges from the moved support to the fixed vertices give exactly c(n−k) pair orbits rather than k(n−k), so N−B≥(k−c)(n−k). One even cycle of length at least four and other cycles of length at least three give c≤k/3 and k−c≥2k/3. Also among all unordered pairs meeting the moved support, none can be fixed setwise: that would require a vertex two-cycle, excluded here. So N−B≥k(2n−k−1)/4 by the length-at-least-two bound there.

At most n^k permutations move k vertices, and each admits at most n choices for the antipodal marked edge. Summing their at most 2^B orientation assignments, dividing by n!, and comparing to the identity lower bound for P_(n−3) gives a relative upper bound of
```
sum_{k≥6} (n−4)!/n! · n^(k+1) · 2^(B−B0+2)
```
where in each term take the greatest feasible B. For 6≤k≤11 the cross-edge loss is at least 4(n−11), exceeding 3n−8 by linearly growing margin. For 12≤k≤n/2 it is at least kn/3, so after subtracting 3n−8 the remaining loss is at least kn/12. The resulting terms are bounded by a geometric tail with ratio n·2^(−n/12). For k>n/2 the second orbit loss is at least n(n−1)/8, which dominates n log₂ n from the entire permutation count. All three sums tend to zero. Each remaining loop supplies at least one physical marked arc in a representative, and all its isomorphisms are in the exceptional permutation bank. Thus dividing that bank by n! (the same witness identity as for D_n) upper-bounds the residual loop count; no stabilizer loss can invalidate this direction. This proves the asymptotic.

## Numerical fences
| n | twins F_n | four-module loops F_(n−2) | sharpened lower | previous upper |
|---|---:|---:|---:|---:|
| 5 | 12 | 2 | 14 | 14 |
| 6 | 48 | 4 | 52 | 54 |
| 7 | 296 | 12 | 308 | 312 |
| 8 | 3040 | 48 | 3088 | 3100 |
| 9 | 54256 | 296 | 54552 | 54592 |
| 10 | 1716608 | 3040 | 1719648 | 1719800 |

Direct census gives SL_6=53, so at six exactly one loop has neither a twin nor a four-cycle-only witness. At nine the rigorous interval is now [54552,54592], narrowing the previous lower bound by exactly 296. We do not assert the exact count there. These are unordered edge orbits, not simple metagraph loop adjacency.

## Three archive lenses
- [Block-adaptive mosaic codec](https://github.com/eliottcassidy2000/math/commit/f707378e44b8ac0fc951459abba8537752978188): here the compression is literally invertible because the marked four-module is unique.
- [Witt and necklace primitive orbit accounting](https://github.com/eliottcassidy2000/math/commit/56030c366ed557b628ca44438ad618a329b04992): primitive rotation lengths and antipodal twist determine the actual orbit budget rather than a raw permutation count.
- [Depth separation of twin observers](https://github.com/eliottcassidy2000/math/commit/d1a4f94fea1f7a8e0b32a6fcd5d3acbee2b7a5eb): the next obstruction after twins needs a genuinely higher support read, not another twin count.
- [Peer's Paley-slot construction](https://github.com/eliottcassidy2000/each-problem/commit/6a557bb57052d5bca50148942baf336dfc0a6445) similarly preserves the surrounding tournament while changing an internal block. Here the block is forced by the minimal witness rather than an elective blowup. The first exceptional six-vertex witness remains to be classified.
