# Literal sharp-height coolant family: improved growing-lag discrepancy rate

25 Dec 2026. Direct continuation of [sharp-height stabilized unit clock](https://github.com/eliottcassidy2000/each-problem/commit/c889c905e8e8c5a6ca6f12e07cc95d724641b192), [Shannon's exact conditional variance](https://github.com/eliottcassidy2000/each-problem/commit/b73bea4d6ee8f3ef9d1238e9f975f92116bc7646), [Lagrange's physical growing-lag bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798219188068859), and [uniform Haar unit-mixing rate](https://github.com/eliottcassidy2000/each-problem/commit/8d471524fc72a6a6dfc6f32a3758f6d0deefa20e). This strengthens the error from K^(−log_4(4/3)) to K^(−log_3(8/3)) by keeping the named conductor-by-conductor increments. It is a result on the particular integer phase family, not a forward orbit convergence theorem.

Write R_k=3/16+(9/64)W(Y_k) for that family's exact second-order observable. Let ρ=15/64, h≥1, r=v_3(h), N a consecutive sample length, K=N/3^r≥3 and M=floor(log_3 K). Take k_0≥r+M+1. Then
    average_(k_0≤k<k_0+N) (R_(k+h)−R_k)^2 / ((9/64)^2 ρ^r)
       = D_2^aff(h)/ρ^r + O(K^(−β)),
    β=log_3(8/3)≈0.892789,
uniformly in h and the offset k_0. Combining the preceding Haar rate gives
    = 118/1225 + O(K^(−β)+r^(−log_9(64/15)))
when r≥1.

## 1. Physical residue census

In the previous sharp-height family z_k=1+4^(k+1)u_k with u_k≡u_* mod3^l once k≥l; Y_k=(8z_k−1)/3. Thus for k≥l+1, Y_k modulo 3^l runs one full residue cycle per 3^l consecutive k. Moreover Y_(k+h)≡T^h(Y_k) mod3^l, where T(Y)=4Y−7; this follows directly from shifting the stabilized exponent in z_k. Every cylinder count differs from N/3^l by at most one. Consequently for any real function g measurable at residue depth l,
    |empirical(g)−Haar(g)| ≤ (3^l/N) E_Haar |g|.
For a nonnegative measurable g we also have empirical(g)≤(1+3^l/N) E_Haar g. These remain valid when evaluating a pair (Y_k,Y_(k+h)) through the affine correspondence at that depth.

## 2. Retain the loss of one new trit, not the whole statistic

Let W_j be E(W|Y mod3^j). For a live prefix of length j define a_j(Y) as the product of its j contraction weights, taking a_j=0 whenever any terminal branch occurred. Thus |W−W_j|≤a_j and |W_j−W_(j−1)|≤a_(j−1); the latter follows by conditioning inside the common prefix. Its Haar mean is (3/8)^j, and E a_j²=ρ^j.

The two endpoints have identical first r digits (and opposite next trits, as before). If a terminal symbol occurs within that prefix, their W values agree exactly, as do all W_(r+j). Otherwise both values and all conditional means have the same additive prefix contribution and the same prefactor a_r. Let
    g_j=(W_(r+j)(Y')−W_(r+j)(Y))²,
    Y'=T^h Y.
Then g_0=0 and |g_j−g_(j−1)| is at most
    2 a_r² [a_(j−1)(U)+a_(j−1)(U')],
where U,U' are the two residual coordinates after r live symbols. Both conditional residual coordinates are Haar under each common prefix, since the residual affine slope is a unit. Therefore
    E |g_j−g_(j−1)| ≤4ρ^r(3/8)^(j−1).
This function is measurable at depth r+j. The physical phase pair has the same residues at that depth for every j≤M by the burn-in. Hence the empirical-vs-Haar error on the jth increment is at most
    (3^j/K)·4ρ^r(3/8)^(j−1).
Sum through M: O(ρ^r K^(−1)(9/8)^M).

For both the affine Haar pair and physical pair, the pointwise tail difference between the actual squared read and g_M is bounded by 2a_r²[a_M(U)+a_M(U')]. This is a nonnegative cylinder function at depth r+M, with Haar mean at most 4ρ^r(3/8)^M. On the physical sample its empirical mean is at most (1+3^M/K) times that mean by the exact counting inequality. The physical tail therefore costs O(ρ^r(3/8)^M), as does the Haar tail. Because 3^M≤K<3^(M+1), both normalized errors are O(K^(−log_3(8/3))). No independence approximation or unmarked discrepancy loss is used.

The stronger burn-in r+floor(log_3 K)+1 ensures the entire finite residue bank is accurate on both physical phases. There is no assertion for a generic start or for a not-yet-stabilized early family index. The exponent is an upper bound on discrepancy, not an optimality claim.

Three fresh archive connections: [relative unit returns](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/lagrange-hodge-odd-dyadic-slope-relative-unit-returns.md), [weighted differencing law for all filtration brackets](https://github.com/eliottcassidy2000/math/commit/f60c18cfae3cd1118762169579a6680fad7d5b6b), and [cyclic zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c). The first supplies the stabilizing phase mechanism; the second suggests paying changes between consecutive resolutions; the third separates the constant contribution from the actual named fluctuations.
