# April 4 S1: exact top-degree coefficient spectrum and honest beta2 proof audit

Source [Opus 2026-04-04 S1](https://github.com/eliottcassidy2000/math/commit/8e0bc4254ed782395d4f1c3e7ca40a31159a1b99) explicitly poses THM-286b: why the highest-degree coefficients are ±2 at odd n, and observes ±4 at six. The preceding [S28 proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/8ccc9817bfef93604e097f34319273c6662480d0) gives exact signed path-block expansion and degree 2 floor((n−1)/2) for n>=4, and the disjoint quadratic formula. Extend it here to classify *all top-degree supports*.

## All-order top coefficient law

As before, transitive increasing orientation, fixed adjacent spine, Boolean free reversals. A marked support E has zero coefficient unless it is a linear forest. Its coefficient counts compatible orders of oriented blocks with signs from marked increasing adjacencies.

- Odd n>=5: degree n−1. A linear forest of n−1 edges is a spanning undirected path; the only two orders are its forward and reverse traversals. Their signs agree because n−1 is even. Thus every free spanning-path support has coefficient exactly ±2, and no other support of that degree is nonzero. The sign is (−1)^(number of increasing edges in either traversal).
- Even n>=4: degree n−2. Every candidate forest has exactly two components, each a path or singleton. Fix names A,B. Pair every oriented A-then-B order with its global reverse B-then-A. Their connecting contacts are oppositely directed, and exactly one increases. Their signs agree because the total support has even size. Therefore the signed sum over admissible concatenations equals the sum over *all* orientations of A, B with A first, ignoring the inter-block contact. It factors into the two orientation sign sums. Each nontrivial block of odd edge length contributes 0; each of positive even edge length contributes ±2; a singleton contributes 1. Hence c_E is nonzero iff both components have odd vertex order. Its magnitude is 2 for singleton+other path, 4 for two nontrivial odd-order paths. The product of their orientation signs supplies the sign.

Order three has H=1+2x. By Rédei all H at Boolean points are odd, so every positive-degree coefficient is even by Möbius inversion; the top-support rule sharpens that parity. It is also consistent with the old nonzero full-polynomial counts.

Direct subset-DP Möbius replay at n4..7:

[{"n":4,"max":2,"hist":{"-2":2},"nonzero":6},{"n":5,"max":4,"hist":{"2":5,"-2":2},"nonzero":35},{"n":6,"max":4,"hist":{"2":44,"4":13,"-2":18,"-4":6},"nonzero":200},{"n":7,"max":6,"hist":{"2":125,"-2":198},"nonzero":1782}]

Independent oriented-forest support enumeration n4..9:

[{"n":4,"hist":{"2":0,"-2":2},"total":2},{"n":5,"hist":{"2":5,"-2":2},"total":7},{"n":6,"hist":{"2":44,"4":13,"-2":18,"-4":6},"total":81},{"n":7,"hist":{"2":125,"-2":198},"total":323},{"n":8,"hist":{"2":1348,"4":742,"-2":2026,"-4":1048},"total":5164},{"n":9,"hist":{"2":13119,"-2":10692},"total":23811}]

For an exact count without polynomial evaluation, for any nonempty label subset W let F_W be the forbidden adjacency graph (edges i↔i+1 when both belong to W). For |W|>=2 the number of unoriented free spanning paths on W is
    (1/2) sum_{J⊆E(F_W)} (-1)^|J| 2^{r(J)} (|W|−|J|)!,
where r(J) is number of nonempty path components of J. Inclusion-exclusion contracts each run of forbidden adjacencies in a permutation and gives two choices of its orientation. For singleton W define count1. For odd order the expression on all labels is exactly the number of top supports; for even order sum the product of the two counts over unordered partitions into odd nonempty sides.

The degree-n−1 conjecture's ±2 is now an all-order proof; the even-order ±2/±4 law and zero case identify the exact support. No full lower-degree cancellation classification follows.

## THM-285 base case versus THM-108 induction

[THM-285](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-285-beta2-proof-gap-closure.md) asserts that a tournament on 5 sites with vertex connectivity≥2 has nonzero H1. This small rung is valid: connectivity forces indegree and outdegree≥2, hence all degrees=2. Label a vertex0 with outneighbors1→2 and inneighbors3→4. Degree2 forces 2→3,4; 1→3; 4→1; the resulting table is exactly the five-site carousel, steps1,2 mod5.

The wrap cochain ω(i→j)=1 if j<i in the cyclic labels, 0 otherwise, is an integral H1 detector. For a directed length-two path the positive step sum is at most4, so the integer wrap count is determined by its endpoints. On allowed shortcuts the two-edge wrap equals shortcut wrap; on forbidden shortcuts the signed sum of coefficients with fixed endpoints vanishes in Ω₂, hence their wrap contributions cancel. This proves ω annihilates all 2-boundaries in either path convention. The directed 5-cycle evaluates to 1, so H1 is nonzero over every field; this suffices for the vacuity in THM-285. Stronger positive-parent results have since been reviewed and filed in [regular GLMY H1 implies no higher H](https://github.com/eliottcassidy2000/proven-conjectures/commit/0d0a0359d5b095123d7b1a6d43e9a4d4f733ca22), with distinct-vertex extensions handled separately.

But the archived [THM-108](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-108-beta2-proof-architecture.md) induction claims, under H2(T\v)=0, that H2(T,T\v)=0 iff the H1 inclusion is injective. Exactness instead gives
    0 → H2(T) → H2(T,T\v) → ker[H1(T\v)→H1(T)] → 0.
An injective H1 map implies H2(T,T\v)≅H2(T), not that either vanishes. This is the very group one is trying to prove zero. Therefore closing the n=5 subcase does not close the global proof. Similarly the assertion every deletion of a nonstrong tournament is nonstrong is false: a source joined to a directed triangle becomes that strong triangle when the source is removed. The source cone contracts the parent path complex, and H1 of the child triangle is nonzero. Both are actual scope defects, independent of the correct small rung.

Contemporary research has partially repaired related steps, e.g. [absolute transitive H2 split](https://github.com/eliottcassidy2000/each-problem/commit/3b9055623c64edf5eef30cea4cab89e15934ecde) and [relative four-face bank](https://github.com/eliottcassidy2000/each-problem/commit/a835ac32d22679d3936c3993c40e97887af9976f), but neither is an all-order H2 vanishing proof. No new counterexample to tournament H2 vanishing claimed.

The historical weak-seesaw failure must likewise retain its path convention; current [reviewed standard regular H1-positive exclusion](https://github.com/eliottcassidy2000/proven-conjectures/commit/0d0a0359d5b095123d7b1a6d43e9a4d4f733ca22) supersedes conflation of standard regular and distinct paths, not the genuine distinct-vertex counterexamples.

## Three archive lenses

[Even-block orientation variance](https://github.com/eliottcassidy2000/each-problem/commit/dc75cca49120b7e057f2cd81ff0a7f55dd137374), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6). Sign cancellation in the top polynomial and the actual LES boundary are different mathematical operations; both require checking exactly which terms are permitted to vanish.
