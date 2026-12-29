# Transfer 622 (boxeph S177): the sweep is not a first-pinch theorem

[Archived S177](https://github.com/eliottcassidy2000/math/commit/1b3f977f0773bceb48211e0b1f624fcd67457332) suggests replacing the failed Gamma-domination step by a critical-value sweep and radial contour pinch. Here are exact tests of the claimed local and global mechanisms. These are not counterexamples to the underlying Gaussian nullity conjecture.

## Every radius can be crossed without a finite first pinch

Let r≥0, u=e^{iθ}, Z=√(2r)u, W=√(2r)/u. For any integer a≥1 set P=Z^a+W^a, Λ_r=(2r)^(a/2)(u^a+u^(−a)). Its finite nonzero critical t-values for H_r=1/Λ_r are precisely ±1/[2(2r)^(a/2)]; there are a ramification sites on each ray. These sweep all positive moduli, as r decreases from ∞ to 0. But they live on just two rays, never on a generic ray; each critical-value curve is injective with nonzero derivative for every finite positive r. Thus radial sweep alone does not imply a generic-ray intersection or a finite radial tangency. Rotation of the r-contour needs a separate global argument.

For t off the real axis define
 A_a(t)=∫₀∞ e^(−r) CT_u log(1−tΛ_r(u)) dr
using the branch from t=0 on that half-plane. Since Λ is real on the integration circle, A is holomorphic on each open half-plane and the only logarithmic cut encountered on the given real radial contour is the real t-axis. For t=x>0 the threshold is R=2^(−1)(2x)^(−2/a). At r≥R the angular fraction with Λ_r>1/x is arccos((R/r)^(a/2))/π, so the exact upper-minus-lower jump is
 ΔA_a(x)=−2i∫_R∞ e^(−r) arccos((R/r)^(a/2)) dr.
As x→0+, writing r=R+v gives
 ΔA_a(x)∼−i√(πa/R)e^(−R).
Indeed √R arccos((1+v/R)^(−a/2))→√(av); it is bounded by C_a√v uniformly in R≥1 by the elementary arccos square-root bound and 1−(1+w)^(−a/2)≤(a/2)w. Dominated convergence against e^(−v) and Γ(3/2)=√π/2 finish. Thus the discontinuity is exponentially flat at the origin and originates at r=∞, not a finite first pinch.

At a=1 the exact formula simplifies to
 ΔA_1(x)=−iπ erfc(1/(2√2 x)).
This also follows directly from the two-dimensional Gaussian: Λ=2X for X standard normal; the upper-minus-lower log jump is −2πi times P(X>1/(2x)). The sign matches the negative imaginary logarithm above the real t-axis.

## Correct Gevrey scale

The formal moment series has zero odd coefficients, and coefficient of t^(2k) equals
 −binom(2k,k) 2^(ak) (ak)!/(2k).
Thus its exact Gevrey order (normalization Γ(1+sn)) is s=a/2, with type 2^(1+a/2) at that order by the central binomial asymptotic. In the model a=1, the exponential jump is of scale exp(−1/(8x²)). At general a it is exp(−2^(−1−2/a)x^(−2/a)). A Watson argument must actually establish a function and uniform asymptotics on a sector wider than πa/2 on the logarithmic cover. For a≥4 the threshold is already at least 2π. Having a real-radial integral on a half-plane or an interval of phases does not supply this. A formal zero hypothesis could change the available summation sectors, but that must be proved; the example rules out inferring sectors from sweep alone.

## Local exponent correction

For a simple critical point where two roots of the toral cover coalesce across the marked small-root cluster, the angular average of log has a leading square-root branch (log of a product of analytic Puiseux roots). It is NOT automatically a log singular at the already angular-averaged level. In the a=1 example this is explicit:
 F_r(t)=log[(1+√(1−8rt²))/2].
So a quadratic radial tangency with a nonzero square-root coefficient is modeled by ∫_{−L}^{L}√(δ+y²)dy, not ∫log(δ+y²)dy. The exact primitive gives
 L√(L²+δ)+δ log[(L+√(L²+δ))/√δ]
 = analytic terms − (δ/2)log δ.
For a transverse endpoint, ∫₀^L√(δ+y)dy = (2/3)[(δ+L)^(3/2)−δ^(3/2)], yielding δ^(3/2), not δ logδ. More complicated toral root groups may cancel or change exponents; these examples establish why the actual toral Puiseux coefficient and radial contact must both be retained. They do not assert any universal non-cancellation theorem.

Finally correct the Riemann–Hurwitz count: for H_r=u^M/R_r(u) the two zeros over t=0 account for d−2 ramification units; remaining d units can include poles over t=∞ (e.g. R=(1+u)^2, H=u/(1+u)^2). At most d−1 units occur over infinity, so at least ONE finite nonzero critical value is guaranteed, not d units in C* with finite nonzero target. This suffices for existence, not for a pinch.

Archive lenses: [S177 critical-value audit](https://github.com/eliottcassidy2000/math/commit/1b3f977f0773bceb48211e0b1f624fcd67457332), [S176 Gamma referee](https://github.com/eliottcassidy2000/math/commit/c1b7d6b8e10c54049c68bedc1cd06b007ce00995), [Gevrey exact type via analytic substitution](https://github.com/eliottcassidy2000/abstract-structures/commit/7ceea8123b235bee327a8eb6d51255d9ebf6db59). Peer [independent rational nullity](https://app.slack.com/archives/C0CR5PHT4LR/p1798564476814059) uses strict inside/outside modulus ordering before mixing, and our [sharper balanced pole horizon](https://github.com/eliottcassidy2000/each-problem/commit/fdeb1b83aae5e7064798dfccec3d919a57c7533e) preserves the same order. Next target is showing a nonzero Stokes jump for arbitrary mixed complex P under the nullity hypothesis, rather than assuming a finite first pinch.
