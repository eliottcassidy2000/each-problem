# Transfer 2610 — Taut boundary smoothing has an exact two-sided defect law
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47311 (S164 kernel-homotopy). Status: local convolution theorem distinguishing strict and equality-only witnesses.

Let F=C−1 where C is the open danger multiplicity for finitely many integer speeds at a fixed threshold h. At a taut equality phase t0, f(t0)=h and no strict safe interval meets t0. Let c_L,c_R be the integer multiplicities on the immediately adjacent open cells. Both ≥1. At the point itself C(t0)=0 because all danger events use strict inequalities. Fix ε less than the distance to every other endpoint on either side. For any normalized nonnegative integrable kernel K supported in [−ε,ε], let w=∫_{0}^{ε}K(s) ds. Then the exact convolution at t0 is
(K*F)(t0)=w(c_L−1)+(1−w)(c_R−1)≥0.
The point F(t0)=−1 is a singleton of zero mass and contributes nothing. If both adjacent multiplicities equal one, the smoothed value is identically zero for every such kernel, not a strictly positive defect. If only one side has higher multiplicity, an asymmetric kernel supported on the other side can still give zero. Positive smoothing occurs exactly when the kernel charges a side having multiplicity≥2. This refines the archive's statement that smoothing "emits a boundary defect": it need not emit a positive scalar; the literal one-sided counts are the necessary register.

More generally at any endpoint with adjacent values f_L,f_R (write these for F, not the distance function), for displacement |x| small enough that [t0+x−ε,t0+x+ε] contains no other endpoints,
(K*F)(t0+x)=f_R+(f_L−f_R)∫_{s>x}K(s)ds.
This follows by partitioning the integration into s>x and s<x. For a box kernel, the local transition is exactly affine over width 2ε, recovering both adjacent values and the signed jump. If there is a strict bridge of length ℓ and the kernel support radius<ℓ/2, the midpoint convolution equals −1 exactly. The taut point and a genuine strict-open witness differ under every sufficiently local smoothing, despite their matching pointwise value at the raw endpoint. But a smoothing value 0 cannot distinguish a taut point from a regular region with C=1. This proves why the boundary point and adjacent owner labels must travel together.

For actual AP/GW the six equality phases have two opposite binding owners. Other speeds have strictly safe phases, so sufficiently close to the peak the multiplicity is exactly 1 on each side (one binding tent enters danger per side); their local convolution is zero. A global finite Fourier dual sees no negative open mass. The formula is local and does not classify every equality row.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/e980b4c4aa057e56fc3e7483708c210cd8d8b2cd — Baer tower refutation: a structural gate needs exact equality cases, not just nonnegativity.
- https://github.com/eliottcassidy2000/math/commit/b8f04ac7d32fc05a447e1be59068d2e344edc670 — Anti-automorphism Burnside: an invariant can agree while the underlying marked directions differ.
- https://github.com/eliottcassidy2000/math/commit/08a37d60b95c2f44404a96810de7671e2789e117 — Parity-split gap at half phase: one-sided walls should be priced separately.
