# Two conjugate singular points: explicit rational family escaping every hyperplane

This closes the two-point orbit case of [the singular-surface audit](https://github.com/eliottcassidy2000/each-problem/commit/ceb79c2478be3227e1e82462eff8842f8e4252ac), without appealing to the general smooth-point unirationality theorem.

Let X be a geometrically integral nonconical cubic surface with two conjugate singular points P,Q over a quadratic field K'=K(δ), δ²∈K. Their connecting line L is defined over K and contained in X. In K' coordinates x,y along L chosen so P,Q are the two axes, and z,w complementary **rational** normal coordinates, singularity excludes all monomials containing x² or y². Since L is contained, the equation has form

    F = xy ℓ(z,w) + x q(z,w) + y q'(z,w) + c(z,w),

where ℓ is rational linear, q,q' are conjugate binary quadratics, and c is rational binary cubic. We can normalize the axis representatives to be conjugate and use the rational trace coordinate ξ∈K' so x,y are its two conjugates. This comes from bounded linear algebra on the named axis pair.

If ℓ=0, F is linear in the two rational coordinates of ξ, with coefficients in K[z,w]. At least one coefficient is nonzero: if both vanish then F depends only on z,w and is a cone. On z=1 select w outside the zeros of that coefficient; solve for one coordinate, retaining the other free. This is a dominant rational chart on the surface, so a bounded polynomial grid avoids any hyperplane.

If ℓ≠0, work over the rational function field K(z,w), where completing the norm by translation gives
    F/ℓ = N(ξ+q'/ℓ) − N(q'/ℓ) + c/ℓ.
For a general rational normal direction (z,w) the right side is a binary norm equation, not automatically soluble. Instead use the special **rational zero of ℓ** in P¹. On that normal direction, the plane containing L has restriction equal to L plus a residual conic which splits into L? More precisely, choose that plane's nonzero normal vector (z0,w0) and use its homogeneous scalar t, obtaining
    F = t²[x q(z0,w0)+y q'(z0,w0)+t c(z0,w0)].
The residual is a rational line in that plane if q(z0,w0)≠0, or the whole L with multiplicity if both q and q' vanish there.

In the latter case q and q' divisible by ℓ. If c also divisible by ℓ, the full F has a plane component, impossible. Thus c(z0,w0)≠0. This can still occur on an integral singular cubic. The residual line in this special plane is then L itself, and the construction does NOT yield a new rational point. A direct approach to this exceptional branch is to use the general conjugate-secant escape from a rational point of L; one must check the relevant nonconical/normal hypotheses as in the earlier audit.

In the nonexceptional case q(z0,w0)≠0, the residual line L' is distinct from L and rational. If a forbidden hyperplane contains both lines, it is precisely their common plane, and further escaping it is still required. The surface is not contained in that plane, so a genuine dominant map from either rational line would suffice, but the present special-fibre argument alone is not enough.

**Scope:** this note fully handles the ℓ=0 subcase, and identifies the exceptional residual in ℓ≠0. It does not yet close every marked hyperplane. It is a partial audit, not a general proof. The already-proved three-axis norm compiler and four-axis reciprocal-linear chart are unaffected.
