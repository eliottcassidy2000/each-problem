# Transfer 1733 (S526): induced signed-necklace metagraph, gated XOR and exact distance to the transitive chart

Source: [S526 permutohedral handoffs](https://github.com/eliottcassidy2000/math/commit/2fbf689808292010358d4316dddde71930084d1a) observes that unmarked handoffs cannot force the observer-source face. The [preceding S525 transfer](https://github.com/eliottcassidy2000/each-problem/commit/1d8c9bef5a4d1a32f72616e0c1050c20234d3d44) identified the entire open source menu for n≥5 with tournaments in the switching class of the transitive tournament. We now determine **every induced one-arc metagraph move** on those classes. No claim that the arithmetic clock follows all these free moves.

## 1. The only allowed flips

A tournament in this class has a unique cyclic order from the sign of the skew triangle product. Reversing one arc xy reverses precisely the triple products containing both x and y, regardless of the third vertex. If the result is also in the class, cut its cyclic order at any vertex z distinct from x,y. The resulting linear order on the other m−1 vertices changes precisely the comparison xy, because the triple sign with z reads that comparison. A linear order can change just one comparison only if the two compared elements are adjacent. If x,y were not cyclically adjacent, both intervening arcs of the old cycle contain a third vertex; choose z on one intervening arc so the other still separates x and y. Contradiction. If x,y are cyclically adjacent, swapping them in the interleaved order (keeping their individual cut bits) changes exactly xy. Thus the criterion is both necessary and sufficient. For m=3 all pairs are cyclically adjacent and the same argument gives the only nonloop move.

In signed word coordinates the ordinary move swaps two adjacent letters. Equal letters give an isomorphic tournament (loop). The seam move swaps the first and last letters and complements both, by moving a cut across one position using signed rotation R. Modulo the signed-rotation orbit this includes every arc flip, and no others. In particular the class is an induced subgraph of the tournament metagraph, not the complete graph or ordinary full permutohedron.

## 2. Antiperiodic XOR register

Write w_0,...,w_(m-1) for the bits in the interleaved order and define the boundary word

`d_i=w_i XOR w_(i+1) (i<m−1), d_(m−1)=w_(m−1) XOR (1−w_0)`.

The XOR of all d_i is one. Conversely every odd-weight binary word d yields exactly two complementary lifts w via recursive XOR. Under R, d rotates ordinarily. Thus signed necklaces are exactly odd-weight binary necklaces. The transitive class has d with exactly one 1. The converse reverses d, up to rotation.

A nontrivial adjacent swap in the w bank is possible only on differing letters (including antiperiodic seam). It complements both, leaving the shared d=1 unchanged and complementing its neighbors. Therefore the induced *unlabeled* metagraph is precisely the necklace quotient of the reversible local gate

`(a,1,b) ↔ (1−a,1,1−b)`.

In particular 111↔010 creates/annihilates two marks, and 110↔011 moves a paired mark. This is a gated XOR relation on two neighbors, structurally reminiscent of Rule 90 but **not** the synchronous Rule 90 automaton. Loops, rotations and marked origin are deliberately distinguished.

## 3. Exact distance to transitive, not just a finite BFS

For a cut word w put I(w) = number of 1-before-0 pairs and p=#1, q=#0. Define

`D(w)=min_{j=0,...,2m−1} min(I(R^j w),p_j q_j−I(R^j w))`.

The expression is invariant under R and global complement. A monotone word (all zeros then ones or vice versa) is transitive and is precisely a member of the signed-rotation orbit of all zeros. Sorting any cut word monotonically by adjacent exchanges takes exactly I or pq−I moves, depending on chosen direction; hence there is a path of length D to the transitive class.

For the reverse inequality D changes by at most one along an allowed arc flip. Choose an optimal cut of the *target* word. If the move is away from the seam, the predecessor differs by an ordinary adjacent swap, changing I by one without altering p,q. Otherwise the target has equal end letters (a nontrivial seam move). By complement assume target 0X0; the predecessor is 1X1. Put p=#1(X), q=#0(X), i=I(X). The two target costs are i+p and pq−i+p. Rotating the predecessor one position in opposite directions gives X10 and 01X. The first has inversion cost i+p+1; the second has noninversion cost pq−i+p+1. Thus whichever target cost was optimal, D(predecessor)≤D(target)+1. Apply the same argument in reverse. Since D=0 at the target class, any path costs ≥D. The two inequalities prove exact distance, all orders.

Hence the induced metagraph is connected and its transitive-root eccentricity is at most floor(m²/8), since min(I,pq−I)≤floor(pq/2). For odd m=2r+1 the alternating word has r or r+1 ones in every signed rotation, and both costs r(r+1)/2, so the bound is sharp. For m divisible by 4, at least one cut has p≠m/2 because each R step changes p by ±1; this improves the upper bound by one. The even extremal attainment pattern is not needed for the distance theorem and is left as a separate question.

## 4. Exact finite audit

Enumerate odd-weight words; quotient by least cyclic rotation. Apply the local gate at each marked 1, discard loops and deduplicate edges. The resulting graph sizes and root eccentricities are:

| m | vertices | edges | root eccentricity |
|---:|---:|---:|---:|
| 3 | 2 | 1 | 1 |
| 4 | 2 | 1 | 1 |
| 5 | 4 | 3 | 3 |
| 6 | 6 | 7 | 4 |
| 7 | 10 | 13 | 6 |
| 8 | 16 | 29 | 7 |
| 9 | 30 | 59 | 10 |
| 10 | 52 | 124 | 12 |
| 11 | 94 | 246 | 15 |
| 12 | 172 | 506 | 17 |
| 13 | 316 | 1009 | 21 |
| 14 | 586 | 2039 | 24 |
| 15 | 1096 | 4076 | 28 |
| 16 | 2048 | 8182 | 31 |

All are connected. A separate BFS in signed-bit words (ordinary adjacent swap plus seam flip) checked the formula D against every orbit through m=15, no discrepancy. These are **induced** distances: a path allowed to leave the switching class might have a smaller length. The odd-order eccentricity formula is proved above, not extrapolated.

## Connections

[Archive permutohedral handoff obstruction](https://github.com/eliottcassidy2000/math/commit/2fbf689808292010358d4316dddde71930084d1a) separates physical clocks from free graph paths. [Binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) motivates the antiperiodic parity constraint instead of an ordinary cyclic XOR. [One-swap hexad](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1674-from-kind-pasteur-2026-07-04-kps-2026-07-04-s5-two-lean-ad.md) retains a named flip. The interplay with [odd/even landscape failure](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec) is literal here: an odd number of wall marks is the invariant, including when m is even. This gives a concrete Rule90/permutohedron/tournament bridge without pretending the arithmetic clock follows the same Markov chain. LRC at n=14 or in general remains open.
