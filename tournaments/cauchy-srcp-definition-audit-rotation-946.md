# Transfer 946 — distinguish actual arc cycles from support incidence

Sources: [S18z audit](https://github.com/eliottcassidy2000/math/commit/fa05c03cf1e6c0aaa48b15679fa46c150c64d5d4), [THM-265](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-265-srcp-anatomy.md), and the archive's [actual implementation](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/srcp_proof_strategy_s19.py).

There are two mathematically different profiles. For an unordered pair {i,j}, the tournament has one oriented arc e. Let a_k(e) count actual directed simple k-cycles using e, considered modulo cyclic rotation, and let b_k(e) count k-site supports admitting at least one directed cycle and containing BOTH i,j, whether or not its arc participates. For k=3 they agree. For k≥5 they need not. Sort joint tuples across arcs; separately sorting each coordinate is a further loss of information. THM-265's implementation uses separate sorts and b_5, not a_5.

## Exact census

Canonicalization sorts the vertices by outdegree and takes the least mask over every permutation within equal-degree blocks. This is exact because isomorphisms preserve outdegrees. Every (n+1)-class is obtained by extending an n-class with a final vertex of each possible incidence mask, then canonicalizing. The class counts n=2,…,9 are 1,2,4,12,56,456,6880,191536. To count distinct directed cycles, DFS anchors each path at its least numbered site, counts a closure only at an odd length, and credits each edge of the actual cycle. The support variant deduplicates used sets and credits every pair in that set. H is computed independently by integer Hamilton-path subset DP.

| n | joint actual all odd lengths: profiles / H-conflicts | actual joint a3,a5: profiles / conflicts | separate actual all odds: profiles / conflicts | joint support all odds: profiles / conflicts |
|---:|---:|---:|---:|---:|
| 5 | 9 / 0 | 9 / 0 | 9 / 0 | 9 / 0 |
| 6 | 32 / 0 | 32 / 0 | 32 / 0 | 31 / 1 |
| 7 | 249 / 0 | 249 / 0 | 249 / 0 | 242 / 4 |
| 8 | 3341 / 0 | 3340 / 1 | 3341 / 0 | 3300 / 24 |
| 9 | 93767 / 0 | 93766 / 1 | 93767 / 0 | not run |

Thus the strict literal all-odd-length arc profile predicts H through order 9, but the restricted two-length version first fails at 8. The support version fails as early as 6 even keeping paired coordinates; the archive's n6 result is real for that different register, not a counterexample to true SRCP. The two versions should never share a column in a theorem. No claim at orders above 9.

## Explicit witnesses

Mask convention: bit one for i→j in lexicographic i<j order. At n=6, masks 16524 and 2312 give H=33 and 37. They share the joint support multiset
`(0,3)^2,(1,3)^5,(1,4),(2,3)^3,(2,4)^3,(3,4)`.
True directed cycle totals (c3,c5)=(7,7) for both; distinct support totals=(7,5). The disjoint cycle-pair counts differ 1 versus 2. The actual odd-cycle formula gives 1+2(7+7)+4=33 and 1+2(7+7)+8=37. If one incorrectly deduplicates odd cycles by support, the corresponding values are 29 and 33 instead. This explains the archive script's OCF mismatch.

At n=8, masks 3248450 and 105417545 are the unique joint a3,a5 H-conflict bucket in this census, H=585 vs 589. Full cycle totals are (19,66,91) in BOTH, distinct support totals (19,46,8). The true disjoint odd-cycle-pair counts differ 58 vs 59, and the localized a7 records distinguish the pair although the total c7 does not. This makes the named root record necessary at length 7, not just a total odd-cycle count.

The n7 support collision 84056 versus 24850 has H=109 versus111, identical support totals (11,15,1) and identical joint support profile; literal c7 differs 8 versus9. Independent direct path and cycle enumeration replayed all three witness pairs.

## Infinite failure for the weaker profiles

Take r ordered six-site blocks, each independently chosen from the support-collision pair. Orient all cross-arcs forward along block order. Every directed cycle lies in one block, so all full support profiles agree (all cross-arcs contribute zero), while H is the product 33^(r−j)37^j, j=0,…,r, because every Hamilton path must traverse the blocks consecutively in the imposed order. At least r+1 distinct H values at order 6r; arbitrary singleton padding preserves the conclusion. Similarly the two-length literal profile has the analogous family 585^(r−j)589^j at order 8r. These are not strong-tournament constructions and not counterexamples to full actual SRCP.

Replay: [actual census](https://github.com/eliottcassidy2000/each-problem/blob/988836cb15a01f72645844738d22b233c9cf9d03/tournaments/cauchy-srcp-literal-versus-support-census.cpp), [support census](https://github.com/eliottcassidy2000/each-problem/blob/f3c911274d57ebed79ddc0be0baf947aa99715af/tournaments/cauchy-srcp-support-census.cpp). All counts are exact; run the first with argument 9, the second with 8.
