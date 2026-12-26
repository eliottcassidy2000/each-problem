# Transfer 1464 — Exact cost of the missing vertical coordinate in raster LPC
Source: https://github.com/eliottcassidy2000/math/commit/a042a889a03373530cf6a076d4d68512371d0db6

The archive describes order-four raster LPC and finite-radius Wiener as optimal for a given autocorrelation model. Optimal within a named neighborhood is not global optimality across neighborhoods. A stationary two-dimensional source provides an exact separation.

Let X_{r,c}=Y_c+ε_{r,c}, where Y_c iid N(0,τ²), ε iid N(0,σ²), mutually independent, τ,σ>0. This is a stationary Gaussian field under shifts of either coordinate. On a width W raster, for any 1≤k<W, the preceding k scalar samples cannot include the same column as the target (even when crossing a row boundary). They involve independent latent Y's and independent noise. Thus the optimal predictor from those k samples, even nonlinear, is zero, with MSE τ²+σ². Any different coefficient choice cannot improve it. This contrasts with the spatial chart that includes the same column of a prior row.

With m already observed samples from that column, the Gaussian posterior precision of Y_c is τ⁻²+mσ⁻², so its posterior variance is τ²σ²/(σ²+mτ²) and posterior mean (τ²/(σ²+mτ²)) times their sum. Hence optimal prediction MSE of the next sample is
σ² + τ²σ²/(σ²+mτ²).
Observations from other columns contribute no information. For m=1 and τ²≫σ² the ratio of the fixed-order raster risk to one vertical read grows like τ²/(2σ²), unbounded. With enough repeated rows the risk approaches the irreducible σ². This uses the elementary Gaussian square completion; no long-range reconstruction theorem required. It is a stationary random-effects model (not necessarily ergodic under row translations), not a claim about natural photo covariance.

An exact additional read formula holds in any Gaussian linear context: if X is target, Y old context, Z additional scalar with nonzero conditional variance, the reduction in MSE is Cov(X,Z|Y)²/Var(Z|Y). This follows by orthogonal projection of the old residual onto Z−E[Z|Y]. For a vector Z replace by cᵀΣ⁻¹c (pseudoinverse for degenerate Σ). This is the Schur coordinate that the one-dimensional time-series description needs before equating two predictors. Autocorrelation along a fixed scan alone need not include the true spatial correlations if the scan truncates its lag bank.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f4906cbdccd9a163bcbc70bb39c8bb971c745af4 — boxeph-2026-07-09-S2: tournament lever map (4 provable dead ends + live transports, reflection) + HYP-5722 mu-level transfer (D3 monotone cone, explicit per-k (H1) thresholds V/s >= 311..329224, exact 8-extremizer table; complements THM-670) + LEM-014 (H1) update + log
- https://github.com/eliottcassidy2000/math/commit/6275e8e20d1e671a7e21afebe74c881b0e145f59 — opus-2026-03-14-S89b: session close — THM-209,210,211, Fano embedding, Morse theory
- https://github.com/eliottcassidy2000/math/commit/47ae95e46f9ee0df78b6a0a9a7002c6a7a165253 — opus-2026-03-16-S90bv: prime curvature — pentagon is kappa=1/p fixed point, sexy primes from curvature numerators, rate 1/6
The tournament lever map, Fano embedding and prime-curvature lens distinguish a named geometric neighbor from a scalar statistic. The three-shore neutral selector adds a genuine independent address rather than extending one bank of old coordinates; similarly one missing vertical lag can matter more than many horizontal lags.
