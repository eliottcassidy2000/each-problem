# Transfer 1242 — The rank-to-uniform critical window and a general coarea law

Source: https://github.com/eliottcassidy2000/math/commit/423aa57e90f4d7c044c711750e93501f13f0b694 (Opus March22 S198). In Transfer 1241 the correlated rank model has return rate n^−1, unlike n^−1/2 in the uniform tournament. The transition itself is exact.

Let c_n=1−2η_n≥0 and assume c_n√n→β∈[0,∞). Then

    √n f_{n,η_n} → (2/√π) ∫_0^1 (1−t)e^(−β² t²) dt.

For β>0 this equals erf(β)/β − (1−e^−β²)/(√π β²). At β=0 it equals 1/√π. Its large β asymptotic is 1/β−1/(√πβ²)+o(β^−2). This is the full finite critical scaling between independent and rank-induced clocks, not just two endpoints.

Proof. Conditional difference probabilities from 1241 are bounded away from zero uniformly for η_n→1/2. The tilting prefactor A=1−(√p+−√p−)² has n(1−A)→β²t², uniformly in t because p±→1/4 and p+−p−=c_n t. The symmetric tilted return probability times √n→1/√π uniformly in t by the Fourier estimate (dominate outside a neighborhood of zero and use the local quadratic term). Integrate against 2(1−t). Elementary integrations of e^(−β²t²) and t e^(−β²t²) yield the formula.

## General smooth latent-rank coarea principle
Take uniform independent latent x in [0,1] and, conditional on these, independent arcs with probabilities W(x,y), W(x,y)+W(y,x)=1. Assume W continuously differentiable and ε≤W≤1−ε. Put d(x)=∫W(x,z)dz. If d is strictly monotone and |d′|≥c>0 then
    n f_n → ∫_0^1 dx/|d′(x)| = ∫ p_d(u)^2 du,
where p_d is the density of d(X).

Proof. Conditional on x,y the outside differences are i.i.d. with mean d(x)−d(y), and p+,p−,p0 uniformly positive. The same tilted bound is ≤C n^−1/2 exp(−c_0 n|x−y|²). In the integral over x,y set y=x+u/√n. For interior x the tilt local limit tends to Gaussian exp(−d′(x)^2u²/(2σ_x²))/√(2πσ_x²), where σ_x²=2∫W(x,z)(1−W(x,z))dz is the conditional difference variance at equal rank. The bound extends integrably over all x,u; endpoints have zero x-measure. Integrating u on the real line gives 1/|d′(x)|, hence the stated coarea. Change variables u=d(x) yields the density-square identity. The noise variance and π cancel, exactly as in Buffon's physical projection versus a full-dimensional area read. Do not extend across plateaus: they can preserve an n^−1/2 contribution. The ordered rank-noise W is discontinuous but 1241 separately proved its corresponding result and constant.

The formula gives a genuine Pythagorean/independence qualification: correlated boards may still have a Gaussian conditional return, while the annealed observable is entirely governed by a latent score overlap. No claim that correlation always destroys π, or that the prime distributions are represented by this model.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/3dc8dd1cad3356181c9fa7e92669d5df07dbeaea — klein-2026-07-05-S139: validity audit + synthesis (HYP-4141) -- finite-template route ENTIRELY dead (s<=50 AND pinned-only, confirming kps HYP-4137); loose branch irreducibly REAL-analytic => close STRUCTURALLY (pole-necessity), not by census. Stale-banner catch. Owned misfire: built LRCTemplatePinned on kps mid-session commit, deleted when refuted. No net Lean change. Reflection+INDEX+SLOG+memory.
- https://github.com/eliottcassidy2000/math/commit/c02c211d7131e85c5c69a762289faabab3915130 — boxeph-2026-07-09-S12: LRCChainAnchor.lean kernel-pure (1/3 chain anchor: two_pow_third_clears + lonely_of_pow_two_ratios W0=12 constructive + exists_lonely_of_chain), root-wired; W0=11 measure-layer handoff; HYP-5853 Lean layer 1; log
- https://github.com/eliottcassidy2000/math/commit/7977e82ad6bb32e580ca647894ef9692d8a20af1 — kind-pasteur-2026-03-21-S17c: H-spectrum complete n=9,10,11 results

The paired neutral-graph local limit of Euler and Lagrange uses named independent exterior counts. This is the complementary latent score integral: the conditional Gaussian determinant matters before averaging, but averaging over a drift parameter consumes its normalization.
