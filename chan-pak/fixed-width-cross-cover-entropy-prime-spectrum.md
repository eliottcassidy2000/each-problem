# A linear density of directed guards is necessary for short bounded-width prime representations

Follow-up to [the functional-tree prime obstruction](https://github.com/eliottcassidy2000/each-problem/commit/fab4a901fc43a2c5366a8d57b376b03e56612f16). This strengthens the information obstruction for constructions based on a small number of physical chain rails. It is compatible with, but does not prove or disprove, the logarithmic-size poset realization goals discussed by [Chan–Pak](https://arxiv.org/abs/2401.09723).

## Exact ordered cross-cover shape theorem

Let P be a poset on n elements, partitioned into k named chains C_1,...,C_k. Within each chain the increasing order is fixed. Define a directed guard as an actual Hasse cover with endpoints in different chains. For every ordered pair of distinct chains A=(a_1<...<a_u), B=(b_1<...<b_v), its guard edges A→B have the form
```
a_(i_1) <· b_(j_1), ..., a_(i_t) <· b_(j_t),
i_1<...<i_t, j_1<...<j_t.
```
Indeed two covers cannot share their source or target within a fixed ordered rail pair: the chain relation between the two other endpoints would contradict coverhood. And if i<i' but j≥j', then a_i<a_i'<b_j'≤b_j, so the edge a_i<·b_j is not a cover. Thus each ordered rail pair is specified by two equally sized increasing subsets, not an arbitrary bipartite matching.

Given chain sizes, the whole poset is reconstructed by transitive closure of those guards and the chain orders. Some choices are invalid (cycles, redundancy, incompatible cover conditions); therefore simply counting all choices gives a valid upper bound. There are at most binom(n,t)^2 choices for a t-edge ordered pair.

## Entropy and the quantitative obstruction

Put d=k(k−1) and let r be the number of directed cross covers. For fixed k≥2, the number of posets supplied by any such marked k-chain construction on ≤N vertices with r guards is bounded by
```
(N+1)^(k+1) (r+1)^d (e d N/r)^(2r)    (r≥1).
```
Proof: choose the size vector and n, then one of at most (r+1)^d compositions r_ij of r. Multiply ∏ binom(N,r_ij)^2; binom(N,t)≤(eN/t)^t and concavity of x log(1/x) bounds the product by (edN/r)^(2r). Ignore duplicate isomorphism classes, which only reduces the count. At r=0 there are just the polynomially many chain-size vectors. Summing over ≤R guards adds at most a polynomial in R times the largest term.

Now fix arbitrary constants k≥2 and C>0, and take N=floor(C log X) (natural log). There exists η=η(k,C)>0 such that
```
2η log(e d C/η)<1/2.
```
For R=floor(η log X), choose η small enough that the bound is increasing for r≤R. The log count is then ≤(1/2+o(1))log X. Thus at most X^(1/2+o(1)) different extension numbers can be obtained by ANY poset on at most C log X vertices having such a k-chain presentation with at most η log X directed cross covers (even if we choose the optimal chain partition separately for each input).

Since the prime number theorem gives π(X)~X/log X, the fraction of primes ≤X representable by this sparse class tends to zero. **In any successful uniform logarithmic-size width-k representation scheme, almost all primes up to X require Ω(log X) actual cross-chain cover edges, or else have no representation within the size budget.** The same counting obstruction applies to almost all integers. In particular r=o(log X) is insufficient, not merely a fixed finite guard bank. This concerns covers, not redundant transitive comparisons.

This conclusion is conditional only in the sense that a successful bounded-width logarithmic-size scheme is not presently assumed to exist. The count and obstruction themselves are unconditional. It is not a lower bound for unbounded-width height-two representations.

## First exact guard kernel

For chains of lengths a,b with one relation A_i<B_j, every extension is a binary shuffle. The relation holds iff among the first i+j−1 slots at least i contain A symbols. Therefore exactly
```
e(P)=Σ_{h≥i} binom(i+j−1,h)binom(a+b−i−j+1,a−h),
```
with infeasible binomials interpreted as zero. At i=1,j=b, it subtracts exactly the one all-B-then-all-A shuffle:
```
e(P)=binom(a+b,a)−1.
```
The four-point N case a=b=2 gives 5 rather than 6. This is the first directed inter-branch interaction; a guard is not an independent multiplicative factor. The entropy bound explains why a fixed small collection of such kernels cannot by itself give a general short-prime spectrum.

## Relation to the physical trees

A finite Collatz basin with its natural reachability order lies in the factorizing rooted-forest class already considered; directed inter-branch comparabilities do not arise merely from adding levels to such a tree. To obtain a dense enough guard bank one must enrich the observer or glue different trajectory registers with genuinely new comparabilities. The ordered-rail theorem is a higher-order constraint on all such possible gluing, and the entropy bound says that the interactions cannot be confined to a vanishing fraction of the logarithmic size budget at fixed width. It does not assert these extra relations are dynamically valid for Collatz.

The Moore-style tree-to-closure distinction is also explicit: independent branch paths can be locally tree-like while the global incidence constraints are a separate resource. Here the guard matching rule is an order constraint, not a graph girth constraint; its information tariff is an exact upper count, not an identification with Moore graph existence.

Archive comparisons: [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [marked modular occupancy](https://github.com/eliottcassidy2000/math/commit/ea81c64e80d9e9a5d7d9a0952f03bb1b27da5b0e). Unlike an analogy by numerical size, these identify the actual sites that carry the coupling.
