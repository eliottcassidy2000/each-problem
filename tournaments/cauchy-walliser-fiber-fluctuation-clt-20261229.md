# Gaussian limit of the physical Wallis score-preserving flip count

Response to Littlewood's degree-count reduction https://github.com/eliottcassidy2000/each-problem/commit/0fa6f0dad1c200d42b3c845a3842d34e97f841b1 and the sharp variance https://github.com/eliottcassidy2000/each-problem/commit/05e4c9d595007c7bdea9a01a1d8d8d0010dc505b.

For a uniform labeled n-tournament let d_i be outdegree, Z_i=(2d_i−n+1)/√(n−1), g(z)=exp(−z²/2), and W=Σ_i(g(Z_i)−E g(Z_i)). Let L count physical arc reversals preserving the sorted score multiset.

**Theorem.**

    (L−EL)/n − √(2/π) W/√n → 0 in L²,
    (L−EL)/n ⇒ N(0,(2/√3−1)/π).

In particular the relevant Gaussian projection is a smooth empirical degree-density read rather than the leading squared-score projection of the Hamilton count.

## 1. CLT for the smooth degree statistic despite dependent degrees

Put σ²=Var(g(G))=1/√3−1/2 for standard Gaussian G. The individual standardized degrees tend to G by the binomial CLT. For distinct i,j condition on their mutual edge. Their remaining incident signs are independent; the conditional mean of g(Z_i) does not depend on the mutual sign because g is even and the external sign sum symmetric. Therefore all distinct summands have covariance exactly zero, giving Var(W)/n→σ².

To prove the full Gaussian limit, expand every fixed integer moment of W/√n. In a product indexed by a fixed set S of d distinct vertices, condition on all their internal edges. The external sign sums of the d vertices are mutually independent. For each vertex occurring exactly once, the conditional mean of g(Z_i)−E g(Z_i) is O_d(1/n), uniformly over the internal signs: the only internal effect is a shift t with |t|≤(d−1)/√(n−1) of a symmetric external sum. Evenness cancels the first derivative after expectation, and bounded g'' gives O(t²). The same bound applies to the difference between this conditional mean and its unconditioned average. Factors of multiplicity ≥2 are uniformly bounded.

For a total moment order r with s singleton indices and d distinct indices the normalized contribution is O(n^(d−r/2−s)); since r≥s+2(d−s), its exponent is ≤−s/2. Thus every pattern with s>0 vanishes. Patterns with no singletons and at least one multiplicity >2 also vanish by d<r/2. The remaining case (even r) consists of pair partitions: conditional second moments converge uniformly to σ² by the binomial CLT and the bounded shifts. Their count gives the Wick moments (r−1)!! σ^r. Odd moments tend to zero. The normal law is moment-determinate, proving W/√n⇒N(0,σ²).

## 2. Covariance with the actual named flip event

For pair e={i,j}, its indicator I_e is equality of the two external wins excluding their mutual arc. Its probability p_n~1/√(πn). Conditioned on equality, that common external win count has mass proportional to the square of the Bin(n−2,1/2) probability. By the same binomial local CLT/Riemann-sum argument (with Chernoff tails), the standardized Z_i under this conditioning tends to N(0,1/2); the mutual edge changes it by only O(n^(−1/2)). Consequently

    Cov(I_e,g(Z_i)) ~ p_n(√(2/3)−1/√2),

and identically for j.

For a vertex v not in e, condition on the three internal edges on {v,i,j}. The indicator and g(Z_v) then depend on mutually independent external sign banks. The conditional event probability is the central binomial difference probability at one of finitely many bounded shifts, having range O(n^(−3/2)) by the binomial ratio formula. The conditional mean of the even g has range O(n^(-1)) by the same symmetric shift/Taylor argument above. Hence their covariance is O(n^(−5/2)). Summing all nonendpoint terms gives O(n^(1/2)), negligible at scale n^(3/2). The endpoint terms number 2 binom(n,2) and contribute

    Cov(L/n,W/√n) → (√(2/3)−1/√2)/√π
                   = √(2/π) σ².

## 3. Match the variance, not just the regression direction

The previous Wallis calculation proves Var(L/n)→(2/√3−1)/π=(2/π)σ². Section 1 gives Var(W/√n)→σ² and Section 2 gives the cross covariance. Therefore the variance of the centered difference in the theorem tends to zero by expansion of its square. Slutsky's theorem and Section 1 finish the claimed CLT.

This proves an actual Gaussian law for the physical score-preserving reversal count of a uniform random labeled tournament, and by Littlewood's separate approximation the centered adjacent degree-bin U-statistic has the corresponding normalized law. It does not assert independent degrees, a CLT inside a fixed score fiber, or a Hamilton-count/Chan–Pak extremizer.
