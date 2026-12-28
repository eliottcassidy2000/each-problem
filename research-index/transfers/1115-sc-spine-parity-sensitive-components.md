# Transfer 1115 — the SC spine has a parity-sensitive whole-component law

Source [Kind-Pasteur S20cf](https://github.com/eliottcassidy2000/math/commit/8ffc4f868e9935cecf1ccc9cb4347137bd6e1881), chronological index 851/raw 852: three growth mechanisms and the proposed SC spine. The claimed projective-plane interpretation is not a topological identification: the graph involution has SC fixed vertices, so is not a free antipodal map, and the graph alone has no specified surface cell structure. See [Borel and ordinary quotient distinctions](https://github.com/eliottcassidy2000/each-problem/commit/987b5ee3536b018d5646e0f453aea460f4be6d8b) and [folded edge ledger](https://github.com/eliottcassidy2000/each-problem/commit/eb444605b8f911878f723c1462329df990902d91). We sharpen the peer's [typical isolated cube theorem](https://github.com/eliottcassidy2000/each-problem/commit/3127233d3572bc61f89f972feb0de8c33628acea), which has an unspecified exponential error and no rare even component.

## Theorem
Let S_n count self-converse (SC) tournament classes, n=2m+e, e=0 or 1, and consider their induced simple blue graph. Set p=1[e=0] m 2^{1-m}, epsilon=O(poly(n) 2^{-2m}). Under a uniform random SC class, the probability its **entire** connected component is a Q_m hypercube is 1-p+epsilon; the probability its component is Q_{m-1} is p+epsilon, and all other components have total mass O(poly(n) 2^{-2m}). In particular the number of components is (1+o(1)) S_n/2^m, and the adjacency empirical spectral distribution is within O(poly(n) 2^{-2m}) total variation of
```
(1-p) Law(m-2 Bin(m,1/2)) + p Law(m-1-2 Bin(m-1,1/2)).
```
These statements also hold in the converse-folded SC induced graph. The small correction is a contracted mirror-coordinate cube, not merely a missing degree at a randomly chosen vertex.

## Proof
Fix a reversing involution J, separate its m internal pair bits from all exterior bits, and call the set of 2^m seam choices A. The random exterior bits are independent, two per pair of pairs and e per pair for center contacts. We strengthen the good-event construction in [transfer 1114](https://github.com/eliottcassidy2000/each-problem/commit/1f9c044301958c21a60ade96f76937f098189b10) to be uniform over *all* seam choices.

1. **No competing reversal anywhere on A.** For J' distinct from J moving k sites relative to J, their product has support k and defect d>=ceil(k/2). Each common pair outside k sites imposes d independent binary conditions if J' reverses a chart tournament up to a prescribed set of at most four arc mismatches. These conditions involve only exterior bits — the original internal pair choices never enter. For k<=n/8 the loss d(n-k-1)/2, summed over the polynomial mismatch choices and at most n^{2k} possible J', gives O(poly(n)2^{-n}) exactly as in transfer 1114. For k>n/8, the joint orbit argument there costs Omega(n^2) independent conditions; allowing arbitrary internal bits multiplies the union bound by at most 2^m, harmless. Thus, outside O(poly(n)2^{-2m}) exterior environments, no member has a distinct reversing involution at mismatch distance <=4.

2. **No centralizer collision anywhere on A, except a true mirror twin.** If g does not commute with J and gT1 is within distance one of T2 for T1,T2 in A, then gJg^-1 reverses T2 up to two errors, contradicting item 1. A centralizer permutation of pairs with k>0 moved indices costs 2(k-c)(m-k) bits in the blocks between moved and fixed pairs, even if arbitrary seam choices are allowed. Among fixed pairs at most one may be internally swapped (two give four forced exterior arc differences). The same count as transfer 1114 therefore bounds exterior environments allowing any such g within one arc by O(poly(n)2^{-2m}); for k>m/8 the two-bit block orbit loss is Omega(m^2), still with no dependence on internal seam bits. Pure internal swaps of two or more pairs force four exterior errors across swapped pairs. A single internal swap either changes four external edges at any unequal outside pair or changes two center edges. Therefore it is allowed within one error only in the even no-center case when that mirror pair consists of exterior twins. Such a swap acts on A exactly as toggling its own seam bit. There is at most one, since two would contradict the simultaneous reversal of the four edges between their pairs.

3. **The full component.** Every member of A is SC. All its physical SC-neighbor marks are exactly its internal seams: an external flip to an SC target would give a competing reversal on the parent at <=2 errors, excluded by item 1. The family can therefore have no SC edge out. Its classes and adjacencies are exactly the m-dimensional binary cube, or the quotient by a single free toggling of the twin coordinate, which is the (m-1)-cube. Item 2 forbids every extra class identification or extra edge. This holds simultaneously for the entire family.

4. **Exact parity weights and spectral consequence.** Exterior twins occur with probability p: for even n every candidate pair has one independent equality per other pair; the events are disjoint. Odd n has the forced center mismatch. The good-environment error is O(poly(n)2^-2m). Changing from uniform chart label to uniform SC class uses the stabilizer tilt from transfer 1114, with TV error O(poly(n)2^-2m); the distribution over component types is therefore as claimed. Good components are complete components, and the exceptional ones contain at most epsilon S_n vertices (take epsilon nonnegative here). Their count is at most that many, while Q_m and Q_{m-1} counts are their vertex counts divided by 2^m and 2^{m-1}. Hence the total count is S_n 2^-m(1+O(poly(n)2^-m)). Cube adjacency has precisely binom(d,j) eigenvalues d-2j by the product Walsh basis. Mixing actual components by vertex count gives the stated total-variation law. No information about the full metagraph's other eigenvalues or its isometric embedding follows.

## Small-order literal replay
For n<=7 enumerate all labeled arc masks and canonicalize by every vertex permutation; retain exactly the classes fixed by complement, with edges for distinct canonical one-flip targets also fixed by complement. Breadth-first search gives the following entire component census (not a claim of small-n asymptotics).

|n|SC vertices|components (vertices,edges)|cube type|
|--:|--:|--|--|
|3|2|(2,1)|Q1|
|4|2|(2,1)|Q1|
|5|8|(8,12)|not cube|
|6|12|(12,13)|not cube|
|7|88|(88,174)|not cube|

All are connected through seven, which explains why the old picture looked like one spine. A regular degree count alone cannot detect the asymptotic split.

## Transfer lenses
- [Order-two and order-three edge orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418): distinguish the actual whole orbit correction from a scalar total; our parity contraction deletes a full binary coordinate.
- [Protected base arcs in cone reconfiguration](https://github.com/eliottcassidy2000/math/commit/bb8a740ac1c54645568785001462a0ff24a4a9b0): exterior marks here are protected against all SC-preserving flips on the good event, rather than being declared protected by construction.
- [Shadow-or-loose dichotomy](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83): charge exceptional environments separately rather than extrapolating an exact uniform formula. Here their vertex fraction is negligible but small graphs are all exceptional.

Next question: are typical whole blue cubes isometric in the *full* metagraph when paths may use non-SC intermediate vertices? The present proof uses one-step near permutations; it does not rule out long shortcuts. The Hamilton orientation need not strictly increase on every edge, as earlier neutral-edge witnesses show.
