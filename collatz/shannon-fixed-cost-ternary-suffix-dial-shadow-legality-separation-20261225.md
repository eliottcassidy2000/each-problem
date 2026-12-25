# Fixed-cost suffix dial: separating all integral shadow-prefix candidates

Extend [all-precision shadow fibers](https://github.com/eliottcassidy2000/each-problem/commit/aae07527019cceca0b2e38bd56e771ae9443d0d0) and [Lagrange's ternary legality refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798202319400000) (the latter is discussed in the shared Collatz thread; the exact result needed here is the direct affine congruence). Use shadow I_t(u)=(2^t u−2^{e(t)})/3 with e=1 for odd token and 2 for even. For a prefix P of cost K and length a, I_P=(2^K u−C_P)/3^a, C_P an integer. An s-token suffix W has one legality class r_W mod3^s; it is 1 mod3 because of the matching parity in each token. Final integrality implies every earlier division integral (all powers of 2 are units mod3), so the composition's integral class for u is
```
u ≡ 2^(−K)(C_P+3^a r_W) mod3^(a+s).
```

**Exact fixed-cost dial.** Fix any s−2 remaining tokens (s≥2) with legality class r_* mod3^(s−2). Prepend two odd shadow tokens t1,t2 with total F=2·3^(s−1), taking t2=1+2h, t1=F−t2, h=0,...,3^(s−1)−1. All tokens are positive odd. Direct composition gives the register
```
r_W = 2^(−F)[2^(t2+1)+6+9r_*] mod3^s.
```
As h varies, 4^h runs exactly once through the order-3^(s−1) group of units 1 mod3 (by LTE or induction lifting the primitive root). The affine expression therefore gives every r_W≡1 mod3 exactly once. This preserves both total binary cost and duration of the suffix, not merely its length.

**Simultaneous separation.** Take any finite pool of N distinct prefixes of the same binary cost K, with varying durations a. For two prefixes P,Q with lengths a<b, their full legality classes intersect iff
```
C_Q−C_P + (3^b−3^a) r_W ≡0 mod3^(a+s).
```
If C_Q−C_P is not divisible by 3^a, intersection is impossible. Otherwise, dividing that factor leaves the unit 3^(b−a)−1, so precisely one possible r_W mod3^s can cause intersection (or none in the admissible 1-mod3 dial). For a=b, the collision condition is simply C_Q−C_P≡0 mod3^(a+s), independent of suffix. The fixed-duration distance theorem ensures C_Q≠C_P; the elementary recurrence gives 0≤C_P<3^a 2^K, so 3^s>2^K excludes these collisions.

Consequently if s is large enough that 3^s>2^K and 3^(s−1)>binom(N,2), there exists a dial setting for which **all N extended shadow words have pairwise disjoint integral terminal classes**. Under the uniform suffix dial, at most binom(N,2)/3^(s−1) of settings can have any collision of distinct durations. These statements apply to the complete pool of compositions of K (N=2^(K−1)), or to any shorter residual fiber. The required suffix cost is exponential in s; this is a full-residue separation construction, not an efficient ordinary Collatz inverse tree or an estimate for naturally occurring suffixes.

Replay all prefix words K=2,...,8 and all 3^(s−1) dial values, choosing the minimal s satisfying the two conditions. The numbers of distinct bad admissible suffix classes are 0,1,1,1,18,47,90 respectively, versus the worst-case pair budgets. In the 128-prefix pool at K=8, s=10, the 6,561? actual dial size is 19,683 (=3^9), and r_W=7 is good, achieved at h=4,532. All residue coverage is exact modular arithmetic. This separates terminal integrality for an artificially chosen suffix and does not show legality for arbitrary terminal selections or any global descent.
