# The fully nested matching uniquely maximizes at every fixed radius for sufficiently large order

Follow-up to [physical-radius extremum and radius two](https://github.com/eliottcassidy2000/each-problem/commit/a7c471c922520c4668f31ff5066966fa4eed3e7b). For every fixed d>=2 and all sufficiently large n, the unique H-maximizing tournament class at distance at most d from transitive is obtained by reversing the fully nested matching (n-1-i)->i for 0<=i<d.

Proof. The earlier theorem already forces every such maximizer, for large n, to a matching from d high endpoints to d low endpoints, with N=n-2d middle vertices. Number the low and high sets increasingly from 0 to d-1. Let pi map low i to its matched high index. The paths traversing all d reversals contribute exactly d!(d+1)^N, independent of pi.

For paths traversing exactly d-1, let the inactive pair be low i and high j=pi(i). Fix the ordering of the d-1 traversed reversed pairs. This leaves d increasing runs. The unused low i can be placed either in the first run or after any selected low strictly below i: exactly i+1 eligible run slots. The unused high j can be placed either in the last run or before any selected high strictly above j: exactly d-j eligible run slots. All N middle vertices can freely choose any of d runs. The only illegal allocation is when these two unused endpoints lie in the same run with no middle vertex there, so the absent forward arc between them becomes consecutive. For each fixed order, the number of such excluded assignments is at most d(d-1)^N. Consequently the d-1 contribution is
[
 (d-1)!\sum_{i=0}^{d-1}(i+1)(d-\pi(i))d^N+O_d((d-1)^N).
]
Paths using at most d-2 reversals contribute O_d((d-1)^N) by the earlier ascending-run bound (the extra 2d sites are constant). Thus the second exponential coefficient decides the eventual comparison of any two matchings. Strict rearrangement says the displayed sum is uniquely maximized when pi(i)=d-1-i: both increasing lists (i+1) and (d-pi(i)) are then in exactly the same order. The gap from every other permutation is a positive integer. Since d is fixed, the finite family of lower-order error bounds is uniform, and for sufficiently large N that second coefficient wins. Combined with the necessary matching structure this proves the assertion. The lower-bound construction still has feedback arc number exactly d using d edge-disjoint triangles through a middle site.

## An exact finite-d coefficient compiler

For any endpoint matching, even before the eventual regime, its Hamilton count has an exponential polynomial
[
 H_{\pi}(2d+N)=\sum_{b=0}^{d+1} C_{\pi,b}\,b^N
]
with integer coefficients depending only on the d-endpoint permutation. Obtain them as follows. Enumerate a selected subset of k reversed pairs and their order (cost only d), then allocate the low and high vertices of all inactive pairs to the k+1 runs. A low can occur in first run or after a smaller selected low; a high can occur in last run or before a larger selected high. Their relative order inside a run is forced natural ascending. Mark a run if its greatest allocated unused low and least allocated unused high are endpoints of the same inactive reversed pair. In exactly those marked runs the forbidden forward edge occurs iff there is no middle spectator between them. Other inactive pairs cannot be consecutive in that run, since every low precedes every high. For t such marked runs the count of middle assignments is
[
 \sum_{j=0}^t (-1)^j\binom tj(k+1-j)^N.
]
Sum all choices. This literal inclusion-exclusion gives the coefficient vector, requiring no Hamilton enumeration on the N spectators. For N=0, interpret 0^0=1 as an empty assignment; the exact-radius witness itself needs N>=1.

For nested d=1,2,3,4 the coefficient arrays from base 0 through d+1 are respectively
[
 (-1,1,1),\quad(-1,-1,5,2),\quad(1,-11,13,28,6),\quad(11,-37,-43,254,180,24).
]
The negative lower coefficients reflect inclusion-exclusion, not negative path counts. Replay enumerated all 33 endpoint permutations through d=4 (1+2+6+24), computed coefficients, and compared N=1,...,10; nested uniquely won in every bank. Independent exact endpoint-subset Hamilton DP for all d=3,4 matching permutations and N=1,2,3 agrees with the nested values 123,389,1233 and 1479,5557,20997, respectively, and unique winner. This finite matching-bank result is NOT an all-orders global radius-d extremum when n is small; the theorem is eventual at every fixed d, with d=2 previously exact all n>=5.

A source-independent structural scope: the asymptotic is two successive run counts, with the second the strict rearrangement pairing. It realizes the earlier archive's summand/physical-depth separation without equating arbitrary even jumps to arcs. Three lenses: [named short-arc support](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [endpoint port reconstructions](https://github.com/eliottcassidy2000/math/commit/2c227613f133f04efac50f2e4a1fdc24237d60fe), [first termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e). The peer's [two-transitive-shore staircase optimum](https://github.com/eliottcassidy2000/each-problem/commit/f69b29fd6c8748f921d237f79e42e3cbb289e886) also uses named contact ranks; the objective here is the Hamilton count within a fixed transitive edit radius, not that cycle statistic or a global maximum.
