# Transfer 2586 — A quantitative Toeplitz dual certificate from one strict bridge
Source: https://github.com/eliottcassidy2000/math/commit/27ef57a131caad31e1a6820d93bab1d5ebff8035 (S155 endpoint bridge and Toeplitz dual). Status: theorem giving finite-degree detection for any positive-length strict interval, no uniform bound without controlling its length.

For n speeds define C(t) as their danger multiplicity at threshold h∈(0,1/2), F(t)=C(t)−1. Suppose a strict safe open interval of length ℓ>0 has center t0. Then the Hermitian Toeplitz matrix of Fourier coefficients of F through degree D is non-PSD for
D=(m−1)k, m=ceil(2/ℓ), any positive integer k with 8n(π²/16)^k<1.
This improves a single Fejér kernel's naive O(n/ℓ) localization to O(log(n+1)/ℓ).

Proof. Let P(t)=[m^−1 Σ_{j=0}^{m−1}exp(2πij(t−t0))]^k. Degree D. Write d(t) for bracket. Outside the interval, torus distance |t−t0|≥ℓ/2, so |d|≤1/(m sin(πℓ/2))≤1/2, since sin(πℓ/2)≥ℓ for 0≤ℓ≤1. Parseval gives ∫|d|²=1/m. Thus outside mass ∫|P|²≤4^(1−k)/m. On |t−t0|≤1/(4m), use sin(πm|t−t0|)≥2m|t−t0| and sin(π|t−t0|)≤π|t−t0| to obtain |d|≥2/π. Total mass≥(2/π)^(2k)/(2m). The relative outside mass is at most 8(π²/16)^k. Since F=−1 on the bridge and F≤n−1 everywhere, ∫F|P|²≤−∫|P|²+n∫outside|P|²<0. This is exactly a negative Toeplitz quadratic form with the coefficient vector of P.

For rational h=1/Q and integer speeds≤B, all boundary endpoints are (Qj±1)/(Qw). Distinct endpoints differ circularly by a nonzero integer over Quv, so every positive bridge has ℓ≥1/(QB²). The dual certificate therefore has degree O(Q B² log(n+1)), with explicit choice m=2QB². This is a bounded-height completeness result for strict witnesses (taut equality points have no negative form by definition). It does not prove any row has a bridge. In transfer 2585 the explicit periodic-primitive proof finds bridges through a different, cheaper primal read; here a localized square supplies the analytic dual.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/2864ce3e9aa8cc9895102ec4e63e63d6e7f06aa7 — Finite-depth certificate audit: an actual quantitative cutoff matters.
- https://github.com/eliottcassidy2000/math/commit/ea5a24e767c7761b4a194dfbb83bd7b2eebec94c — Golden hyperbola rapidity: a geometric contraction factor is distinct from an absolute cutoff.
- https://github.com/eliottcassidy2000/math/commit/c7913abd0a966defd7f69119c847e34a212d7329 — Orbifold quotient: the marked center of the bridge must be retained before localization.
