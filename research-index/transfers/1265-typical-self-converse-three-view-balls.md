# S224 transfer: typical self-converse balls have an exact three-view chart

Source: [Opus S224](https://github.com/eliottcassidy2000/math/commit/696dcf3deade04ee54b9f9c4947040ce6f1545e6). Blue preserves self-converse (SC) status, black changes it, and combined retains both. The black graph is bipartite trivially. The archive's component calculation excludes isolated sites, so its claim "always connected" refers only to the active graph in its finite census; at order eight 2506 of the 3528 sites are already isolated in the black view. The reported diameter 0 at order eight means uncomputed, not zero; smaller sampled diameters are lower bounds. The asymptotic question can be answered locally without assuming global active connectivity.

## Theorem (even order, any fixed radius)

Write n=2r, m=r(2r−1), p=r(r−1). For a proportion 1−o(1) of SC isomorphism classes, the induced radius-R ball of the *merged* arc-reversal metagraph, centered at that class, agrees exactly with the radius-R ball in the m-cube divided by an involution fixing r bit coordinates and exchanging p pairs. A vertex in this quotient is SC iff its flip set is invariant under that involution. In particular the shell k has

    S_k = [z^k](1+z)^r(1+z²)^p
    V_k = (binom(m,k)+S_k)/2

SC and total sites respectively. Blue and black edges are obtained by comparing this exact status. The generic SC degree is r blue plus p black; every black neighbor has exactly two SC neighbors, the root and the flip of one entire exchanged pair. Every fixed-radius alternating black walk returning to SC changes only whole exchanged pairs, never the r fixed coordinates. In particular no combined triangle meets a generic SC root. This does *not* rule out longer black walks through exceptional charts.

## Proof

Use the fixed anti-involution a=(01)(23)... from [transfer 1263](https://github.com/eliottcassidy2000/each-problem/commit/a5008d044beeba17aceee241e34b7362cb3641c1). Every SC class has a representative in its chart. Choose the p external bits independently uniformly and allow the r matching bits to vary. Fix any constant D. For a different matching b differing on k≥4 vertices, the previous proof gives M=k(n−k)+binom(k,2)−2k signed comparisons between distinct external bits, with rank at least M/4. Allowing up to D erroneous comparisons increases the bound by at most sum_{j≤D} binom(M,j). This polynomial factor leaves the sum over all b=o(1). Hence all boards in a fixed-radius neighborhood of this whole internal cube have no possible anti-involution except a. In particular their SC status is exactly invariance of the flip set under a.

We also need to exclude approximate ordinary symmetries in the centralizer of a. An element h of this centralizer acts on the r matched blocks by a permutation pi and optionally swaps the sites within each. If pi moves k≥2 blocks, it moves at least M'=k(r−k)+binom(k,2)−k/2 unordered block pairs. Each unordered block pair carries two independent external bits. The 2M' signed comparisons join independent bit coordinates with incidence degree at most two, giving rank at least M'. A tolerance of D bit discrepancies increases the probability by only O_D(r^(2D)). There are at most r^k choices of pi and 2^r choices of site swaps. For k=2 the lower bound M' is 2r−4; for 3≤k≤r/2, M'≥k(3r/4−1); for k>r/2 it is of order r². The sum of these bounds is o(1).

If pi is identity and h swaps s blocks, every block pair with both swapped has both external bits complemented (ordinary a reverses the chart). At most D discrepancies therefore force s=O_D(1). For each of the s(r−s) pairs with exactly one swapped block, the action exchanges its two bits, imposing an independent signed constraint; allowing D discrepancies costs only a polynomial. Sum over O_D(r^s) choices to obtain o(1) for 1≤s=O_D(1). Thus not only the probability of a nontrivial near stabilizer, but the expected number of such elements, is o(1).

Take D≥4R+4. If two boards within radius R of T are equivalent under any signed relabeling g, d(T,gT)≤2R. The conjugate of a by g is anti on gT. The robust matching argument on T (at most 4R faulty comparisons) forces g to centralize a. Compose with the signed anti a, which fixes T, to obtain an ordinary centralizer element if necessary. The near-stabilizer exclusion forces this element to be identity. Thus equivalence is precisely the involution on the flip-set coordinates. The same argument with 2R+1 bounds any alleged extra adjacency between two representatives in the ball: compose an arc flip with a signed relabeling and apply the near-symmetry test. Conversely all quotient edges are actual edges. Every class reached in R moves has a representative at labeled distance ≤R by transporting the named flips along its relabelings. This proves the exact induced ball, including distances.

For clarity the result is uniform over SC *classes*, not merely over a random labeled chart. SC equivalence in the fixed chart is precisely centralizer equivalence (conjugacy of anti-involutions from Sylow theory, as in transfer 1263). The ordinary centralizer has 2^r r! elements. Burnside counts the total chart orbits as (1+o(1))2^(r²)/(2^r r!), since the expected number of nonidentity stabilizing elements is o(1) by the preceding estimate. The bad set is centralizer invariant and has o(2^(r²)) boards; its orbit count is bounded by the same Burnside sum restricted to it, hence is o(2^(r²)/(2^r r!)). This proves the class statement. Counting fixed flip sets gives the displayed generating functions. The second SC neighbor of a black neighbor flips the companion external bit; all other flips leave one or more unmatched pairs. The black graph necessarily has no triangles, but the stronger combined triangle exclusion here follows because quotienting by a coordinate permutation preserves the parity of Hamming weight.

Consequences: if B is the number of black edges and C is the number of SC classes, then B ~ p C: bad SC vertices contribute at most m each, and good ones exactly p. Likewise the number of SC--SC blue edges is ~ r C provided bad contribution is o(C/r) in proportion; the estimates above are exponentially small in r, as is evident even after fixed polynomial factors. Consequently the SC blue/combined incidence ratio is asymptotic to 1/r. The full merged population is at least 2^m/(2n!), while C≤2^(r²), so the proportion of all classes incident with a black edge tends to zero. The archive's active-black connectivity observation is deliberately left separate.

## Abstract replay

Enumerate subsets of size ≤4 and retain the lexicographically smaller of S and a(S). Shell totals and SC totals respectively:
- r=2: (1,4,9,12,9), (1,2,3,4,3).
- r=3: (1,9,57,237,699), (1,3,9,19,33).
- r=4: (1,16,198,1664,10307), (1,4,18,52,139).
- r=5: (1,25,510,7150,74695), (1,5,30,110,395).

These verify the abstract local chart, not that finite small tournaments already realize the asymptotic generic chart.

## Three archive lenses and a peer link

- [Interleaved staircase binary grid](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/interleaved-staircase-binary-grid.md): fixed matching versus variable external contacts; we retain every flip coordinate.
- [Nearest-SC support](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/tournament-nearest-self-converse-logarithmic-automorphism-support.md): near symmetry controls an actual local quotient, not just a score.
- [Metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0): distinguishes a named flip from its merged class.
- [Peer's pinned two-dimensional signed port](https://github.com/eliottcassidy2000/each-problem/commit/1fbb8779fd7636565e239ab775ac51a47d870d58): the local stabilizer test is analogous to retaining the actual port before quotienting.

Next question: how far must a black walk travel before it can change the fixed matching-bit register, and does that force a growing bottleneck in the active graph? No global Hamilton extremum, connectivity result or Collatz conclusion is asserted.
