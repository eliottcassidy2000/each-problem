# A second square-root boundary inside the high Walsh shell

Source: [S110i](https://github.com/eliottcassidy2000/math/commit/e1ce8dc4adb6e13f0d38145023791dd6ad9b92b8). Its alleged block interaction deficit actually comes from replacing the exact Delannoy-type numerator with a Stirling/decorated word count. Keep the exact component distribution of squared Walsh energy at degree 2k, n=2k+s blocks after selected-edge contraction: Pr(C=c) proportional to 2^c binom(s,c)binom(k−1,c−1). Near the top s≤k; define J=s−C, the unused-component deficit.

For j=0,...,s−1 the exact relative weights are
w_j/w_0=2^(−j) binom(s,j)(s−1)_j/(k−s+1)^(rising j).
Thus if s,k→∞ and s²/k→λ∈[0,∞), for every fixed j this ratio tends (λ/2)^j/j!. Uniform exponential domination holds because binom(s,j)≤s^j/j!, (s−1)_j≤s^j, and the denominator≥(k−s+1)^j. Dominated summation proves J→Poisson(λ/2), including all fixed moments. If s²/k→0 (even if s stays bounded) the probability C=s tends to 1; at finite λ it tends to exp(−λ/2). The energy chooses maximally many forest components up to a Poisson deficit.

For s/k→0 and s²/k→∞, write μ=s²/(2k). The adjacent-weight ratio is
w_(j+1)/w_j=(s−j)(s−1−j)/[2(j+1)(k−s+1+j)].
It is decreasing in j. Uniformly at j=(1±ε)μ it approaches 1/(1±ε); hence the mode is (1+o(1))μ. Comparing a geometric tail beyond (1+ε)μ with the intervening (1+ε/2)μ weights, and analogously below (1−ε)μ, gives exponentially small relative tails in μ. Thus J/μ→1 in probability. This is an exact transition of the positive **energy-weighted support distribution** at s~√k, independent of signs of the deterministic coefficients.

The result refines the older full-band component variance analysis and gives a physical explanation for why pairing many short blocks controls near-top energy. It does not provide the still-missing deterministic middle-Walsh signed-sum bound at t=1; the latter cannot be inferred from this positive law alone.