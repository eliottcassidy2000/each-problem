# An all-scale fractional-coloring reformulation of the fixed-length asymptotic

Let F(N)=log(N/r_k(N)), where r_k is the interval extremal function for k-AP-free sets, and G(N)=log χ_f([N]) for the same progression hypergraph. The [clipped-translate cover](https://github.com/eliottcassidy2000/each-problem/commit/112d5ddfb4e3fb0876f42202fe4e8e22240da87d) gives G(L)<=F(M)+log(1+(L-1)/M) for any L,M, and F(L)<=G(L) by the uniform dual weight. In particular for 0<ε<1
```
G(floor(εN)) - log(1+ε) <= F(N) <= G(N)
```
when floor(εN)>=1. This is a matching all-scale squeeze in the other direction, not a good-shell estimate.

## Exact equivalence for slow profiles

Let H(N) be any real profile with H(floor(cN))-H(N)->0 for every fixed c>0. Then
```
F(N)=H(N)+o(1)  iff  G(N)=H(N)+o(1).
```
For the reverse implication apply the preceding squeeze at fixed ε and then let ε tend to zero. For the forward implication use F(N)<=G(N)<=F(ceil(N/ε))+log(1+ε), then take the same two limits. In both arguments the o(1) is on all integer scales, not a density-one subsequence. In particular the dossier's proposed H=C(log N)^t-d log log N+B, 0<t<1, is equivalent to the same asymptotic for the fractional program. In particular, if either F or G is additively slowly varying, the other is too and F-G tends to zero. No assertion of slow variation on all scales is made here.

## A smaller certificate bank without exceptional-scale assumptions

It is enough to exhibit matching fractional covering and fractional packing certificates of value exp(H(N_j)+o(1)) on one deterministic mesh. Indeed G is nondecreasing by induced restriction. If the successive H(N_j) differ by o(1) and H is eventually increasing, sandwich at the adjacent grid points gives G=H+o(1) everywhere, then the first result transfers to actual maxima. For the stated profile, it suffices that
```
log N_(j+1) - log N_j = o((log N_j)^(1-t)).
```
The classical Behrend upper bound on F implies t<=1/2 for a valid candidate. Thus N_j=floor(exp(j^a)) for any fixed 1<a<2 covers all such candidate exponents, without having to know t. Over a range N<=X one needs only O((log X)^(1/a)) scales. This is a bound on the number of scales, not the size or complexity of each LP certificate.

The dual is literal: nonnegative weights w_x with Σ_(x in B) w_x<=1 for every k-AP-free B give the lower bound Σw_x on χ_f. The primal is a weighted family of such sets covering each site at weight >=1. No sign-error estimate is established in this note. Given all-scale slow variation of G, one can also replace the logarithmic deficit by G in the [dossier's signed power means](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5): the inputs differ by o(1), and the ratios of consecutive shifted deficits are bounded at each fixed power by the standard no-carry lower bound on r_k of the larger interval. Explicitly choose each of p digits from a k-AP-free subset of [0,floor((n+1)/2)-1] in base n for integer p; the resulting p-digit product is k-AP-free by reading its first nonconstant coordinate, since every 3-term consecutive subprogression in the word has no carry. For k>3 the coordinate progression might be constant until its first differing place, and then has k distinct terms. Partitioning [n] into two subintervals supplies F(n^p)<=pF(n)+O(p). Thus the change in E_p is o(1) pointwise under the additional slow-variation condition. This is not a proof of that condition or either mean.

Three archive lenses: [correcting an order-two shadow](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L16807-L16813), [single-far factors versus tight doublets](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L42915-L42921), and [two-block Helly witnesses](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56715-L56721). The new task is finding matching weighted certificates, not simply sampling r_k values.
