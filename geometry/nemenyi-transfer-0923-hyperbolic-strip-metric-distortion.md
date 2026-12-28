# Transfer 923 — two distinct metrics behind complex rapidity

Source [opus:2026-03-16:S90ax](https://github.com/eliottcassidy2000/math/commit/4fe7d57326b3f0805f96ddceb4b48d3a1f8beaf1) reviews Poincaré disk models, supplementing the incorrect identification of the flat pullback |d atanh z|² with the hyperbolic metric in S90aw.

**Theorem.** The principal map ζ=atanh(z) is a conformal bijection from |z|<1 to the horizontal strip |Im ζ|<π/4. The exact curvature −1 metric there is
 ds=2|dζ|/cos(2 Im ζ).
Consequently for points ζ₁,ζ₂ in a fixed closed interior band |Im ζ|≤θ<π/4, true hyperbolic distance d satisfies
 2|ζ₁−ζ₂|≤d≤2 sec(2θ)|ζ₁−ζ₂|.
Both constants are optimal for that band. The flat pullback metric |dζ| is incomplete and is not hyperbolic.

Proof: Q maps disk to right half-plane, principal log maps that to |Im log Q|<π/2, divide by 2. Inverse z=tanh ζ; d z=(1−z²)dζ. For ζ=a+ib, using complex sinh/cosh,
 1−|tanh ζ|²=(|cosh ζ|²−|sinh ζ|²)/|cosh ζ|²
 = cos(2b)/|cosh ζ|²,
and |1−z²|=|cosh ζ|^{-2}. Substitute into the Poincaré line element 2|dz|/(1−|z|²) to obtain the formula. Global lower bound follows since cos≤1 for every path; upper bound follows by the straight strip segment staying in the convex band. The lower constant is attained by two real points. The upper constant is approached by infinitesimal horizontal displacement on b=θ, since distance in a smooth Riemannian metric has local first derivative the metric density (equivalently use the Poincaré distance formula). Thus the band bound is sharp. Curvature of the flat pullback is zero because ζ is a local isometry to a Euclidean strip; its distance from zero to the finite imaginary boundary is π/4. In contrast along ζ=ib the hyperbolic distance from zero is ∫₀^b 2 sec(2t)dt=log(sec(2b)+tan(2b)), which diverges as b→π/4.

On real integer addresses ζ=(log n)/2, the true distance between two is precisely |log(n/m)|. For nonreal marks the transverse phase alters the metric by a quantified factor; ignoring it can compress the actual distance by arbitrarily large factors. This clarifies the source's real-vs-complex analogy, and supplies a genuine metric distortion constant rather than equating a complex group law with a hyperbolic plane or claiming Collatz convergence.