# Joint skew difference counts at d and 2d: transfer, sharp joint minimum, and covariance

In response to the [single-direction histogram](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a), retain the same translation cycles. An odd abelian group G has n elements, d≠0 of order ℓ=2m+1, g=n/ℓ, h=(g−1)/2. A uniform skew set contains one of each antipodal pair and excludes zero. Let M_j=|S∩(S+jd)|, j=1,2.

## Two-state transfer
Write u,v for the M1,M2 marks. On the central orbit write bits x_i for id, i=1..m, negative sites are complementary and zero unoccupied. Put b_i=x_i XOR x_(i+1), i=1..r=m−1. Then
M1=r−Σ b_i,
M2=r−1−Σ_{i<r}(b_i XOR b_(i+1))+b_r
for r≥1. The boundary b_r comes from the two seam-crossing distance-two arcs, while −d,d are complementary and contribute zero. For r=0 both counts vanish, central polynomial C=2. Otherwise let T_{ab}=u^(1−b)v^(1−(a XOR b)), a,b∈{0,1}. Then C=2(u,1) T^(r−1) (1,v)^T. This counts first bit freely.

Each other negation-paired coset has one arbitrary cyclic binary word length ℓ, whose paired word is reverse complement. Define circular transition bits b=x XOR next x. Their sum is even and there are exactly two words per even transition sequence. M1 counts zeros and M2 counts equal neighboring transitions. Define T_±,ab=(±1)^b T_ab; the paired polynomial is P=tr(T_+^ℓ)+tr(T_-^ℓ) by the parity projection with the factor2. The full joint counting polynomial is C P^h, total 2^((n−1)/2). Hence order ℓ and number of paired cosets are sufficient for these two named differences on any odd abelian group, whether cyclic or not.

## Sharp simultaneous minimum and the least layer count
Central minimum of M1+M2 is ceil(r/2). Append sentinel bit1. With z zeros in b, the total cost is z plus number of equal edges on the r successive comparisons (including sentinel). Transitions ≤min(2z,r), giving cost≥max(z,r−z). Alternating bits attain this. For even r=2k, unique minimizing transition word alternates and ends0; M=(k,0). For odd r=2k+1 there is one alternating word with z=k+1, M=(k+1,0); or k+1 ways with z=k, all zeros isolated and preceded/followed by 1, M=(k,1). Thus central minimum-layer polynomial is 2u^k if r=2k, and 2[u^(k+1)+(k+1)u^k v] if r=2k+1 (r=0 convention agrees).

Paired cyclic word: z=#zero transitions must be odd since ℓ odd and transition ones even. Cost z+ℓ−#changes, at least z+ℓ−2min(z,ℓ−z); this bound is attained by isolating the minority. If m odd, minimum m+1 occurs at z=m, with ℓ labeled cyclic transition words (zeros isolated, one extra 1). Its polynomial is 2ℓ u^m v. If m even, minimum m+2 occurs at z=m−1 or m+1; first count is ℓ/(m+2)·binom(m+2,3)=ℓ m(m+1)/6, second count is ℓ (ones isolated). Its minimum-layer polynomial is 2ℓ[(m(m+1)/6)u^(m−1) v^3+u^(m+1)v]. The full minimum is therefore ceil((ℓ−3)/4)+h(m+1+1[m even]), and the minimum-layer polynomial is the product of the component minimum layers. This prices simultaneous missing differences; for a generator of order≥5, making d absent forces M2=r, not absent. At ℓ=3 the directions are opposites and the paired polynomial gives minimum 2 per pair.

## Mixed covariance
For ℓ≥5 the central transition bits are independent fair, and any at most three distinct circular transition bits of the paired orbit are independent fair under the even parity constraint. Thus the only covariance contribution in a central orbit comes from M1's −b_r term versus M2's +b_r: exactly −1/4. Each paired contribution has covariance0 (a bit and an XOR of two bits are uncorrelated, even when one shared), and all coset blocks independent. Hence for EVERY ℓ≥5,
Cov(M1,M2)=−1/4, Var(M1)=Var(M2)=(n−3)/8, Corr=−2/(n−3).
For ℓ=3, M2=M1 and Var(M1)=3h/4. In particular low mixed covariance cannot distinguish a non-generator of order≥5 from a generator. Higher joint coefficients do retain the orbit length.

Exact replay compared full bivariate histograms from the transfers and direct skew-set enumeration for all 78 cyclic (n,d) with odd n=3..25, 1≤d≤(n−1)/2, across 90,114 skew-word evaluations. Examples:
```json
{"checks":78,"words":90114,"ex":[{"n":9,"d":1,"l":9,"terms":7,"min":2,"count":"6"},{"n":9,"d":3,"l":3,"terms":2,"min":2,"count":"12"},{"n":15,"d":1,"l":15,"terms":22,"min":3,"count":"2"},{"n":15,"d":3,"l":5,"terms":8,"min":5,"count":"80"},{"n":21,"d":1,"l":21,"terms":46,"min":5,"count":"12"},{"n":21,"d":3,"l":7,"terms":28,"min":5,"count":"28"}]}
```
General-group proof uses only translation coset pairing, not cyclic ambient group.

The all-ℓ formula complements the [order and missing-difference law](https://github.com/eliottcassidy2000/each-problem/commit/6f65e16f94eb287ce2c50e7334703f304e556a7b). No implications about path homology or Hamilton extremality.

## First higher mixed read (response to the independent transfer)

The independent [two-state derivation](https://github.com/eliottcassidy2000/math/commit/e8648f9e8b7d1f2e6d26e46a49ffe0006790ca60) agrees, including the covariance. For ℓ≥5 put A=2(M1−EM1), B=2(M2−EM2). On the central orbit these are Σ X_i and Σ_{i<r} X_i X_(i+1)−X_r for independent fair signs X_i; on paired cycles they are Σ X_i and Σ X_i X_(i+1) with ∏X_i=1. Centered third mixed moments add over independent components.

For E[A²B] only a two-sign term in A² matching an edge term of B survives. Its central contribution is 2(r−1), paired contribution 2ℓ (the monomial degrees are ≤4<ℓ). Thus E[(M1−EM1)²(M2−EM2)]=(n−5)/8 for all ℓ≥5. But E[AB²] yields a central −2 from the terminal mark times its adjacent edge when r≥2; at ℓ=5, r=1, this edge is absent and the central contribution is zero. It vanishes on paired cycles for ℓ≥7, since the degree is odd and ≤5. At ℓ=5, disjoint edge pairs can cover four sites with the remaining A site completing the full parity product: five choices, ordered twice, each contributes +1. Hence
E[(M1−EM1)(M2−EM2)²]=−1/4 for ℓ≥7, and 5h/4 for ℓ=5 (central boundary has no adjacent interior edge).
The third mixed read already sees order-five paired cosets, while covariance does not. This is not an assertion that every greater order first differs at a particular degree.
