# Sharp local concentration at a fixed central-date budget

This extends the [fixed weighted date-budget result](https://github.com/eliottcassidy2000/each-problem/commit/649a53b14a05d0b123ad7e46e5983dfbc165c0f8), using the [pinned Plasma conditional-start theorem and geometric-scale representation](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/conditional_starts.tex#L46-L231). These are limits of selected central-date distributions, not estimates on a predetermined orbit.

Let H be Haar probability on the phase circle, ν the correction-phase law with compact Haar-null support K, and Ω the positive continuous date weight. Fix 0<τ<1. Admissible phase laws are (g/τ)H, where 0≤g≤1 and ∫g dH=τ, and every such g has a deterministic date-selection realization in the weak limit. Put
```
Z(g) = ∫g Ω dH,
D_g(q) = ∫g(q+r) dν(r),
Z_min(τ) = min { Z(g): 0≤g≤1, ∫g dH=τ }.
```
The minimum is the integral of the bottom τ quantile of Ω; a level-set tie may be split. It is strictly positive.

## Exact physical density

The limiting law of x/X has Lebesgue density
```
ρ_g(u) = D_g([log₂ u]_P)/Z(g),     0<u<1.
```
In fact the phase difference q=z−r has Haar density D_g(q)/τ. On the top band the change of variables u=2^q/Q gives f(q)dH=du/(1−Q⁻¹) in the pinned source, and the top band carries exactly 1−Q⁻¹ of the mass. On band j, geometric probability and interval length both pick up Q⁻ʲ, so their ratio is unchanged. The normalizer for the phase law (g/τ)H is Z(g)/τ, and τ cancels. This gives an everywhere-in-scale uniform bound 0≤ρ_g≤1/Z_min(τ) almost everywhere.

## Both bounds are sharp at any finite bank of locations

For any fixed u₁,…,u_m in (0,1], all sufficiently short intervals around those locations can simultaneously have limiting probability zero. Their normalized probabilities (probability divided by length) can also simultaneously tend to 1/Z_min(τ), using a different selector for the latter claim. The limit here takes the central-date asymptotic first for each prescribed family of intervals.

Indeed, the union U of the translates of K by the log-phase arcs of these intervals has Haar mass μ tending to zero as the maximal interval length tends to zero. This is compactness and continuity from above at a finite union of translates of K. Force g=1 on U. Starting from a bottom-quantile minimizer, pay for the added mass μ′≤μ by reducing g outside U: there is outside mass τ−∫_U g at least μ′ when μ≤τ. Then Z(g)≤Z_min(τ)+||Ω||∞ μ, and D_g=1 throughout all marked arcs. For the opposite direction start with g=0 on U and fill the entire budget outside U when μ≤1−τ. Then D_g=0 throughout those arcs. These selectors are realizable by weighted deterministic thinning. At τ=1 the only selector is g=1 almost everywhere and the law is uniform; the zero statement does not extend to that endpoint.

The peak constructions may change with the shrinking intervals: this proves the sharp *uniform* concentration constant, not that one selector attains it everywhere. It also yields a finite-bank strengthening of the peer's single-cutoff rule, with an explicit cost governed by the Haar measure of a neighborhood of the correction support. A next step is to import an effective tube bound for K and a quantitative date-window discrepancy bound if one wants the intervals to shrink with X, rather than taking the limits in this order.
