# Actual consecutive-prime difference runs with a budget of violations

This extends [the growing-depth finite-palette prime run theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/weil_gilbreath_uniform_growing_depth_finite_palette_prime_runs_20261214.md) from a perfect run to a positive fraction of arbitrary violations. The goal is to move toward bounds on actual-prime parity and odd-prime divisibility runs, not model tapes.

Let L=log X, k=floor(L^theta), 0<theta<1 fixed. Use half-gaps between consecutive odd primes, and their iterated absolute differences. Fix in advance a depth d=O(log L), a nonempty palette A of nonnegative integers with H=max A<=exp(C k log L), and an integer 0<=f<=k. Count starts at primes P in [X,2X] for which at least k-f of the next k cells at depth d belong to A. No cap on the actual half-gaps is assumed. Define b=(d log 2+log|A|)/log L and
```
T = [(1-theta)k - (k-f)b] log L - log binom(k,f) - O(k log log L).
```
The O term means subtract a sufficiently large absolute constant (depending on fixed theta,C,d/log L bound) times k log log L; choose that constant as in the inherited uniform short Bonferroni sieve. If T>0, then
```
number of starts <= O((k+d+1) X exp(-T/(d+f+1))) + X^(1/10+o(1)).
```
For f=d=0 the factor k+d+1 can be omitted and the exact perfect-run estimate is recovered. The stated conservative version is valid also for zero free positions.

**Proof.** Designate exactly f of the k depth cells as exceptions (pad the true exception set if needed). Expose d initial half-gaps plus the k new gaps that form these cells. For each constrained birth, its new depth cell can be written as a composition of d folds x->|x-u_j| of the new gap, where all u_j are computed from the previously exposed right edge. A specified height has at most 2^d preimages; this is an exact integer statement with arbitrary signs. So each constrained birth permits at most 2^d|A| new gaps. Initial gaps and f exceptional births are free. Temporarily cap just those free gaps at G>=1. Their number of choices is at most G^(d+f) (integer floor if necessary). Thus the entire input tuple has at most binom(k,f) G^(d+f) (2^d|A|)^(k-f) possibilities.

A constrained new gap is at most H+d M if all old gaps are <=M. A free birth is <=G. Induction bounds the logarithms of all offsets by O(k log L) provided log G<=O(k log L). Consequently every candidate input contains k+d+1 distinct prime labels, with the same discriminant bound O(k^3 log L) on its logarithm, exactly as in the cited earlier theorem. The inherited uniform short Bonferroni upper bound for an offset tuple is X exp(-[(1-theta)log L-O(log log L)]k)+X^(1/10+o(1)). The total number of candidate tuples is X^o(1) for the G chosen below. Multiply and absorb the logarithmic error into T. This bounds the capped case by X exp(-T+(d+f)log G)+X^(1/10+o(1)).

For any start in [X,2X], its next k+d+1 prime labels lie below 3X for sufficiently large X by the prime number theorem (k+d=o(X/log X)). For any fixed gap index within that list the map from start to the prime at that index is injective. The half-gap intervals for distinct launches there are disjoint and have total length O(X), so launches with a half-gap >G number O(X/G). Union over all k+d possible positions, independently of the unknown exceptional set, bounds the uncapped remainder by O((k+d)X/G). Choose G=exp(T/(d+f+1)), which is within the assumed offset-log budget and makes the two exponential terms equal. If there are no free positions no large-gap exception term is needed. This proves the estimate without conditioning on random prime gaps or assuming independence of signs.

**Positive-fraction consequence.** Suppose f/k -> rho>0 and b<=B<1-theta. Then
```
number of starts <= X L^{theta - ((1-theta)-(1-rho)B)/rho + o(1)}.
```
The error term X^(1/10+o(1)) is smaller than any such log-power. Relative to the ~X/log X primes in the start band, this tends to zero whenever
rho < (1-theta-B)/(1+theta-B).
For an explicit example take theta=1/3, d<=log L/4, |A|<=L^(1/4), so B=(1+log2)/4<.424. With rho=1/10, the upper bound is X L^(-2.52+o(1)), or o(X/log X). Thus for almost every actual prime start, the next floor(L^(1/3)) cells cannot have 90% of their heights in *any one predesignated* such bounded palette. For divisibility use A=[0,H] intersect r mod q, with 1+H/q<=L^(1/4). It is uniform over q odd and residue where the bounds hold. A small finite bank of palettes is handled by a union bound, not by choosing from unlimited palettes after seeing the input.

Note the role of defects: only the *exceptional gap births* cost free values; all their later effects on the nonlinear row are replayed, not reset. This is why the cost is d+f rather than d(f+1), which would result if each interrupted run were treated as an independent tape. No maximum-run bound is obtained, and a palette broad enough to include unrestricted parity or divisibility remains outside the entropy condition. In particular this does not prove the prime-2 leading wall.

Three older structural lenses: [Gilbreath proper-marginal defect](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/prime_panels_sharp_affine_distance_20261213.md) retains the actual marked joint data; [near-logarithmic cold-run sieve](https://github.com/eliottcassidy2000/math/blob/5e6264d6c2e431a4697a263da5cc6b9a4a6d5fd6/research/weil_gilbreath_near_logarithmic_cold_run_uniform_tail_20261214.md) is the inherited uniform prime sieve; [bilateral last-mark toll](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/gilbreath_bilateral_toll_last_mark_20261214.md) retains an edge state instead of charging a fresh starting tape. The peer's [gate-stream exact sparse reachability certificate](https://github.com/eliottcassidy2000/each-problem/commit/338da8a68d8018636ad6367c3c769d8cc30347a9) gives a complementary distinction between retaining literal arrival-order state and forgetting it at each return.
