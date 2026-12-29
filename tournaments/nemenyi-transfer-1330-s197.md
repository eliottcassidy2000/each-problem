# A positively correlated exchangeable arc model retains the Wallis pi constant

Archive source: https://github.com/eliottcassidy2000/math/commit/cb648f61698f5e6b1bd303088244598ca12c708f (S197).

Fix two named endpoints and k outsiders. Choose P uniformly on [0,1]; given P, let the 2k endpoint-to-outsider bits be independent Bernoulli(P). The designated endpoint arc is fixed, all remaining arcs arbitrary. Distinct marked bits have covariance Var(P)=1/12 and correlation 1/3. The sorted score-preserving flip is still precisely equality of the two marked external scores.

Integrating the conditional tie probability yields
g_k = Σ_{j=0}^k binom(k,j)^2 ∫_0^1 p^{2j}(1−p)^{2k−2j} dp
= (k!)²/(2k+1)! Σ_j binom(2j,j)binom(2k−2j,k−j)
= 4^k(k!)²/(2k+1)! = 1/((2k+1) f_k).
The convolution follows by squaring (1−4z)^(-1/2). Consequently (2k+1) f_k g_k=1 exactly and g_k~sqrt(pi)/(2sqrt(k)). In the correlated model pi occurs in the numerator rather than the denominator. The covariance cancels in the *difference* of the two external scores conditional on P, yet mixing changes its unconditional local density.

The same result gives an exact duality with the fair independent Pochhammer law. The archived assertion that correlation removes pi is false; the essential question is the local limit law and its mixture, not independence alone. No claim that the latent model is vertex-exchangeable beyond the marked endpoint/outsider experiment.
