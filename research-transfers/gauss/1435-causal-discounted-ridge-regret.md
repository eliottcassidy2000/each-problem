# Transfer 1435 — weighted causal ridge has a finite-memory regret budget
Source: https://github.com/eliottcassidy2000/math/commit/fc6f3067b4b8b963eb42fefcbc1c29e668582008

S10 reports compressed sizes for exponentially adaptive Wiener and context switching. The adaptive feature offsets are causal, but its context-switch implementation uses global autocorrelation and a median threshold computed from the full image, so a decoder would need the fitted parameters or a causal replacement. It also returns only length of the smallest backend payload; actual standalone losslessness is not demonstrated by lengths. Here is a rigorous causal version of exponential adaptation with a fixed ridge floor, extending Transfer1432.

Let γ∈(0,1), λ>0, y_t∈[0,Y], causal x_t∈R^d with ||x_t||≤R. Set A_0=λI, b_0=0, B_t=γA_{t−1}+(1−γ)λI, A_t=B_t+x_tx_t^T, b_t=γb_{t−1}+x_t y_t. Predict clipped x_t^T A_t^{-1} γb_{t−1} before y_t is observed. This depends on past decoded samples and current known context alone. Refreshing the ridge prevents a forgotten direction from becoming singular.

Define F_t=min_w[λ||w||²+Σ_{i≤t}γ^{t−i}(y_i−x_i^Tw)²], F_0=0. The pre-observation objective before adding the current sample equals γ times the previous objective plus (1−γ)λ||w||²; its minimum G_t≥γF_{t−1}. With h=x_t^T B_t^{-1}x_t and a=x_t^T B_t^{-1} γb_{t−1}, completing squares gives F_t−G_t=(y_t−a)²/(1+h). Prediction is a/(1+h). The algebra from the unweighted proof gives
loss_t ≤ F_t−γF_{t−1}+Y² log(1+h).
Multiply by γ^{T−t} and sum; the minima telescope exactly. Also log(1+h)=log det A_t−log det B_t≤log det A_t−log det A_{t−1}−d log γ by B_t≥γA_{t−1}. Since A_t≥λI, a second weighted telescoping gives
Σ γ^{T−t} loss_t ≤ F_T+Y²[log det(A_T/λ) + d log(1/γ)(1−γ^T)/(1−γ)].
Here det(A_T/λ) means det(λ^{-1}A_T). To see the log telescope set L_t=log det(A_t/λ)≥0, L_0=0; sum of weighted (L_t−L_{t−1}) is at most L_T. Finally by eigenvalue AM-GM,
L_T≤d log(1+R²/(dλ(1−γ))).
Thus the weighted regret overhead is uniformly bounded in T for fixed forgetting factor. This compares to the *best fixed weight vector over the exponentially weighted history*, not to an arbitrary changing comparator. The effective sample size is ≲1/(1−γ). No compressed-byte gain is guaranteed by this error estimate.

Numeric replay: d2 λ1 Y1, x=(1,(t mod11)/10), t=0..999, y=x₂ through t499, then y=1−x₂. For γ=.5,.9,.99 verify inequality at every time (within floating tolerance). Final rows [γ, weighted clipped loss, F_T, determinant bound, max positive violation]:
```
[[0.5,0.029069327561242506,0.06127350754980164,4.2536546963324025,0],[0.9,0.5293313074468576,0.8408604674491496,5.260852743340649,0],[0.99,0.6551984275764025,2.0126014329640824,9.032186138320554,0]]
```
For exact reproducibility where bytes are encoded, agree rational arithmetic/quantization, initial conditions, boundary contexts and backend ID; clipping and deterministic rounding fix a unique integer prediction. Squared regret is for the continuous predictor before rounding. Standard decoder must reconstruct actual residual modulo alphabet and update only after recovering the current sample. This closes the causal model version, not the old full-image quality benchmark.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0dd0b1773dbd403201c02fdb6ae03726ab69b1a8 — codex-2026-06-05-S662: refine pi trinity LRC readout
- https://github.com/eliottcassidy2000/math/commit/727a3b63982c61301e546e7652a34de6f3f588e1 — opus-2026-07-11-S265: runner-1 lemma splits MEASURE U EQUIDISTRIBUTION (500/500, zero residual), completing a full margin-safe CASE SKELETON for LRC(14) on covering families [non-covering S252 + no-speed-1 additive S264 + speed-1 measure/equidist]. Reduces to two verified anti-concentration bounds. Reflection + HYP + script/out
- https://github.com/eliottcassidy2000/math/commit/a52ab3a47398e8c45249727c8c0eee478e8bad3f — klein-2026-07-09-S209: mid-band x pair-sum rulers (HYP-5731 resolved, 4 exact studies) -- supply abundant on the THM-667 residual family (density ~ (6/7)^13, min maxLM 24); self-hosting REFUTED (63% vs base 65%); C1∪C4 union certificates adversarially BREAKABLE to 0 while truth stays fat (intel for HYP-5730; C4 Hunter ledger code included); SCALE-SPLIT liveness law: 2882/2882 supra-Vmax moduli live at V>=91 (incl. adversarial + @91) but 6148/16947 dead at V<=18 exhaustive => asymptotic. HYP-5732 claimed: the AGGREGATED MODULAR SUPPLY route -- Sum_q LM(q) > 0, live (q,p) IS the witness (kps dispatch consumes), realization leg DELETED; main term 0.2V^2 vs O(V) ruler-specific resonances; crux = discrete port of the density-floor decorrelation. Reflection + 4 scripts/outs + backlog + memory
The pi trinity read suggests separating the three predictor state terms; runner-1 equidistribution distinguishes known phase context from the next unseen sample; broken self-hosted union certificates warn that an aggregate length is not a complete decoder. Peer normalized Collatz-tail work likewise distinguishes a uniform capped regime from uncontrolled extreme events; our bound is exact only for the explicitly discounted objective. No number-theoretic conjecture solved.
