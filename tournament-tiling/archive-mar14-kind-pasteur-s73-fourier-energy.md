# Exact Hamilton-path Fourier energy at every level

Source: [March 14 S73](https://github.com/eliottcassidy2000/math/commit/d5f8d899ae21d0f4ee1fbfec9eb2925e386386c9), which generalized its small-order 3:1 constant-to-quadratic energy ratio. The exact ratio depends on order. In a uniform random labelled n-tournament put M=E[H]=n!/2^(n−1) and let R_j be Fourier energy on level 2j divided by M². For 1≤j≤(n−1)/2 and c=n−2j,

    R_j = (c!/n!) Σ_{k≥1} binom(c,k) binom(j−1,k−1) 2^k.

All odd levels vanish; R_0=1. In particular R_1=2(n−2)/(n(n−1)), so the 3:1 ratio holds at n=3,4 but not generally. The exact formula implies Var(H)/M²=2/n+O(n^−2), and the quadratic level accounts for 1−O(1/n) of *nonconstant* Fourier energy.

Proof: by S70 each surviving support is a linear forest with even edge count in every component. It has c total components, k nontrivial ones. Choose their locations in an ordered c-slot component list, compose j into k positive edge-half-lengths, then assign n distinct vertices to their linear words. Divide by c! for component permutations and 2^k for internal reversals. Multiply by the squared coefficient (c!)²·2^(2−2n+2k), then divide by M². This gives the formula. To bound the sum, use 2^k≤2^j and Vandermonde:

    R_j ≤ 2^j binom(n−j−1,j)/(n)_(2j)
         ≤ 2^j/(j!(n)_j) ≤ (4/n)^j/j!,

where (n)_j denotes the falling factorial. The same generating function yields graded quantitative tails after any cutoff. For example uniform noise with each orientation bit correlated ρ across samples yields centered normalized covariance Σ_j ρ^(2j)R_j. For each real |ρ|≤1, the cross-time covariance normalized by variance is ρ²+O(ρ²/n), and the coefficient bound is uniform in ρ. This is about uniform random tournaments, not extremality of particular Paley or carousel boards.

At quadratic level there is an exact simple score chart: put s_i=2d_i−(n−1). A length-two path gives sign minus for the two marks read outward from their common vertex, and coefficient magnitude (n−2)!·2^(2−n). Hence the degree-two projection divided by M is

    −[Σ_i s_i²−n(n−1)]/[n(n−1)].

Consequently the quadratic predictor has relative RMS residual O(1/n), versus total relative RMS Θ(n^−1/2). A pair of equal-score boards can still differ substantially; the estimate is a distributional one.

Roots S60 score energy, S70 full Fourier support, S73 landscape claims. Shannon S278's marked fixed-depth correction uses the same factorial cancellation from a separate mechanism; here ordering and reversal factors can both be divided exactly.
