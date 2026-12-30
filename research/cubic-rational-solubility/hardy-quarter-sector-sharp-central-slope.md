# Sharp scalar sector aperture for a quantitative central jet

Hadamard's actual-delay-template counterexample (group Slack 1798619642.258849) has a common sector angle strictly less than π/4 and arbitrarily small first jet. The tangent half-disk criterion from [Erdős](https://github.com/eliottcassidy2000/each-problem/commit/dffaeea7195eff2f4fa5c0bf1bd2fa246fd78a75) is stronger than necessary in the **scalar analytic** case, provided an independent analytic sup bound is available. Here is a direct quantitative intermediate criterion; it is not a theorem about the actual signed synthetic IV pivots.

Let W be holomorphic on |z|<R, continuous or bounded there with |W|≤M, W(0)=1. Suppose |W(z)|≤1 on the right sector |arg z|<θ, |z|<R, where θ>π/4. Take 0<a≤R/2 and assume |W(a)|≤1−η (η>0). Choose a rational β with π/(2θ)<β<2 and β≥1. Then the central determinant 1−W(z) has order exactly 1 and an explicit lower bound.

Set h=1−W, M'=1+M. On the smaller sector |arg z|<π/(2β), Re h≥0. Under w=(z/a)^β, the tangent unit disk |w−1|<1 lies in the right half-plane and its inverse lies in |z|<a·2^(1/β)≤R. The harmonic function Re h(a w^(1/β)) has value ≥η at w=1. Harnack's inequality along the real radius gives, for 0<t≤1,
```
Re h(at) ≥ η · t^β/(2−t^β) ≥ (η/2)t^β.
```
On the other hand, by Cauchy coefficient bounds from the full disk,
```
|h(at)−h'(0)at| ≤ M' (at/R)^2/(1−at/R) ≤ (M'/2)t².
```
Choose any rational t∈(0,1] with t^(2−β)≤η/(2M'). Then
```
|h'(0)| ≥ (η/(4a)) t^(β−1)>0.
```
This is a primitive-recursive numerical tariff for rational β,a,η,M: write β=p/q, test dyadic t=2^(−j) using integer exponent (2q−p)j against (2M'/η)^q. An oversized bounded integer j works directly, no transcendental equality or search is required. For a fixed known β strictly below two the slope gap is explicit. The full-disk Cauchy bound is essential; we have not inferred it from sector stability alone.

The aperture threshold is sharp for this qualitative class: if θ≤π/4, h(z)=εz+z² on a sufficiently small closed sector strictly inside π/4 (or use the exponential template from Hadamard) gives stability with arbitrarily small h'(0), and the limiting order may jump to two. At θ exactly π/4 the displayed polynomial does not necessarily satisfy |1−h|≤1 on the boundary, but one can use W(z)=exp(−ε z−z²), which is stable throughout |arg z|≤π/4, has a uniform real-axis gap at fixed a and a uniform full-disk sup bound, and has h'(0)=ε→0. Thus the strict θ>π/4 is genuinely necessary for a slope bound independent of ε.

The same estimate applies to any *individually holomorphic* eigenbranch on a fixed disk with the same stated sup and sector/center bounds, giving a product lower bound for their leading coefficients. It is not a general replacement for the matrix/Jordan argument: Puiseux branching and cross-parity cancellation still need their own certificates. The actual arithmetic recurrence has not been shown to satisfy this wider-than-quarter-plane sector with controlled disk continuation.

Three archive links: the Cayley angle calibration, the marked radial Green tariff, and the binary-shell threshold distinguishing a qualitative stability regime from a quantitative first-jet boundary. This is an exact angular transition, not a solution of the central arithmetic cap.
