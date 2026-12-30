# Exact root-forgetting merge rate and the first automorphism defect

Source: [opus 2026-04-04 S12](https://github.com/eliottcassidy2000/math/commit/da16a3473456f5b9050d9eeffa507aeb29c52f25). One-vertex extension signatures modulo Aut(T) of the old tournament enumerate precisely the *rooted* isomorphism classes on n vertices, not an ordinary bundle over unrooted tournaments: several pointed parents can have the same unrooted child. The fiber cardinality is Burnside's sum, not 2^(n-1)/|Aut| in general.

## Exact marked Burnside transform

Let M=binom(n,2). For a permutation π with all cycles odd, f(π) is the number of its orbits on unordered pairs. Each orbit of pairs supports two consistent orientations: no power of π swaps a pair, since π has odd order. If π has even cycle length, its half-turn swaps antipodal vertices and no tournament is fixed. Let F(π) be its fixed-point count.

U_n=(1/n!) Σ_(π odd cycle lengths) 2^f(π)
and R_(n,r)=(1/n!) Σ_(π odd cycle lengths) (F(π))_r 2^f(π),

where R_(n,r) counts tournaments with r ordered distinct marked vertices up to isomorphism, and (x)_r is a falling factorial. This is Burnside on the tournament and mark tuple together. In particular the S12 extension count is R_(n,1). The exact average merge factor is R_(n,1)/U_n, the uniform-unlabeled mean number of vertex orbits, not the mean number of *different unrooted deletion cards* (nonautomorphic vertices can have isomorphic deleted cards).

## Leading and second defect

Write d(π)=M-f(π) and a=2 binom(n,3) 2^(-2n+4), b=24 binom(n,5) 2^(-4n+12), c=40 binom(n,6) 2^(-4n+14).

The terms arise from a single 3-cycle, a single 5-cycle, and two disjoint 3-cycles, respectively. The respective deficits are 2n−4, 4n−12, 4n−14: within any 3-cycle the loss is 2, within a 5-cycle it is 8, between two 3-cycles it is 6, and each fixed vertex contributes 2 per 3-cycle or 4 per 5-cycle. Their support sizes are 3,5,6.

Every remaining nonidentity admissible permutation moves k≥7 vertices. Only pairs of fixed vertices can be fixed as unordered pairs, and every other orbit has length at least three. Hence

d(π)≥(2/3)(kn−k(k+1)/2).

There are at most n^k permutations moving k vertices. For 7≤k≤n/10 and sufficiently large n, d(π)≥(3/5)kn, so their total normalized contribution is O(n^7 2^(-21n/5)). For k>n/10, the weaker d≥k(n−1)/3 still makes the sum 2^(-Ω(n²)) after multiplying by n!. Multiplying by k does not change the first stated bound: the small-support sum is bounded by a geometric series weighted by k, starting at 7. Therefore with E=O(n^7 2^(-21n/5)),

n! U_n / 2^M=1+a+b+c+E,
n−R_(n,1)/U_n=(3a+5b+6c+E)/(1+a+b+c+E)
=3a+5b+6c−3a²+O(n^7 2^(-21n/5)).

Cubic and mixed products in a,b,c are exponentially smaller than the error. The leading merge deficit is thus 6 binom(n,3)2^(-2n+4), with an explicit second exponential scale. This concerns the exact rooted reduction ratio, not wall-clock speed.

For r fixed, normalize by (n)_r. The leading defect is a[1−(n−3)_r/(n)_r]+O(n^6 2^(-4n)), directly from the mark survival probability. More generally the exact finite sum holds for all 0≤r≤n, including r=n (one fully marked labeled tournament for each orientation).

## Consequences and limits

- Source S12's C3 fiber has four signature orbits: both constant signatures and two nonconstant weight orbits. The free-orbit estimate 8/3 is nonintegral.
- Distinct parent cards require a finer test than rooted orbit counts. No assertion about reconstruction or about equality of unrooted deletion-card and vertex-orbit counts follows.
- The same derivation works for marked subsets rather than ordered tuples by replacing (F)_r with [z^r]∏_(cycles C)(1+z^|C|); that observer retains entire odd cycles. This is the orbit version of a parity packet, not a physical flip or homology count.
- Compare the named packing collision in [transfer 1456](https://github.com/eliottcassidy2000/each-problem/commit/40723fe2d9d50f644dc09a673eee249ef7d932ac): cheap signature invariants need not separate canonical extension children. The [marked-read structural atlas](https://github.com/eliottcassidy2000/abstract-structures) distinguishes a lossless pointed register from a coarse reduction.
