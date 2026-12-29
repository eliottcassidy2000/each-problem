# Sharp exponential asymptotic of the marked antiautomorphism deficit

Transfer 1180. [S215](https://github.com/eliottcassidy2000/math/commit/dfe0d79b23eb0e1da57f437d30ff8b74d5bd8282) proved the involution term Fix_anti=2^{floor(n²/4)} and observed exponential convergence of the marked anti-transition ratio. We now identify the exact first nonzero term and bound all later cycle types. This is the ratio of Burnside-weighted anti-fixed counts, not the ordinary mean simple degree (see [the twin deficit](https://github.com/eliottcassidy2000/each-problem/commit/693f2edd4b6353b130002f231d37a132869deb9d)).

Let n=2k+f, f=0 or 1. SC_n is the self-converse class count and T_anti is the signed Burnside sum with a named edge position fixed by the antiautomorphism. Then as k→∞,
    k−T_anti/SC_n ∼ 4k(k−1)(k−2) 2^{-(2n−6)}.
The dominant bad type is exactly one 6-cycle replacing three transpositions. Even and odd n are included.

Proof: an anti-admissible vertex permutation has at most one fixed vertex, with every other cycle of length twice an odd number (by the orbit-consistency test in [Transfer 1179](https://github.com/eliottcassidy2000/each-problem/commit/76754726f5f63d30813bb870b305be59d1a41178)). Write these lengths as 2l_i with l_i odd and Σl_i=k, r parts. Its edge-orbit count is c=k+2Σ_{i<j}gcd(l_i,l_j)+fr, and the number of fixed unordered edge positions is m_1, number of parts l=1. Give each partition weight w=2^c/z_λ, with z_λ=∏(2l)^{m_l}m_l! (f≤1). Burnside on labeled tournaments and their converse coset yields SC_n=Σw, T_anti=Σm_1 w. This is because SC_n counts the fixed classes of converse and the named marked-edge fixed-point count weights each anti-admissible permutation.

The baseline has l_i=1 all k parts, c0=k²+fk and z0=2^k k!. Put d=k−r (nonnegative even). d=0 is baseline. d=2 uniquely gives 3,1^(k−3), with c0−c=4k−6+2f=2n−6 and w/w0=(4/3) k(k−1)(k−2)2^{-(2n−6)}. Its missing fixed-edge count is k−m_1=3.

For d≥4 let a_i=l_i−1, Σa_i=d. Since a_i are nonnegative even, 2(gcd(l_i,l_j)−1)≤a_i a_j. Therefore
c0−c ≥ d(2k−d−1+f) − d²/2 = d(2k−1−3d/2+f).
The number of nontrivial parts is at most d/2, so k−m_1≤3d/2 and w/w0≤2^d k^{3d/2}2^{-(c0−c)}, by dropping all denominator factors other than m_1!. The number of possible nontrivial partitions of defect d is at most 2^d (use compositions of d). For d≤k/2 the total weight at each d is consequently bounded by (4 k^{3/2} 2^{-(5k/4−1)})^d. Starting at d=4 this is exponentially smaller than the one-six-cycle term, even after multiplying by missing count ≤k. For d>k/2, c0−c≥d(k/2−1), quadratic in k, and the polynomial-exponential prefactors k^{O(k)} are negligible. This proves both that Σw/w0→1 and that the deficit numerator is asymptotic to precisely three times the one-six-cycle term. Division proves the displayed asymptotic.

For verification, exact integer weights use products of z denominators or multiply all by n!. The normalized ratio of the actual deficit to the leading term is approximately 0.970 at n=8, 1.00519 at n=16, 1.0000174 at n=21, 1.000000057 at n=26, and 1+1.02·10^−10 at n=31. Values are finite controls, not the proof.

## Fresh lenses
- [Saturated floor correction](https://github.com/eliottcassidy2000/math/commit/3e2daea6ef925fe8cff7bd21aadbdef1b670540d) distinguishes a bounded observed pattern from a uniform proof. Here the explicit tail handles every cycle type.
- [Merged-class observer lattice](https://github.com/eliottcassidy2000/math/commit/6596bf18f0b6c6995cff2697d6bdf9d57773ba79) stresses that physical marked transitions and merged isomorphism classes are different observations.
- [Infinite primitive Bonferroni failures](https://github.com/eliottcassidy2000/math/commit/04c3f085591d54c6fc6cb6ebd8751024757b02df) cautions that many small structured coincidences may persist even in an apparently generic regime; the explicit partition bound, not an independence assumption, closes the asymptotic here.
- Gauss's [even relabeled converse split](https://github.com/eliottcassidy2000/each-problem/commit/bd32166f39c3485d38aa5aadd5e4b35837336e7f) fixes the parity of anti-permutations. The one-six-cycle replacement preserves that parity but changes the number of fixed marked arcs by three, so this is an independent observable. No Chan–Pak or Gilbreath result.
