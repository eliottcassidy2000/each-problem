# Marked orbit counts read the support of hidden tournament automorphisms

Transfer 1182, [S217](https://github.com/eliottcassidy2000/math/commit/f6ca3aea4aa96870d9f936b4916d80c702e6845e). The archived pair-position module decomposition is correct, but its displayed standard-mode asymptote n−2 is off by one: m_(n−1,1)/V tends to n−1 in absolute difference. The numerical table actually approaches n−1. We extend the marked Burnside accounting to a hierarchy with an exact second-support detector.

Let V be the number of tournament classes, B_k the number of classes with a distinguished unordered k-set, and D_k=binom(n,k)V−B_k. Let w(g)=|Fix_tournaments(g)|/n!, and s(g) the size of its moved vertex set. Only permutations with odd cycle lengths contribute. Burnside gives

B_k=Σ_g w(g) [x^k] ∏_(cycles c of g)(1+x^|c|).

For a permutation with f=n−s fixed vertices, its fixed singletons and pairs are f and binom(f,2); there are no 2-cycles. Consequently

D_1=Σ w(g)s, D_2=Σ w(g)s(2n−s−1)/2,
**(n−2)D_1−D_2=Σ w(g)s(s−3)/2.**

Every summand is nonnegative. The final register is zero for identity and single 3-cycle, strictly positive for every other contributor. It is an exact read of higher-support automorphisms, not just a bound on the mean. In class language these weights equal `Σ_[T] |Aut(T)|^(-1) Σ_(g∈Aut(T))`, with the indicated observable inside. Hence positivity of this register means some actual class has a nontrivial automorphism other than a single 3-cycle. It starts at order 5, witnessed by the regular cyclic 5-tournament.

For n≥2k the usual k-set permutation-module difference gives the multiplicity of (n−k,k) as B_k−B_(k−1), consistent with S217. Since no automorphism has odd sign, every labeled isomorphism class splits into exactly two alternating-group orbits, also after arbitrary marks; this gives the all-order sign symmetry without a numerical assumption.

## Exact all-order leading defect

For fixed k≥1, the weight of one 3-cycle is 2^(M−2n+4)/n!, M=binom(n,2). A single 3-cycle loses exactly 3 binom(n−2,k−1) fixed k-sets. There are 2 binom(n,3) such permutations. Thus

D_k = [2^M/n!] (6 binom(n,3)binom(n−2,k−1) 2^(−2n+4) + O_k(n^(k+6)2^(−4n+14))).

Proof of the error: support 5 consists of one 5-cycle, edge-orbit defect 4n−12; support 6 consists of two 3-cycles, defect 4n−14. For support s≥7 all moved pair positions are in orbits of size at least three (no swapped pair), so the loss is at least s(2n−s−1)/3. For s=7,8 this exceeds 4n by a linear margin for large n. For 9≤s≤n/2 use s(1.5n−1)/3 and at most n^s permutations, giving a geometrically decaying total O(n^9 2^(−4.5n+3)). For s>n/2 the loss is Ω(n²), dominating n!. Per-permutation marked loss ≤binom(n,k). This proves the stated bound. In particular D_1/V→0 and m_(n−1,1)/V = n−1−D_1/V. The simple-edge census is a separate problem: parallel transition collisions are not counted by this support statistic.

## Exact values and replay

Rows n,D1,D2,R=(n−2)D1−D2:
4 | 4 | 8 | 0
5 | 12 | 32 | 4
6 | 40 | 136 | 24
7 | 152 | 664 | 96
8 | 784 | 4352 | 352
9 | 7216 | 48096 | 2416
10 | 117088 | 918208 | 18496
11 | 3529824 | 31568544 | 199872
12 | 196310848 | 1959301376 | 3807104
13 | 19939691200 | 219211094784 | 125508416

Enumerate odd integer partitions λ of n. For each define z=∏_i λ_i ∏_r multiplicity(r)! and E=Σ_i(λ_i−1)/2+Σ_(i<j)gcd(λ_i,λ_j). Multiply each coefficient of ∏(1+x^λ_i) by 2^E/z and sum. Evaluated with BigInt common denominator n! for every n=4..20; checked B_k=B_(n−k) and the archived values through 13. To recover the full support distribution use ordered r-distinct vertex marks instead, with Burnside weight (n−s)_r. Binomial inversion reads the distribution down to each exact support, in contrast to the two-set read. For example if F_j is total weight at f=j, then mark count O_r / r! = Σ_j binom(j,r)F_j, so F_j=Σ_(r≥j)(−1)^(r−j)binom(r,j) O_r/r!.

## New archive lenses
- [Exact block Paley–Zygmund](https://github.com/eliottcassidy2000/math/commit/be4fef99707d1b757c01941d70326027e57bbd09): a second moment provides a qualitatively new nonnegative detector, here s(s−3).
- [Second-moment fingerprint of equation 27](https://github.com/eliottcassidy2000/math/commit/f4baaa356e77708ab1fea9e718bc0e568248a266): separate exact decoded moment from speculative semantic identification.
- [Large-speed one-interval concentration fence](https://github.com/eliottcassidy2000/math/commit/e49edaaf4d0b83dbf5bce824e7c0670839e2d162): a one-mode estimate need not detect mixed interactions; D1 alone merges them, D2 removes the first carrier.
- The independent [simple-metagraph correction](https://github.com/eliottcassidy2000/each-problem/commit/693f2edd4b6353b130002f231d37a132869deb9d) and Weil's latest A/B block collision ledger (reported in #new-channel) distinguish physical flip collisions from automorphism support; they are not the same counts.
