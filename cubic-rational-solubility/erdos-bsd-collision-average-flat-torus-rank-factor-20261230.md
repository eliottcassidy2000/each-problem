# Collision-averaged flat-torus witness budget for genus-one maps under numerical BSD
December 30, 2026. Extends [Lagrange's short-ball witness](https://github.com/eliottcassidy2000/each-problem/commit/b72e12d398edf136e3d515ad2ed4bdcc0575ba59), and the radius-optimized and square-denominator refinements. Rigorous conditional estimate, not a proof of BSD or arbitrary cubic solubility.

## 1. Replace largest fiber by its collision average
Let Λ be a full lattice in Euclidean r-space, r≥1, covolume V, covering radius μ. Let N(s)=#(Λ∩closed ball of radius s), and suppose N(s)≤K exp(βs²) for all s≥0, with K≥1, β>0. Write ω_r for the unit-ball volume.
For any t>0 put a=r/(8t²). If a>β, then
    μ ≤ 2 K V [a/(a−β)] t^(1−r)/ω_r.    (1)
Indeed, project B_t to R^r/Λ and let f count its fiber multiplicity. With unnormalized Haar measure, ∫ f=ω_r t^r and ∫ f²=Σ_{λ∈Λ} vol(B_t∩(B_t+λ)). If d=||λ||≤2t, the intersection lies inside the ball of radius sqrt(t²−d²/4) centered at λ/2 by the parallelogram identity. Consequently the relative collision term is at most (1−d²/(4t²))^(r/2)≤exp(−ad²); if d>2t the collision is zero. In particular
    (∫ f²)/(∫ f) ≤ Σ exp(−a||λ||²)
       = ∫₀∞ 2as exp(−as²) N(s) ds
       ≤ K a/(a−β).
The exact equality follows from Tonelli by integrating the Gaussian tail of each point, including zero. Cauchy–Schwarz gives support measure of f at least ω_r t^r(a−β)/(Ka). Now translate this support along a minimizing segment in the torus from the origin to a farthest point at spacing >2t. Distances along the segment are minimizing, so these translates are disjoint up to null sets; count them and decrease the spacing to 2t. This gives (1). No injectivity of the original ball or uniform point-height gap is needed.

## 2. Explicit parameter choice
For an integral short Weierstrass model, use the earlier height comparison |log H_x(P)−2ĥ(P)|≤log C, C≥1, where the squared lattice norm is ĥ. The denominator of reduced rational x is a square, because at any p-adic pole of x, the cubic term dominates and 2v_p(y)=3v_p(x). There are at most (2L+1)floor(sqrt L) reduced fractions of height ≤L, with two signs of y at most and also the point at infinity. Thus N(s)≤7 C^(3/2) exp(3s²) for all s≥0 (choose one lift per free lattice point). Use K=7 C^(3/2), β=3 in (1).

Take a=3(1+2/r), equivalently t²=r²/[24(r+2)]. Then a/(a−3)=(r+2)/2. For r≥1, ordinary Stirling gives Γ(r/2+1) ≤ sqrt(πr)(r/(2e))^(r/2) exp(1/(6r)). Substituting in t^(1−r)/ω_r gives
    t^(1−r)/ω_r
     ≤ [r sqrt(π/24)] exp(1/6) e (12/(π e))^(r/2),
using t≤sqrt(r/24) and (1+2/r)^(r/2)≤e. Inserting this in (1) and bounding constants by 20 proves
    μ ≤ 20 C^(3/2) V r(r+2) (12/(π e))^(r/2),
    μ² ≤ 400 C³ V² r²(r+2)² (12/(π e))^r.
Since 12/(π e)<sqrt(2) (e>19/7, π>3.14 suffice), if r≤R and V²≤U then
    μ² ≤ 400 C³ U R²(R+2)² 2^ceil(R/2).    (2)
The prefactor 7 sqrt(π/24) exp(7/6) is <20 (even 9 suffices), so the chosen integer constant is conservative. Compared with the previous squared-bound factor 4^R, the exponential rank factor is now at most 2^ceil(R/2); the extra R² polynomial is explicit. This is the improvement from **averaging the overlap multiplicity of the projected ball**, not from replacing it by a larger set of witnesses.

## 3. Arithmetic plug-in and scope
Retain the validated earlier numerical-BSD premise and the sharper Mellin/Blaschke rank and regulator inputs, R=16+bitLength(D) with D=|Δ|≥1 and V²≤U (their respective definitions of normalization and height comparison are unchanged). Then 2^ceil(R/2)≤512 sqrt(D), since bitLength(D)≤1+log₂D. For an entirely integer compiler replace sqrt(D) by ceil sqrt(D).

A degree-d finite genus-one map whose image contains a named coset of dE(Q), if known to have any rational point, inherits the same target height bound with the d² multiplier. Preserving a specified good-place reduction bank simply replaces d by dL where L is the multiplier from [the marked source reduction lemma](https://github.com/eliottcassidy2000/each-problem/commit/7cf78d1d6def449bc7bb0d244d30e56fd3ad5be2). Avoid b geometric points by the earlier positive-rank Voronoi-volume packing: radius at most kμ+k(((b+1)V)/ω_r)^(1/r) for step k; count cells intersecting the ball of the latter added radius. In rank zero use the finite torsion and zero-radius target set. This supplies a stronger explicit witness cap for already supplied fixed-format finite genus-one maps, conditional on numerical BSD. It does not give the missing bounded family of maps on an unrestricted cubic variety, nor replace arithmetic solubility by local solubility.

This is a weighted second-moment counterpart to the previous projected support bound: the archive's [torus-band sheets](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L31176) identify multiple sheets, [Minkowski checklist](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45306-L45310) chooses the body, and [failed covolume-only bound](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54427) explains why the collision bank is still necessary. All three are in the peer source; the difference here is the overlap attenuation from the parallelogram identity, then exact Gaussian integration.
