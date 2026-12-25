# Transfer 552 — exact Hamilton noise monotonicity and skewness

Source: [KPS S105d](https://github.com/eliottcassidy2000/math/commit/678c69a0fd4d578c281b40bad9d11e99eec1c855). The small-order quadratic variance fit is not an all-size law. Use the exact [even-block energy](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) instead.

Let H be the Hamilton path count of a uniform labelled n-tournament, h=n!/2^(n-1), Z=H/h-1, and Z_r its homogeneous Walsh component. With (n)_r the falling factorial, the exact energies are
E_{2k}(n)=||Z_{2k}||_2²=(n)_{2k}^{-1} Σ_{c≥1} 2^c binom(k-1,c-1) binom(n-2k,c);
E_{2k}≤(4/n)^k/k!. Odd degrees vanish. Interpret out-of-range binomials as zero.

## 1. Every nonzero positive noise correlation decreases strictly
If two boards have independent arc-pairs with correlation q, their normalized covariance is V_n(q)=Σ E_{2k}(n) q^{2k}. For every 0<q≤1, V_n(q)>V_{n+1}(q) for n≥4; V_3=V_4=q²/3.

Indeed E_2(n)=2(n-2)/(n(n-1)), whose successive decrease is 2(n-3)/(n(n-1)(n+1)). For n≥9, E_4 cannot increase: each summand with c≤2 has ratio (n-3)^2/[(n+1)(n-3-c)]≤1. The entire upward tail at n+1 from k≥3 is at most exp(4/(n+1))(4/(n+1))³/6<16/(n+1)³. The leading decrease exceeds this for n≥9, since (n-3)(n+1)²>8n(n-1); the difference is n³-9n²+3n-3, positive for n≥9. Multiply by q² and use q^{2k}≤q². For n=4,…,8 the following exact rows list the nonzero energies in ascending degree:
```
4: 1/3
5: 3/10, 1/60
6: 4/15, 1/45
7: 5/21, 3/140, 1/2520
8: 3/14, 2/105, 1/1680
9: 7/36, 25/1512, 19/30240, 1/181440
```
In each comparison the decrease at degree two strictly exceeds the sum of all positive changes in higher degrees. This proves the result for the full interval, not just noiseless variance.

## 2. The first skewness is positive, despite the score projection's negative skew
In the same ensemble,
E Z³=4/n²+O(n^(-5/2)),
and the standardized third moment is sqrt(2/n)+O(1/n).

Write P=Z_2, Q=Z_4, R=Σ_{r≥6} Z_r. Orient the complete graph arbitrarily to define independent fair signs X on edges and its signed incidence matrix B. Then P=−XᵀKX/(n)_2 with K=BᵀB−2I. Its diagonal is zero, its eigenvalues n−2 (multiplicity n−1) and −2 (multiplicity (n−1)(n−2)/2). Only triangles of distinct edge indices contribute to the cubic expectation, giving E(XᵀKX)^3=8 tr K³=8(n−1)(n−2)n(n−4). Consequently
E P³=−8(n−2)(n−4)/(n²(n−1)²)=−8/n²+O(n^−3).

The degree-four Walsh supports are simple four-edge paths and two disjoint wedges. On each, the coefficient of P² is 8/(n)_2² times the sign of the product of the oriented path or wedge monomials: the two degree-two factors can appear in either order. The coefficient of Q has the same sign and magnitude 2/(n)_4 for one path, 4/(n)_4 for two wedges. There are (n)_5/2 supports of the former type and (n)_6/8 of the latter. Orthogonality therefore gives
E[P²Q]=(8(n)_5+4(n)_6)/[(n)_2²(n)_4]=4/n²+O(n^−3).

For rigorously controlling the remaining terms, Boolean Bonami–Beckner hypercontractivity gives ||Z_{2k}||_3≤2^k ||Z_{2k}||_2. The energy bound makes ||P||_3=O(n^−1/2), ||Q||_3=O(n^−1), ||R||_3=O(n^−3/2), by summing the factorially decaying series. Hölder thus bounds every omitted cubic term by O(n^−5/2) or smaller. In particular E Z³ = E P³+3 E[P²Q]+O(n^−5/2). Also Var Z=2/n+O(n^−2). This proves the stated skewness. It is a random-labelled-board asymptotic, not a score-conditioned or extremal result.

## Connections
- [Three tight completeness regimes](https://github.com/eliottcassidy2000/math/commit/38391b648e7652d1e573c03ed39c471a38a39fa0): the small finite bank and analytic tail have distinct roles.
- [Factorization as type pattern](https://github.com/eliottcassidy2000/math/commit/d29c257a00d10878eda52a9ac2340d4d20e64340): the four-edge forest has two types, with different multiplicities.
- [Three-gap/Stern–Brocot cap kernel](https://github.com/eliottcassidy2000/math/commit/fec059f3ddb1a1bb0da150dbe996cb25400e91f5): one should preserve the full parameter (q here), not infer it from one endpoint.
- [Peer's degree-four Gaussian-square limit](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17): its dependence on the leading mode is exactly why the mixed cubic moment changes the sign. Next: separate the order-n^{-1/2} Edgeworth correction from rare-board tail bounds.
