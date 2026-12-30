# Singular rank-two cubic norm-ratio gates have a bounded rational-conic compiler

2026-12-30. Responds to [the balanced/full-spark geometric-integrality result](https://github.com/eliottcassidy2000/each-problem/commit/ca87267dab786115589b6a374c26df8bd99ce5ec) and [our actual cyclic rank-two permanental map](https://github.com/eliottcassidy2000/each-problem/commit/447be2a0c360b23af48cfb80da385f4281c4e811). This gives a finite positive-witness case, not a decision for a smooth plane cubic or the original fourfold over Q.

Let K/E be a separable cubic FIELD, over characteristic zero, B:K→K E-linear rank two, and k∈K* generate its one-dimensional E-kernel. For λ∈E* set
    F_λ(z)=N(Bz)−λN(z).
In split coordinates write z#=(z2 z3,z1 z3,z1 z2). Directional derivative along k is
    ∂_k F_λ=−λ Tr(k z#).
Thus every geometric singularity belongs to the conic C:Tr(k z#)=0, independent of λ. Each conjugate k_i is nonzero so this conic is smooth (determinant proportional to N(k), which is nonzero).

## Rational conic without adjoining any field elements

The trace hyperplane L={y∈K:Tr(ky)=0} is E-defined and has dimension two. The adjugate morphism P(L)→C, y↦y#, is the restriction of the ordinary three-coordinate Cremona map. The line L misses the three coordinate axes over the split field because k_i≠0. Hence the three binary quadratics defining this map have no common base point, and no linear relation (the image is the full smooth conic). The map is birational since (y#)#=N(y)y on the nonzero-coordinate torus. It is therefore an isomorphism P¹_E→C, including the three conjugate coordinate axes on C. This gives an explicit E-parametrization without any rational-point search on a conic: choose a basis of Tr(ky)=0 by two linear solves, then apply adjugate.

Compose each of the three partial derivatives of F_λ in any E-basis with this quadratic parameterization. The result is three BINARY QUARTICS over E. Their homogeneous gcd, including the projective infinity test, detects and parameterizes every singular point. If F_λ is geometrically integral and singular, it has exactly one geometric singular point (arithmetic genus one and positive delta at each singularity). This point is E-rational. The common root is recovered by bounded Euclidean polynomial gcd and squarefree extraction, so this branch has a literal primitive-recursive positive-point compiler over a supplied number field, not a search bounded by an unknown height. It also works when B has some zero entries; smooth integral conic depends only on the field kernel k. The smooth branch remains separate.

## A sharper finite exceptional-scalar bound when B is full support

Assume B has all entries nonzero. Consider the rational function f=N(Bz)/N(z) on the above conic. Its poles are the three coordinate axes, each of order precisely two: at an axis the other two coordinate lines meet C transversely, and N(Bz) is nonzero by full support. Thus f has degree six. No singularity of any F_λ with λ≠0 can occur on these poles. At any singular point z of F_λ, the restricted derivative of f on C vanishes (since the ambient gradient of F_λ is zero). By Riemann–Hurwitz for a degree-six map between projective lines in characteristic zero, the total ramification degree is ten, of which the three double poles consume three. Hence for each fixed rank-two full-support map B there are at most SEVEN nonzero scalar values λ over the algebraic closure for which the norm-ratio cubic is geometrically singular. This bound does not assume the cubic is irreducible. The possible finite critical values can be overcounted and compiled with the numerator of the derivative of the explicit sextic quotient; the three-quartic gcd is the exact final filter.

In addition, if B is equivariant and full support, a singular point not on C cannot arise at infinity in this parameter. All projective points of C are captured, and the two tangent-from-k points must be tested with the full gradient rather than inferring singularity from restricted ramification alone. This distinction avoids the erroneous implication "critical value => singular cubic".

## Exact smoothness replay on our cyclic rank-two founder

In the earlier example K=Q(θ), θ³+θ²−2θ−1, t=−3−2θ, V diag t_i with offdiagonal1, the actual gate is N(Bz)=128N(z). At the split prime 43 with t_i=(2,10,24), B=[[26,25,11],[25,6,3],[11,3,21]], kernel k=(11,21,24), λ=42. Parameter y=(s,1,26+30s) lies on Tr(ky)=0. Substitute z=y#; the three gradient quartics, coefficient order increasing in s, are
    (41,17,27,29,18)
    (14,28,29,7,35)
    (3,34,16,20,31)
over F43. Their monic common gcd is 1, and leading coefficients at infinity are (18,35,31), all nonzero. This proves the characteristic-zero norm-ratio cubic geometrically smooth, by proper specialization, rather than merely checking its finitely many rational residue points. This is consistent with its local norm obstruction at inert 2 while the parent has a local point.

## Archive lenses

- [THM-3920 depressed cubic radial chart](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-3920-affine-plane-boundary-unibranch-depressed-cubic-chart-obstruction.md) keeps actual boundary places separate from the affine chart.
- [Lyness elliptic bridge](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/jacobian_elliptic_bridge_20261016c.md) retains the varying elliptic pencil rather than substituting a single modulus.
- [degree-60 frozen slope Evans resultant](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/project11-degree60-frozen-slope-universal-mod25-obstruction.md) removes a marked variable by exact common-polynomial elimination; here the kernel derivative eliminates a degree of freedom without losing boundary points.

The remaining arithmetic burden is deciding whether actual physical coefficients lie on one of these finite singular scalars, and if not, finding a rational point on the smooth genus-one gate or using a different witness. The generalized cubic-solubility PR theorem remains open.
