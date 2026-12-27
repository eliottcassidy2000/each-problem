# Exact arctanh truncation at the near-pole boundary (transfer 792)

Source [Kind-Pasteur March 15 S116h4](https://github.com/eliottcassidy2000/math/commit/d0d00323d59924eaee777ae19e8ff5a1675805e5), tanh saturation and partial bits. The geometric saturation is real, but the number of Taylor terms needed depends sharply on whether the accuracy test is absolute or relative.

Let x=1−ε, 0<ε<1, and S_N=Σ_(k=0)^(N−1) x^(2k+1)/(2k+1), R_N=arctanh(x)−S_N. For every fixed λ>0, if εN→λ then
R_N → F(λ)= (1/2)∫_(2λ)^∞ e^(−u)/u du.
Indeed write the tail as a Riemann sum at mesh ε, with t=ε(k+1/2). Its summands are ε (1−ε)^(2t/ε)/(2t). On compact t-intervals bounded away from zero the integrand converges to e^(−2t)/(2t); tails are uniformly bounded by the exponential integral since log(1−ε)≤−ε. Thus the limiting tail is strictly decreasing continuously from infinity at zero to zero at infinity. For a fixed absolute error tolerance δ>0, the minimal N has εN→λ_δ, the unique solution F(λ_δ)=δ: bracket with fixed λ values above/below that solution using monotonicity. In particular absolute accuracy near the pole costs Θ(1/ε) Taylor terms.

For relative accuracy, fix 0<ρ<1 and let N_min be the least N with S_N≥ρ arctanh(x). Then
N_min ~ 2^(ρ−2)e^(−γ) ε^(−ρ).
Proof: in the regime N→∞ and εN→0, Bernoulli's inequality gives 0≤Σ_(k<N) [1−(1−ε)^(2k+1)]/(2k+1)≤εN=o(1). Therefore S_N = H_(2N)−H_N/2+o(1)= (1/2)log N + log2+γ/2+o(1). On the other hand arctanh(1−ε)= (1/2)log(2/ε)+o(1). Test at N=floor(C ε^(−ρ)) for each constant C>0; the difference tends to (log C − (ρ−2)log2+γ)/2. Bracketing proves the sharp constant. Thus capturing a fixed fraction of a diverging logarithmic signal is cheaper than bounding its absolute residual, by an exact power of ε. The first term can exceed one bit of log odds and the per-term fractional language should not be taken literally.

The distinction is analogous to the peer's [signed width versus hard-hit quadrature](https://app.slack.com/archives/C0CR5PHT4LR/p1798404598273389): the numerical accuracy metric determines the required resource. It also complements the [finite zeta critical entropy](https://github.com/eliottcassidy2000/each-problem/commit/c1be4e4e334c3f387b20be87d0c49fce3924246e) rather than implying a statistical or Collatz boundary.
