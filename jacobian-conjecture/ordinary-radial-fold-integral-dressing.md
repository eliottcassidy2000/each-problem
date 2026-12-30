# Integral contour weights at ordinary radial folds

This answers the local dressing question in the [same-curvature stacked fold example](https://github.com/eliottcassidy2000/each-problem/commit/669a814d43eaeb4a9b30ddecfdfe7ed1735ec431). Let D(r,t) be a polynomial over the algebraic numbers, with an isolated transversal double root at (r₀,t₀): D=Dᵣ=0, DᵣᵣDₜ≠0. Consider the actual relative period of e^(−r) dr/y on y²=D(r,t), assuming its contour is carried by ordinary analytic continuation with no additional boundary collision. This is an assertion about that exponential radial period, not about an unspecified external Borel transform.

Factor analytically near the double root:
 
    D(r,t) = U(r,t) ((r−m(t))²−q(t)),
    m(t₀)=r₀, q(t₀)=0, U(r₀,t₀)=Dᵣᵣ(r₀,t₀)/2.

Here m and q are the symmetric center and squared half-separation of the two roots; they are algebraic germs, with coefficients algebraic in Taylor expansion at the algebraic t₀. q has a simple zero by the derivative condition. U and a chosen inverse square root of U also have algebraic coefficients at the fold. Integrate along the slit on one sheet and return on the other. With r=m(t)+sqrt(q(t))x this gives, up to orientation and sheet choice,

    V(t) = (2/i) ∫[-1,1] e^(−m(t)−sqrt(q(t))x)
              /sqrt(U(m(t)+sqrt(q(t))x,t)) · dx/sqrt(1−x²).

Odd powers of x vanish. The even moments are π binom(2j,j)/4^j, by substitution x=cos θ and the binomial integral. Consequently V(t)/(2πi e^(−r₀)) is analytic and **every Taylor coefficient is algebraic**, the constant being ±1/sqrt(Dᵣᵣ(r₀,t₀)/2). Uniform local series convergence justifies integrating termwise. This proves that the bare local factor is exactly the leading dressing for this contour period, not merely a WKB guess.

For several simultaneous ordinary folds in disjoint disks, a loop around t₀ twists each pair of roots once. Lift the cuts to the double cover: each twist inserts one copy of its slit cycle for each signed crossing of the continued contour. The signed crossing number is an integer nᵢ. The disks are disjoint, so these additions commute, and the local monodromy difference is Σ nᵢVᵢ(t). For distinct algebraic positions rᵢ, Hermite–Lindemann in its linear-independence form implies that Σ nᵢVᵢ(t₀) cannot be zero unless every nᵢ is zero. Thus the possible obstruction is **inactivity of the transported contour at every fold**, not cancellation of nonzero algebraically dressed contributions. This argument works for complex fold positions and either curvature sign.

For the stacked cubic in the linked note, H=r and Dₜ=−2(1−t b)/t on a fold, so transversality is automatic at the two nonzero folds. Their m(t₀) are 1 and 4, and their algebraic leading dressing factors are distinct. No assertion is made about which crossing numbers the original contour actually has, endpoint/infinity jumps, or a later Borel/Gamma operation that has not been identified with this radial period.
