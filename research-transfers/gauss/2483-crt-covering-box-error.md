# Transfer 2483 — exact CRT sampling range for prime covering events

Source https://github.com/eliottcassidy2000/math/commit/cc065e1579abe4e72c8b24b3e931e07d1e781525 (mac-mini S35 HYP-2878). The archive replaces a failed Poisson estimate with CRT independence across primes. The latter is exact for a full residue sample, not for an arbitrary bounded box or a fixed speed set.

Let Q be finitely many distinct primes, M=∏p, n=13. For each p let C_p be the set of ordered residue n-tuples covering all phases at denominator p, with density c_p=|C_p|/p^n. In a box of independently uniform speeds in {1,...,X}, put X=aM+r, 0≤r<M. The total variation distance of a single residue mod M from uniform is exactly r(M−r)/(MX), by counting the r classes with a+1 representatives and M−r with a. The joint difference from uniform is at most n times this via independent coupling. CRT then gives
  |Pr(all p covered)−∏c_p| ≤ n r(M−r)/(MX) ≤ nM/(4X).
On conditioning the ordered speeds to be distinct, the probability changes by at most binom(n,2)/X (the joint collision probability bound). In particular, multiplying a heuristic c_p on a bounded box with M≫X loses all control. Even the exact uniform product cannot by itself rule out individual covering configurations: the box contains about X^n tuples, so to certify zero one needs an absolute count <1, and the additive discrepancy above cannot supply that at a huge modulus.

If conditioning on any event depending only on residues modulo L=lcm(1,...,14) and all p≥17, exact product independence still holds on full periods LM, because CRT separates the independent L-coordinate. It is not free on a small interval. 

Explicit positive lower bound: for p≥17 the residue set {1,...,13} has no safe phase a/p at threshold1/14, as proved in transfer 2482. All its multiplicative copies and all coordinate permutations are also covered. The multiplicative stabilizer is trivial since the sum of these residues is 91, nonzero modulo p; uS=S implies 91u=91. Thus c_p≥(p−1)13!/p^13, even without using any zero residue. Conditional on every speed being a unit, the analogous lower bound is 13!/(p−1)^12. These orbit events multiply exactly under full CRT. For a literal primitive covering family at every finite bank, choose the explicit multiple-of-L replacement from transfer 2482 https://github.com/eliottcassidy2000/each-problem/commit/62e3cee904ffae830237e0db6e70e0bfb2490e44 . Thus the proposed bounded-core compactness is essential, not a technicality; no absolute prime-count restriction without height exists.

The score-conditioned Gray problem has a similar distinction between fixed marked slices and the uniform orbit, cf. Littlewood https://github.com/eliottcassidy2000/each-problem/commit/74051593133ce8fa9038697706061e8c55e3ffd2 . 

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/05b1b1785b6289e26588c9b5b4656419e1a3e83c — alignment-band confinement: exact CRT constraints retain the real height window
- https://github.com/eliottcassidy2000/math/commit/38ae266a04d67f9796dd860724cc483c2609a164 — relation-lattice theta sum: independence is a condition on the whole resonance lattice
- https://github.com/eliottcassidy2000/math/commit/bbeee3ec28620dda478809bbe435a5898ef26605 — interval exponential-sum bound: controlled sampling is separate from a full-period identity
