# Fractional simplicial probabilities and the genuine b-ary equality exponent — transfer 1142

Source opus:2026-03-22:S177, math commit 8391737ca96e0211ef6cb74f803c3c4e3f252ce6.

Define S_a(k)=(a)_k/k! (rising factorial). The archive correctly relates differences/prefix sums through (1−x)^(-a), but the claim that uniform b-ary physical comparisons have fractional parameter a=1/b does not follow and is false for the natural multinomial score read.

## Exact denominator at every rational parameter
If a=A/B in lowest terms, B≥2, then

    denominator(S_a(k)) = B^k ∏_(p|B) p^v_p(k!).

Indeed S_a(k)=∏_(i=0..k−1)(A+Bi)/(B^k k!). For each p|B every numerator factor is prime to p, forcing the displayed denominator valuation. For p∤B, at every power p^r the indices satisfying A+Bi≡0 mod p^r form one residue class, hence at least floor(k/p^r) of them occur among k consecutive indices. Their total valuation is at least v_p(k!), so every other prime cancels from the denominator. This also works for negative nonintegral rational a. At any half-integer a with odd numerator, the denominator is exactly 2^(2k−s₂(k)), not the archive's speculative list excluding Mersenne numbers.

## A valid fractional probabilistic model
For 0<a<1 take U with Beta(a,1−a) density. Draw conditionally independent Bernoulli(U) bits, and define an event of k consecutive successes. Its probability equals

    E U^k = B(a+k,1−a)/B(a,1−a) = (a)_k/k!.

The moment sequence uniquely determines U on [0,1] by polynomial density, so this realizes the fractional coefficient in an explicit exchangeable random environment. At a=1/2 it is the arcsine mixing law; at a=1 the degenerate U=1 works. Parameters a>1 cannot be success probabilities because S_a(1)>1. Thus prefix integration may produce counts or weights rather than physical probabilities. In particular S_(-1/2)(k) is negative for k≥1 and its power series at x=1 converges absolutely (terms O(k^(-3/2))), with sum zero; neither the alternating-sign nor divergence claims in the source apply.

## Uniform b-way histogram equality
Take two independent strings of k independent uniform choices among b categories. The exact probability that their entire count histograms agree is

    Q_b(k)=b^(-2k) Σ_(u_1+…+u_b=k) binom(k;u_1,…,u_b)^2.

This is a natural extension of comparing two complete score-type registers. For b=2 it equals binom(2k,k)/4^k—the Wallis event from the ordinary tournament. For every fixed integer b≥2,

    Q_b(k) ~ b^(b/2)/(4πk)^((b−1)/2).

To prove the asymptotic, omit the last count coordinate: the difference of the two independent multinomial vectors is the sum of k independent lattice increments. Their characteristic function is

    φ(t)=b^(−2)|1+Σ_(j=1..b−1)e^(it_j)|²,

with unique modulus-one point t=0 mod 2π. The increment covariance equals 2Σ, with Σ=(1/b)I−(1/b²)J in dimension b−1 and detΣ=b^(−b). The exact Fourier inversion integral of φ^k over the torus is asymptotic to its Gaussian neighborhood at zero (Taylor expansion and exponential decay outside any fixed neighborhood), yielding (2πk)^(-(b−1)/2)/√det(2Σ) as displayed. No independence is assumed between different counts within a string.

For b≥3 this does not match S_(1/b)(k)~k^(1/b−1)/Γ(1/b): the exponents disagree (already 1 vs 2/3 for b=3). This is a concrete separation of independent categorical comparisons from the continuously tunable beta-mixture model. The latter introduces exchangeable latent dependence, not a fractional number of outcomes. For ordinary tournaments the exact one-flip fiber probability, rather than a global rigidity or spectral assertion, is the legitimate b=2 special case.
