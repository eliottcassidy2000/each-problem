# Paley seven-site odd-cycle atlas with named reflection

Transfer codex:2026-05-31:S370. Read the [session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59899-L59908) and [actual atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/chirality_perspective_atlas_s370.out). Extend its counts 80,36,44 by retaining the exact affine action and the reflection on cycles/supports.

Take Paley T7 on Z/7, arrows of steps {1,2,4}. The order-21 affine subgroup G={x↦ax+b : a=1,2,4} acts by automorphisms. The negation x↦−x is an anti-automorphism; on directed cycles its action sends a vertex word to the reversed word of negated vertices. Call this involution κ. It acts on supports by negation. Cyclic words are taken modulo rotations, not reversal.

## Exact affine decomposition

| length | representatives of G-orbits (vertex words) | orbit sizes | κ action on G-orbits |
|---:|---|---|---|
| 3 | 013, 015 | 7,7 | exchanges |
| 5 | 01235, 01245 | 21,21 | preserves both |
| 7 | 0123456, 0124563 | 3,21 | preserves both |

For the triangles, a step word must have one each of 1,2,4 (three positive steps sum to a multiple of 7); the two cyclic step necklaces (1,2,4) and (1,4,2) are exchanged by reversing. Multiplication by 2 rotates the alphabet and preserves each necklace. Translation has no stabilizer on a 3-set, giving two size-seven orbits.

For pentagons, the only step-count patterns are the cyclic multiplier rotations of (3,2,0); this follows from a+b+c=5, a+2b+4c divisible by 7. Normalize steps to three 1s and two 2s. Every such ordered five-step walk around the circle is legal because the total is 7 and all proper cumulative sums strictly between 0 and 7. There are exactly two necklaces: two 2s adjacent, or separated. Reversing preserves each necklace. The affine action on unordered missing pairs is free and transitive: a nonidentity stabilizer of two distinct sites would exchange them, have multiplier −1, impossible for a in {1,2,4}; there are exactly 21 missing pairs. Each of the two cycle necklaces therefore gives one cycle on every five-site support, independently of choice of missing pair. The doubled pentagon layer is **not** a chiral pair exchanged by global reflection. Even a named reflection fixing the missing pair preserves each of its two pentagons.

For length seven, the three constant-step cycles form the size-three orbit (translation fixes each). The word 0124563 has nonconstant step counts (4,1,2); its stabilizer must embed in the cyclic group of rotations of a seven-cycle, hence a nontrivial stabilizer would require translations and make it a constant-step cycle. Therefore its orbit has size 21. Exhaustiveness follows from the following exact elementary recurrence anchored at vertex 0. Starting at residue 0 with mask {0}, append any of 1,2,4 whose target residue is not in the mask, except the last step must return to 0, and retain the step-count triple. At length 7 the anchored output counts are 1 each at (7,0,0),(0,7,0),(0,0,7), and 7 each at (4,1,2),(2,4,1),(1,2,4), totaling 24. For completeness, length3 gives 6 anchored words at (1,1,1); length5 gives 10 each at (3,2,0),(2,0,3),(0,3,2). Multiply anchored counts by 7/k to get all cycles. This replay uses at most 3^7 candidate words per depth. Direct enumeration of distinct vertex tuples also gives the displayed orbit table.

## A second 26, from actual quotient arithmetic

On any free κ-preserved G-orbit of size 21, κ has a fixed point (odd orbit size). Identify the orbit with G by such a point. Then κ acts via (a,b)↦(a,−b), whose fixed points are the three elements with b=0. Each pentagon orbit and the size-21 Hamilton orbit have exactly three fixed cycles. All three constant-step Hamilton cycles are fixed. Triangles have none. Thus exactly 12 of the 80 cycles are fixed by κ.

Support counts by length are 14,21,1. There are three κ-fixed missing pairs {a,−a}, hence three fixed five-supports, plus the full support; no triangle supports fixed since each triangle support has exactly one directed cycle and the triangle orbits are exchanged. So 4 of the 36 supports are fixed.

Burnside yields 46 cycle-orbits and 20 support-orbits under this named κ, a quotient multiplicity excess of 26. By length the excess is 0,12,14: triangles 7−7, pentagons 24−12, Hamilton cycles 15−1. The raw excess 44 splits as 21+23, while the quotient excess is (44+8)/2=26 (eight extra fixed occurrences).

This gives a genuinely different occurrence of 26 from the prior [S369 twin-free census](https://github.com/eliottcassidy2000/each-problem/commit/d87b3c4259f4af6d03093c589bfdf111c4704a77), where 26 child tournaments are not hit by the canonical five-root expansion. It also explains why comparing 44 chiral six-class occurrences to 44 odd-cycle excesses forgets a key mark: the Paley 5-necklaces are individually reflection invariant and the triangle species are exchanged. The 14+42 split in the LRC stencil atlas remains a separate physical runner issue.

Other historical links: the [Cassidy angle](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/cassidy_tournament_20261229/ANGLE.md) uses 80 as a normalization but does not identify it with this Paley count; the S370 base-42 arithmetic unit count is another independent occurrence. Neither the equality of counts nor the affine orbit computation proves LRC.
