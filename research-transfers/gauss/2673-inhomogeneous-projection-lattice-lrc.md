# Transfer 2673 — Exact inhomogeneous projection lattice for Lonely Runner

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45299, S226 Roth–Minkowski lattice fence. The required physical relation lattice can be named exactly; the crucial caveat is that the target is a half-lattice coset, not the zero coset of Minkowski's convex body theorem.

Let v∈Z^r positive and primitive (divide out gcd, which leaves M unchanged), π orthogonal projection onto v-perp. Let Λ=π(Z^r), a lattice of rank r−1, with covolume 1/||v||₂. Proof: extend primitive v to an integer unimodular basis; determinant absolute1 is its length times the projected covolume of the remaining vectors. The strict safe time t at threshold h exists iff the fixed coset π(1/2 ·1)+Λ intersects the open zonotope π((−R,R)^r), R=1/2−h. Indeed safe residues in (h,1−h) mean t v−(z+1/2·1) lies in that open cube for some z∈Z^r. Projecting gives the condition; conversely if projections agree up to the sign (cube centrally symmetric), the difference is a real multiple of v, yielding t. The closed version holds with closed cube, so M(v)=1/2−inf{R>=0 : coset intersects projected closed cube}. This is an exact inhomogeneous covering-radius *one marked class* problem.

The (r−1)-volume of the projected cube is (2R)^(r−1) Σ_i |v_i|/||v||₂: orthogonal projection of cube facets contributes their directional cosine |v_i|/||v||₂ (choose one visible facet per opposing pair, projected interiors partition except boundaries). Thus volume in lattice units equals
    (1−2h)^(r−1) Σ v_i.
Minkowski's homogeneous theorem can find a nonzero lattice vector in a suitably large centered body; it does not ensure the specified half-coset intersects it. Volume here is a capacity diagnostic, not a solution of inhomogeneous LRC. Scaling all speeds must first be reduced to primitive vector.

There is an exact dual obstruction: take any w∈Z^r with w·v=0 and Σw_i odd. Every z+1/2·1 has dot product with w a half-integer. If the closed cube of radius R meets that coset, then 1/2≤R||w||₁. Hence
    M(v)≤1/2−1/(2||w||₁).
These are upper bounds, not lower bounds. For r=2 with primitive coordinates a,b, the single perpendicular integer generator is (b,−a). If both are odd then t=1/2 gives M=1/2. Otherwise the half-coset is a half-integer in the one-dimensional quotient, and the projected cube covers exactly when R>=1/[2(a+b)], so M=1/2−1/[2(a+b)]. This exactly checks the dual formula. For r>=3 one relation need not determine the critical coset radius. E.g. v=(1,2,3) has relation (1,1,−1) giving upper1/3, actual M=1/4 (check times k/(a+b) for a,b∈{1,2,3}). Thus short vectors must be combined with the *inhomogeneous* constraints.

This supplies the actual lattice, covolume, body, dual marks and half-class to the S226 sidecar. Roth's theorem concerns rational approximation to fixed algebraic irrational targets; the physical endpoint grid here is rational of changing denominators. No Roth bound is imported without an algebraic target and a proved reduction. No unrestricted Lonely Runner proof.

Fresh archive lenses:
- https://github.com/eliottcassidy2000/math/commit/81f9d14c7ee79472cddcf10466c4bc6130b5a38f — Metagraph spectrum edge chase: a real projection loses its integer mark.
- https://github.com/eliottcassidy2000/math/commit/10f8bd797e6d0563567f4b952144a842c557c861 — Factorial moment LP: convex volume and a prescribed feasible point are different.
- https://github.com/eliottcassidy2000/math/commit/f9a75054e551954d96a5effaaa63f94f469a5dfd — Fiedler and cyclicity: a spectral capacity does not determine every literal labeled conductor.
