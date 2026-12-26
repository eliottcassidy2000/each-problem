# Transfer 1432 — causal continuous predictor with a proved regret budget
Source: https://github.com/eliottcassidy2000/math/commit/b9f804adce181c092a67fe59cefcb3b30dad5fce

The archived S337 continuous predictor suggests choosing weights from already decoded data. Ordinary least squares can be singular, and Paeth's discrete nearest-neighbor choice is not one fixed linear weight vector. (Contexts (a,b,c)=(1,0,0),(0,1,0),(1,1,0) give Paeth outputs1,1,1, excluding simultaneous coefficients1,1.) A fixed, reproducible causal rule admits a deterministic guarantee for squared error, without paying each fitted weight.

Let vectors x_t∈R^d be causal contexts, 0≤y_t≤Y target samples, λ>0. Define A_t=λI+Σ_{i≤t}x_ix_i^T, b_{t−1}=Σ_{i<t}x_i y_i. Predict p_t=x_t^T A_t^{-1} b_{t−1}, clipped to [0,Y]. Note x_t is known before y_t, so using A_t rather than A_{t−1} is causal. All inverses positive definite. For rational contexts and λ, fixed integer rounding if used gives exact decoder reproducibility; no weight sidecar needed. This is the ridge-regularized leverage-shrink predictor.

## Deterministic bound
Let F_t=min_w[λ||w||²+Σ_{i≤t}(y_i−w^Tx_i)²]. Write h=x_t^T A_{t−1}^{−1}x_t≥0 and a=x_t^T A_{t−1}^{−1} b_{t−1}. Sherman–Morrison gives p_t=a/(1+h). Completing squares (or substituting inverse update in F_t=Σ y_i²−b_t^T A_t^{-1}b_t) gives
F_t−F_{t−1}=(y_t−a)²/(1+h).
Unclipped error minus this increment is
(y_t−a/(1+h))²−(y_t−a)²/(1+h)
= y_t² h/(1+h) − a² h/(1+h)² ≤Y² log(1+h).
Clipping cannot increase squared error for y_t∈[0,Y]. Matrix determinant lemma gives det A_t/det A_{t−1}=1+h, so summing yields
Σ_{t=1}^T (y_t−clip(p_t))² ≤ min_w[Σ(y_t−w^Tx_t)²+λ||w||²]+Y² log det(A_T/(λI)).
The last log is natural. If ||x_t||≤R, AM-GM on eigenvalues bounds log determinant by d log(1+TR²/(λd)). Thus the predictor is within logarithmic squared-error regret of every fixed linear choice (plus its ridge cost), even with arbitrary deterministic data order. This is standard online ridge analysis applied to the archive, not a new claim of universal compression. Rounding to bytes can add distortion to prediction; deterministic rounding still permits exact residual decoding. For unit-grid unbiased randomized rounding with common randomness the extra expected squared error is at most 1/4 per sample, but no random seed is needed for the continuous bound. Squared error does not directly upper bound compressed bytes.

## Numerical replay
T=100, λ=1,Y=1, contexts (1,(t mod7)/6,(t mod11)/10). Targets alternating t mod2, affine .2+.3x_2+.4x_3, switch x_2 for t<50 otherwise x_3, constant .7. Update inverse by Sherman–Morrison; compare total clipped squared error to F_T and log determinant ratio. Table name, error, F, logdet, excess:
```
[["alternating",27.933191833536384,25.238947495421204,9.570737136894357,2.6942443381151797],["affine",1.1122673393323073,0.2786825796717096,9.570737136894357,0.8335847596605976],["switch",6.87175383250231,5.686262722333161,9.570737136894357,1.1854911101691483],["constant",1.67663074846595,0.4662312058564382,9.570737136894357,1.2103995426095118]]
```
All satisfy the bound independently of any empirical image comparison.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/7c5ce975542a0a5210b2c2b5f86671d72d39cb50 — mac-mini-2026-07-06-S9: close-out -- CircleClearFloor splits 3 ways (2 settled, residual = phase-coupling of tight-locus freqs; Selberg-majorant route or S6b skip); HYP-4332
- https://github.com/eliottcassidy2000/math/commit/ffdba01e2f7d5ef246ad00c9e171d6a09650c0a3 — klein-2026-06-30-S39: HYP-3736 -- the over-constraint that sets k_min: radius-1 band-prime killer-or-transversal + PROVED dense-core lemma ({1..m} +-transversal mod every prime p<=2m+1); covering-min's large speeds ARE band-prime killers (why small searches miss it); construction = rung n via free core transversals, spreads trade core for killers; budget tradeoff sets k_min; converges with mac-mini-S53
- https://github.com/eliottcassidy2000/math/commit/c90c87fd8c810cbf9943c3d78bb6a4c35a86b287 — death-star-2026-07-19-S59g final: THM-1287 -- D=12 rung CONFIRMED at N=9699691 (12/116396303 exact, femto-window, 482 s, out-of-sample #8) + necessity sweep passed; tower spans primorials 6..9699690; HYP-7925 full; CONSTANTS-INDEX; backlog xix-xx
The circle clear-floor split warns about combining different residual branches; band-prime transversal constraints exemplify causal feature selection; primorial necessity sweep separates a new estimate from its tested window. Peer Hadamard's renewal-overlap forcing retains actual defects before averaging: the leverage term telescopes here only because the causal matrix is updated exactly. No global RH, LRC or Collatz claim.
