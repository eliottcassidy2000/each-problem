# Transfer 916 — exact Perron power floor

Source: [opus:2026-03-16:S90aq](https://github.com/eliottcassidy2000/math/commit/1efff7e7572b90573a3471f19840f9c61a608f5a), which incorrectly describes the Perron power as approaching the Mersenne trace from above (its own data show the opposite).

**Theorem.** For k≥2 and τ_k the unique positive root >1 of x^k=x^{k-1}+...+1,
 
  2^k-(k+1)/2 < τ_k^k < 2^k-k/2.

In particular floor(τ_k^k)=2^k-floor(k/2)-1. The signed sum of the other k−1 eigenvalue powers is between k/2−1 and (k−1)/2, both strictly. It is positive, not an absolute sum, and diverges linearly while its relative size vanishes.

Proof: put B=2^k, y=τ_k^k. Since (τ_k−1)f_k(τ_k)=0, τ_k=2−1/y. Hence F(y)=(2−1/y)^k−y=0. The only roots for y≥1 are 1 and τ_k^k: x=2−1/y gives x^k(2−x)=1, which for x>1 is equivalent to Σ_{i=1}^k x^{-i}=1, a strictly decreasing function. F(B)<0. For y_-=B−(k+1)/2, Bernoulli gives F(y_-)≥(k+1)/2−kB/(2y_-). This is positive when 2B>(k+1)^2 (k≥4); k=3 has equality in that comparison but the Bernoulli inequality is strict. k=2 follows from τ_2²=(3+√5)/2. Therefore y>y_-. For the upper bound, using y=B(1−1/(2y))^k, B−y=y[(1−1/(2y))^{-k}−1]>k/2 by the strict binomial series. Subtract y from the exact Mersenne trace B−1. This proves all claims. It also corrects the invalid AM–GM application to complex eigenvalues in the archived script; their product is 1, but they are not all positive.

Exact replay: for k=2..100 verify the two signs by integer exponentiation: for rational test y=a/2, sign F(y) is sign(2(2a−2)^k−a^{k+1}). All 99 pairs pass. 

Interpretation: the Perron-only observer forgets a growing additive residue even when its relative error is tiny. It does not classify Mersenne primality or prove Chan–Pak.