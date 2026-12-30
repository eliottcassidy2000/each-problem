# Binary low-digit truncation of the odd-partition Burnside sum

Transfer 1469, [Opus S22](https://github.com/eliottcassidy2000/math/commit/993514f89865efe8c14fa6f736b39b5e99da853d). The archived CRT speedup computed entire A000568 values. Here is an all-order local alternative for the 2-adic CRT leg: the number of permutation cycles that can affect the first r normalized binary digits is O(√r), independent of n. This extends the [earlier first few digits](https://github.com/eliottcassidy2000/each-problem/commit/6e97300b9b8b15a09c7bc46ce3750029f15127ca) rather than redoing the first mod-8 classification.

Only permutations of odd cycle lengths fix any tournament. For an odd partition λ of n with k parts l_1,…,l_k, multiplicities m_j, set
o(λ)=(n−k)/2+∑_{i<j} gcd(l_i,l_j),  z(λ)=∏_j j^{m_j}m_j!.
A000568(n)=∑_{λ odd} 2^{o(λ)}/z(λ): the first exponent counts edge orbits within cycles and between cycles, and the fraction of permutations of that type is 1/z. This is Burnside over the labels. Write z=2^v z_odd. Legendre gives v=∑_j v₂(m_j!)≤v₂(k!)=k−s₂(k), since the multinomial k!/∏m_j! is integral. Every gcd is at least one. Set m=floor(n/2), ε=n mod 2. Then the individual normalized summand has 2-adic valuation
e(λ)=o−v−m ≥ (ε+k²−4k)/2+s₂(k).
For k=2 use the sharper universal lower bound 0 at n≥3: unequal lengths have odd denominator and gcd≥1; equal lengths a≥3 give e=a−2≥1. For k=1 (n odd) e=0. The displayed bound is nonnegative for all k≥3 of the correct parity. Consequently A000568(n) is divisible by 2^m for every n≥3, and **all summands are individually 2-adic integral after this common normalization**.

Define b(k) by that lower bound, except b(2)=0. For r≥1,
A000568(n)/2^m mod 2^r = ∑_{λ odd : b(k)<r, e(λ)<r} 2^{e(λ)} z_odd(λ)^(-1) mod 2^r.
The inverse is always a unit inverse modulo 2^r; no dividing an already reduced residue by n! and no CRT ambiguity. Since for k≥3,
b(k)≥((k−2)²+ε−2)/2,
we need k<2+sqrt(2r+2−ε) (plus the exceptional small k already included). Thus there is an exact uniform O(√r)-cycle cutoff for low binary digits. For fixed r, enumerate only partitions with k under that cutoff, O_r(n^{k_max−1}) possibilities even without more pruning, compared with exponential in sqrt(n) total odd partitions. All individual arithmetic is integer factor valuation, gcd and modular unit inversion. The scheme does not assert polynomial-time computation of the *full* count when r grows on the n² scale. It computes the low binary region independently and can coexist with CRT for odd-prime residues.

Independent exact replay: enumerate every odd partition for n=3,…,45, compute the integral Burnside numerator using n!/z, and compare its normalized bits modulo 2^r for 1≤r≤20 with the truncated modular formula. All 860 modulus comparisons pass. At n=45, of 2048 odd partitions, the b(k)<r gate admits 49 for r=3, 241 for r=8, and 541 for r=20, before the sharper exact e test.

Three archive lenses:
- [Three-state pair automata, terminal middle versus projected edge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57148-L57156): retain the internal valuation stage before reading the binary output. The gcd and denominator register makes that exact.
- [LRC compressed/dominant branch reduction](https://github.com/eliottcassidy2000/math/commit/4192c030c5d9dce16b5b6cd72d5e22a40cbaabd6): first isolate which terms could survive a bound, then compute those terms; here the large-cycle-count branch literally vanishes mod 2^r, unlike the still-open compressed covering branch.
- [Determinant-separated extremal branch](https://github.com/eliottcassidy2000/math/commit/33e8e6f2960acf1791e648bf7dbd11e1079730e7): a small discrete register can separate the relevant stratum before finite evaluation. Here the universal cutoff is in number of cycles and exact valuation, not their length.

Atlas: [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md), preserving valuation before unit inversion, and [sparse exception charging](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/sparse-exception-charging/README.md), separating a finite head from terms provably absent. The [S21 exterior-square switch chart](https://github.com/eliottcassidy2000/each-problem/commit/85da202c4e896e2728cdc7c526b59c6dadb450c7) highlights that named switching classes and actual Burnside isomorphism classes are different quotients; only the latter count is used here.
