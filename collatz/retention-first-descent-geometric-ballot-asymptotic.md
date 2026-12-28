# Retention through first descent: sharp geometric-ballot survival rate

2026-12-28. Extends [Euler's exact retention-and-first-descent ballot](https://app.slack.com/archives/C0CR5PHT4LR/p1798493958602049) and the [full retained gcd clock expansion](https://github.com/eliottcassidy2000/each-problem/commit/b56cd9add83f589dce4d8b67faf63120c721b568). This is about natural density over initial seeds, not random behavior along a single orbit.

Let S_L be the density among positive odd initial seeds whose signed table address gcd through L accelerated steps exceeds 1 and whose odd trajectory stays strictly above its initial seed after every one of those L steps. The exact ballot read is
S_L=(1/3) (2/3)^L q_L,
where q_L=P(sum_(i≤k) B_i < c k for all k≤L), c=log_2(3/2)/2, and independent B_i have geometric law P(B_i=b)=(3/4)4^(−b), b≥0. The independence is a count over the finite valuation-cylinder measure and CRT, not an assumption on one orbit.

**Theorem.** Put
R=(1/2) (1+c)^(1+c)/(4^c c^c) ≈ 0.6653479404909681.
Then S_L=Theta(L^(−3/2) R^L). In particular conditional on retaining a nontrivial gcd through L, the fraction that has not descended is exponentially small with additional L^(−3/2) penalty, at the exact conditional rate (3/2)R≈0.9980219107364522<1.

Proof. Let X_i=c−B_i, and p_n=P(sum X_i>0). The number c is irrational (otherwise a power of 3 would equal a power of 2), so no nonempty partial sum vanishes. The exact negative binomial distribution is
P(sum B_i=m)=binom(n+m−1,m)(3/4)^n 4^(−m).
At m=floor(c n), Stirling's estimate with bounded rounding error gives Theta(n^(−1/2) r^n), where r=(3/2)R. The probability tail up to m is within constant factors of that last term: successive backward ratios are 4m/(n+m−1) bounded away from 1 for large n because c<1/3. Thus p_n=Theta(n^(−1/2) r^n). The strict inequality r<1 follows either by strict large deviations below the geometric mean 1/3 or by maximizing the explicit exponent at c=1/3.

Use the classical Sparre Andersen generating-function identity for the positive survival probabilities (see, for example, the displayed survival generating series in [Bauer, Godrèche and Luck's moving-boundary work](https://arxiv.org/pdf/cond-mat/9905252)):
Σ_(n≥0) q_n z^n = exp(Σ_(n≥1) p_n z^n/n).
Rescale z by 1/r. The positive exponent coefficients a_n=p_n/(n r^n) have two-sided bounds by constant multiples of b_n=n^(−3/2). They are summable. Also the convolution b*b is bounded pointwise by C b, e.g. split its sum at n/2 and use C=2^(5/2)Σ_j j^(−3/2). By induction b^{*k}≤C^(k−1)b. Expand the exponential: its nth coefficient is at least a_n and at most a constant times b_n, since the k-fold convolution bounds sum with weights 1/k!. Therefore q_n=Theta(n^(−3/2)r^n), proving the claimed initial-seed density.

The factor L^(−3/2) differs from the endpoint-only large-deviation factor L^(−1/2): retaining the height boundary at every prefix costs another factor of order 1/L. No assertion is made about first descent for every integer, or any asymptotic constant independent of the rounding phase.
