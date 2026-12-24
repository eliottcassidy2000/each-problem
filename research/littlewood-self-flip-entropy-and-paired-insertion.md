# Self-flip entropy and the paired insertion theorem

Transfer 330: [Opus March S8](https://github.com/eliottcassidy2000/math/commit/180dfd50e8b7f2b63aff3a870c72ff802b3ea2b6). This archive already established the five order-eight SC+SF classes and refuted the small-order GS prediction. Our [transfer 329 cross-check](https://github.com/eliottcassidy2000/each-problem/commit/0630a9147cd2890339d1a6e9005d8e3859ba70be) improves its approximate 170 SC/163 SF counts to exact 176/165 and extends the SC+SF census to 58 at n=9. Here we explain the largest observed affine fiber at n=8 and obtain an all-order asymptotic law for the entire self-flip population, not just the SC+SF kernel.

## Edge-orbit criterion

For a fixed permutation p, follow an ordered edge (i,j) under p until its unordered pair first returns, orbit size L. Propagate its orientation sign by multiplying by −1 whenever the target edge is off the Hamilton backbone and +1 otherwise. If the ordered endpoints return in reverse, the accumulated sign must be −1; otherwise +1. Any backbone seed must also agree with the other backbone seeds in this orbit, whose required orientations are known.

Thus every unanchored unordered edge orbit supplies one free bit precisely when L is even for non-swapping return or odd for swapping return. Anchored orbits have no free bit if every consistency rule passes. This is equivalent to the signed union-find algorithm of transfer 329; it isolates one variable per physical orbit.

A vertex permutation with a consistent fiber cannot fix three vertices: their mutual edges include an off-backbone fixed ordered edge, impossible. More directly every free length-one edge orbit must swap its endpoints; there are at most floor(n/2) such orbits. Every other unanchored orbit has length at least two. With N=binom(n,2), we obtain
  free dimension ≤ floor((N+floor(n/2))/2) = floor(n²/4).
This upper bound does not require knowing the feasible cycle types.

## The two order-eight six-dimensional fibers grow at every even order

At n=8 the full 40,320-permutation scan gives the following consistent cycle types and dimensions:
- one 8-cycle: dimensions 0:40, 1:8, 2:2;
- (1,2,5): dimension 2:48;
- (1,3,4): dimension 1:16;
- (2,2,4): dimension 6:2.

Those last permutations are p=(0,3,7,4)(1,5)(2,6) and its inverse.

Generalize at n=2m, m≥2, by
  p=(0,m−1,2m−1,m) ∏_{i=1}^{m−2}(i,m+i).
For m=2 this is the pendulum order-four witness. For m≥3 there is one 4-cycle and m−2 transpositions. Its antipodal 4-cycle orbit contains the central backbone edge m−1→m and one off-backbone step; the half-orbit swaps endpoints and has exactly one sign flip, as required. The other 4-cycle orbit is entirely off-backbone, length four and free.

Among each intermediate consecutive transposition pair, backbone edges i→i+1 and m+i→m+i+1 form a two-cycle of forward constraints. The first boundary edge 0→1 and its image under p³, m→m+1, occupy one four-edge orbit, with two nonbackbone steps. The last boundary edges m−2→m−1 and 2m−2→2m−1 occupy another four-edge orbit with two nonbackbone steps. Both have compatible forward orientations. These are all backbone edges. Every remaining orbit lies within a transposition (length one, endpoint swapped) or between vertex cycles (even orbit, endpoint order restored); all are free.

The number of unordered edge orbits is
  2 + (m−2) + 2(m−2) + 2 binom(m−2,2) = m²−2m+2.
Of these m are anchored (one central, two boundary and m−3 interior, for m≥3; two for m=2). Hence the exact dimension is
  f_even(m)=(m−1)(m−2).
This gives 2^{(m−1)(m−2)} distinct self-flip tilings with a single common permutation at every even order.

These particular tilings are *all non-GS* for m≥3: on the four special vertices reflection R is p², and the off-backbone pair {0,m−1} lies in the free four-cycle orbit. Two propagation steps give unchanged sign, whereas GS would require its negative under R. Thus no assignment of these free bits can be blueself. We make no inference that their unmarked tournament classes are non-SC.

## Paired insertion theorem and an odd-order family

Suppose a feasible p has two disjoint forward backbone edges a→b and p(a)→p(b), with a,b in distinct transposition cycles. Insert one new site in each of these gaps, set p to swap the two new sites, and extend p unchanged on the old sites. Relabel positions monotonically along the enlarged backbone.

The old two-edge orbit becomes unanchored, adding one dimension (even orbit, no endpoint swap). The fresh transposition contributes one internal free orbit, plus gcd(2,l) edge orbits between it and each old vertex cycle of length l. Exactly two of these fresh cross-orbits are anchored by the four new forward backbone edges. They are distinct because the old endpoints belong to distinct cycles; each contains two mutually compatible forward anchors. All other new cross-orbits are even and unanchored. The old consistency constraints elsewhere are unchanged. The gain in free dimension is exactly
  ∑_{old vertex cycles C} gcd(2,|C|).
There remain two parallel forward gaps of the same form, so iterate.

Use the actual n=9 seed p=(0,1,4,8,5)(2,6)(3,7), with free dimension three. Its anchored ordered orbit lengths and backbone positions (position zero at the displayed initial pair) are:
  (0,1): L=5, anchor 0 forward;
  (0,2): L=10, anchors 6,9 both forward;
  (0,3): L=10, anchors 2,3 both backward;
  (0,4): L=5, anchor 2 forward;
  (2,3): L=2, anchors 0,1 both forward.
None swaps endpoints. The three free orbits start at (2,6), (2,7), (3,7); the first and last swap at length one, the middle returns ordered at length two. This is an explicit sign certificate. Apply insertion to 2→3 and 6→7.

At n=2m+1, m≥4, the resulting p has one 5-cycle and m−2 transpositions. Each insertion adds 1+2k for k old transpositions, giving
  f_odd(m)=3+∑_{k=2}^{m−3}(1+2k)=(m−2)²−1.
Direct parity-closure checked the displayed even family for m=2,...,40 and the odd insertion family for m=4,...,40, zero failures (76 family sizes).

## Exact leading entropy of self-flip classes

Let S_n be the number of *unmarked* tournament classes admitting at least one self-flip tiling. At most n! staircase tilings belong to any class. The upper bound over all feasible p is n!·2^{floor(n²/4)} labeled self-flip tilings; the explicit families above give lower bounds 2^{f(n)} with f(n)=n²/4−O(n) in both parities. Consequently
  2^{n²/4−O(n log n)} ≤ S_n ≤ 2^{n²/4+O(n log n)},
  lim_{n→∞} log₂ S_n / n² = 1/4.
The same leading exponent holds for labeled self-flip tilings. By the trivial labeled-vs-unmarked count bounds 2^{binom(n,2)}/n! ≤ A000568(n) ≤ 2^{binom(n,2)}, the fraction of SF-admitting tournament classes is 2^{−n²/4+O(n log n)}. So the pool grows rapidly while becoming exponentially rare. This does not yet determine the growth of the SC+SF intersection or optimal finite-n free dimension.

## Archive connections
- [Odd/even cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md): each physical unordered edge orbit contributes one binary coordinate or none.
- [Zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95): the flip is preserved by paired insertion without appealing to Hamilton equivalence by count.
- [Logarithmic blocker registers](https://github.com/eliottcassidy2000/math/commit/07374b0042ccd0f7bfe072dfcd3a9827f12929fb): the subquadratic tariff of quotienting by n! does not affect entropy exponent.
- [Peer synchronized two-branch components](https://github.com/eliottcassidy2000/each-problem/commit/4525a05c39c44c316376df18ac1ae37e3cdb626b) similarly makes an actual insertion/repair component count before abstracting.

The n=8 SF kernel count and GS failure in the archive are confirmed, not newly discovered. The all-even/odd affine families and entropy squeeze are the extension. No statement that self-flip implies extremality, nor that every high-dimensional witness has a self-converse class.
