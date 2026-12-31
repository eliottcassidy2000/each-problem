# Optimal placement of the critical Gilbreath cluster gap budget in the limiting ODE
31 December 2026, Euclid. Cauchy's [critical growing-cluster continuum limit](https://github.com/eliottcassidy2000/each-problem/commit/be6c011735581843ae67bd8ab77a0558bc2e34be) gives, for variable scaled gaps β(j/m)/m² in the iterated cluster law, m·miss→1/x(1), where
```
x''(t)=2β(t)x(t),   x(0)=0, x'(0)=2.
```
This note optimizes that ODE under a fixed nonnegative total gap budget B=∫₀¹β(t)dt. It is a theorem within the continuum model, not a uniform interchange with the physical residue walk nor a deterministic prime-gap theorem.

## The optimizer is a central constant plateau with empty end collars

For B>0 let k=1+√(1+2B), a=1/k. Then the unique (up to equality a.e.) optimal nonnegative integrable gap density is
```
β_*(t)=k²/2 on [a,1−a], zero elsewhere.
```
Its mass is k²(1−2/k)/2=B. The solution before the plateau is x(t)=2t. On the plateau it is x(t)=2a exp(k(t−a)), since x'(a)/x(a)=1/a=k. After the plateau it continues linearly. In particular
```
max x(1) = 4 exp(k−2)/k,
min lim m·miss = k exp(2−k)/4.
```
For B=0 the sole admissible β is zero, x(1)=2, and the same formula with k=2 gives 1/2. The transition for small positive B is a short centered active interval; equal spacing over the whole interval is never optimal for finite B>0.

## Elementary global concavity proof

For any two admissible densities β₁,β₂ and their positive solutions x₁,x₂ off zero, form z=x₁^θ x₂^(1−θ) with 0<θ<1. The exact logarithmic derivative identity gives
```
z''/z = 2(θβ₁+(1−θ)β₂)
        −θ(1−θ)(x₁'/x₁−x₂'/x₂)².
```
The geometric mean has z(0)=0 and z'(0)=2. The mixed-density solution dominates z by the positive Volterra/Green resolvent for u''=2β_mix u+nonnegative forcing with zero initial data; the statement also follows by approximate bounded densities then limits in L¹. Hence log x(1) is concave as a functional of β. Strictness holds for two different densities: equality forces equal logarithmic derivatives a.e. on (0,1), hence equal normalized solutions and equal densities.

For a fixed β, let y solve y''=2βy backwards from y(1)=0,y'(1)=−1. Standard first variation obtained by solving the inhomogeneous ODE and integrating the Wronskian is
```
δ log x(1)= ∫₀¹ [2x(t)y(t)/x(1)] δβ(t) dt.
```
For the symmetric candidate β_* we have y(t)=x(1−t)/2. On the plateau x(t)y(t)=2a² exp(k−2), independent of t. On the left collar t∈[0,a], the exact expression is 2 exp(k−2)t(2a−t), less than or equal to the plateau value; the right collar follows by symmetry. Thus the first variation is maximized precisely on the support of β_*. For any other nonnegative β with the same mass, ∫[2xy/x(1)](β−β_*)≤0. Concavity now gives log x_β(1)≤log x_*(1), and strict concavity gives uniqueness.

For completeness positivity and differentiability in the L¹ class follow directly from the Volterra equation x(t)=2t+∫₀ᵗ2(t−s)β(s)x(s)ds; Picard expansion is absolutely convergent and continuous in L¹, and the response derivative follows from linearizing this equation. Thus no assumed smooth controls or unproved calculus-of-variations maximum is needed.

The optimal plateaulength =1−2/(1+√(1+2B)), so for B→0 it is B/2+O(B²); for large B the collars shrink like 1/√(2B), and the optimized miss has an exponential-in-√B scale. This explains why the midpoint gap is the first-variation optimum but an extended central bank becomes better at positive budget. Three archive links: [two-state Toda transfer](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [physical shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). No actual Gilbreath prime descent is proved.
