# S455 all-order lower-gate bridge factorization

2026-12-30. Source [HYP-1942](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-1942-lrc-first-even-bridge-fiber.md) and [S455 alternating noise](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-n14-n18-alternating-noise-s455.md), both concerned with the six bridge choices at n=14 versus two at n=18. The entire lower-cover hypergraph has a simple prime-factored form for every n≥3.

A lower speed v∈{1,…,n−1} strictly protects the positive endpoint e_m=(nm+1)/n² of the gate speed n iff
    vm≡0 or −1 (mod n).
Indeed writing the residue of v(nm+1) modulo n² gives n(vm mod n)+v with 0<v<n. Distance from zero modulo n² is <n exactly in the two indicated residue rows. Reflection covers the negative endpoints.

## Complete local cover classification

For composite n let U be the unit speed set and, for each distinct prime p|n, put B_p={n/p,2n/p,…,(p−1)n/p}. Every lower cover C of all gate endpoints is characterized by
    U⊆C and C∩B_p≠∅ for every p|n.
For prime n the condition is simply U⊆C.

Proof: for unit m, vm=0 cannot occur, and the only possible v is −m⁻¹, which forces every unit. For composite n, m=p is a nonzero nonunit; vm=−1 is impossible and vm=0 means v∈B_p, proving necessity. Conversely m=0 is protected automatically; each unit m is covered by its inverse; each remaining m has some prime divisor p common to n, and any v∈B_p annihilates it. Distinct banks are disjoint because lcm(n/p,n/q)=n when p≠q. They are also disjoint from U because n/p>1. Prime n has no nonzero nonunit row.

For composite n this proves the minimum φ(n)+ω(n) lower speeds (where ω counts distinct prime factors), precisely ∏(p−1) minimum covers, and the full generating polynomial by number of selected speeds:
    x^φ(n) · ∏_{p|n}[(1+x)^(p−1)−1] · (1+x)^(n−1−φ(n)−Σ(p−1)).
Every inclusion-minimal cover is minimum. In particular n=2p^a with odd prime p always forces the half-gate n/2 and permits exactly p−1 bridge choices, n/p,…,(p−1)n/p. The apparent n14 versus n18 contrast depends on prime support, not the exponent of the odd core. For n=2^a (a≥2) there is a unique minimal cover of size n/2+1.

## Joint coarse rows and primitivity, still with lower candidates

Include the mandatory gate n and require in addition that every denominator 2≤q≤n divides a selected speed. Among lower candidates v<n, every q strictly in (n/2,n) must be selected literally (no other available multiple and the gate cannot be divisible by such q). Every other denominator divides either n or an integer in that upper half. Thus the union of U with this upper half is forced. This union meets every B_p for p odd (choose k=p−1) and misses only B_2={n/2} if n is even. Therefore the joint minimum is unique, with lower set
    U ∪ {floor(n/2)+1,…,n−1} ∪ ({n/2} if n even).
Its size is floor(n/2)+φ(n)/2, including for odd prime n, where the formula simplifies to n−1. For n=14 and18 the unique lower counts are 10 and12; with the gate they use 11 and13 of the 13 and17 speed budgets, respectively. Primitivity is automatic by the presence of speed1. Every larger superset of the displayed set satisfies the same row constraints. This makes a *row-only* Hall deficit impossible in these two frontier cases even before admitting near-window speeds. It does not settle the actual LRC case; additional owners and physical gap data may exclude these sets.

## Exact replay
Enumerated all nonempty subsets of {1,…,n−1} for n=3,…,20 (1,048,554 subsets) and checked literal endpoint protection via integer modular distance, versus the factored condition. Zero disagreements. The minimum size / number of minimal covers / all cover count at n=14,15,16,18,20 are respectively (8,6,63), (10,8,45), (9,1,64), (8,2,768), (10,4,960). The proof is not restricted to this range.

## Connections
[Exact divisor board](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a) illustrates physical residue-orbit retention; [S19 endpoint gcd tariff](https://github.com/eliottcassidy2000/each-problem/commit/88222b4f56fa068e6afcbe273677ef0291cbffe6) is its more general count; [S21 joint window impossibility of the proposed row-only deficit](https://github.com/eliottcassidy2000/each-problem/commit/ea28759ea643e948d0539063a93371637658ef11) gives a separate larger-window test. The bridge factor ∏(p−1), like the squarefree-divisor atom budget, is determined by distinct prime support; multiplicities enter φ(n) rather than bridge choice. No global n=14 or n=18 LRC result is claimed.
