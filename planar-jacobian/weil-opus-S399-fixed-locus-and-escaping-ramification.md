# Opus S399: finite-group orbit congruences and exact escaping-sheet valuations

[Historical opus S399 / THM-1350](https://github.com/eliottcassidy2000/math/commit/b13cfd8e455bddf82ac2cdb7ad17ca00e1c369c7) observes that the involution-fixed line of the dimension-three counterexample restricts to identity and forces odd fibers over fixed targets. Credit historical source for the equivariance and the original 1+2 witness; extend to arbitrary finite linear groups and identify the precise nonproper fold/cusp boundary on this map. Dimension ≥3 counterexamples and the continuing planar problem are discussed in [the later paper](https://arxiv.org/abs/2608.00222). This is not a new counterexample or a resolution of JC(2).

## General equivariant reduced Keller theorem

Let finite group G act linearly on complex source V and target W of equal dimension, and F:V→W be polynomial G-equivariant with constant nonzero Jacobian determinant. For any H≤G, F maps V^H→W^H. At any x∈V^H, DF_x is an invertible H-intertwiner. In particular the representations of H on V,W are equivalent (at x=0), hence their isotypic ranks match. By choosing fixed linear decompositions into the trivial and nontrivial isotypic blocks under H, DF_x is block diagonal for every x∈V^H. The polynomial determinants of both blocks multiply to a nonzero constant (up to a fixed change-of-basis factor) on the affine linear space V^H. Neither can be nonconstant because that coordinate ring has only constant units. Thus F|V^H:V^H→W^H is Keller in its own dimension. More finely each irreducible multiplicity-matrix determinant is constant, since its appropriate positive integer power enters the product.

For fixed dimensions 0 or1 the restriction is a polynomial bijection. For target y fixed by H, the finite fiber is an H-set (finiteness from nonsingular Jacobian, which gives dimension-zero fibers of finite type); its H-fixed points are precisely the fiber of the restriction. For a p-group H with dim V^H≤1, orbit counting yields #F^(-1)(y)≡1 mod p. For stronger congruence suppose for every nonidentity g∈G dim V^<g>≤1. Then for y∈W^G all points fixed by any nonidentity g must equal the unique point in the global fixed restriction: it lies in all smaller fixed spaces, which are also bijective onto theirs. Every other point in the fiber has trivial stabilizer. Consequently #fiber≡1 mod |G|, and any noninjectivity over this target involves ≥1+|G| preimages. This is a genuine generalization of the involution parity. The hypothesis need not hold for products of actions, and the conclusion is only over globally fixed targets. Bounds do not automatically control generic degree if the fixed stratum lies inside the nonproper locus. Nonlinear actions would require separate fixed-locus hypotheses; the historical statement did not spell them out.

## Exact boundary coordinates for the archived map

Use historical F with u=1+xy:
 a=u³ z+y²u(4+3xy),
 b=y+3x u² z+3xy²(4+3xy),
 c=2x−3x²y−x³z.
It is equivariant under source (−x,−y,z) and target (a,−b,−c). For x≠0 put r=1/x, v=(1+xy)/x. Then the source is polynomially parametrized on r≠0 by
 x=1/r, y=v−r, z=5r²−3vr−cr³.
Substitution gives the simple map
 a=v²+vr−cv³, b=4v+2r−3cv², c=c.
Its (v,r,c)-Jacobian is 2r, and the source coordinate change has determinant −r, recovering −2. Thus the nonproper boundary r=0 is precisely the ramification divisor of this affine completion, and its target image has parametrization a=v²−cv³, b=4v−3cv².

Eliminating r:
 Φ(v)=cv³−2v²+bv−2a=0,
 r=Φ'(v)/2.
Every simple root gives exactly one x≠0 preimage; every multiple root is excluded. The x=0 chart contributes exactly one point (0,b,a−4b²) when c=0 and none otherwise. This cubic fiber model was already recovered from [S127](https://github.com/eliottcassidy2000/each-problem/commit/006dbd07de1005e1e933b0d7a3da1f6ba2d555fc); the stronger new content below describes escape rates in the physical original coordinates.

### Fix line

Over (a,0,0), the fixed preimage is (0,0,a). For a≠0 the other two points satisfy
 x²=−1/(4a), y=−3/(2x), z=−26a.
Thus every punctured point on the fixed line has precisely 3 preimages, and the origin exactly 1. The two nonfixed sheets have square-root monodromy around a=0 and escape through x→∞, with y,z→0. This is the full line, not merely the single historical witness.

### Smooth discriminant fold versus triple cusp

Fix b,c and vary a=a0+ε transversely to the repeated-root locus. At a double root v0 let A=3cv0−2≠0. Then with h=v−v0,
 Φ(v0+h)=A h²+c h³−2ε,
 r=A h+(3c/2)h².
The two missing sheets have h=±sqrt(2ε/A)+O(ε), so x=1/r=±(2Aε)^(-1/2)+O(1). The other simple-root sheet is regular if present. Both escaping sheets tend to y=v0,z=0. At a triple root, c≠0, A=0, exact h³=2ε/c and r=(3c/2)h² imply three escaping sheets with x=(2/(3c))(c/(2ε))^(2/3) times the inverse squared cube-root phase, all tending to y=v0,z=0. These pole exponents are valuation marks of the missing sheets, not merely changes in the number of fibers. The critical image cusp occurs at v0=2/(3c), b=4/(3c), a=4/(27c²). At c=0 the corresponding caustic is the smooth parabola a=b²/16; only the x=0 chart survives there.

The coordinate algebra above is directly verifiable by substitution; the determinant and escaping exponents are exact for the indicated marked paths. No assumption of properness or all-target oddness is made.

## Structural joins

- [S148 quadratic Gaussian read horizon](https://github.com/eliottcassidy2000/each-problem/commit/27eb500e61c38633c915f256fed188243fb900f3) contrasts formal finite reads with an actual missing branch. [S156 prime-sublevel lattice](https://github.com/eliottcassidy2000/each-problem/commit/3fdb378b5442aff34c55fcda4d591fa87c770973) uses group-independent local spanning choices; fixed-locus fiber marks similarly depend on the actual subgroup.
- [S158 skew-Seidel converse parity](https://github.com/eliottcassidy2000/each-problem/commit/2418a1ed0caeba6a7590ac739ccc7c234ac9d97a) gives universal parity without existence of a converse witness; here actual free orbits yield stronger modulus information when stabilizers are excluded.
- Peer [S5897 norm-quadric tangent graph](https://github.com/eliottcassidy2000/each-problem/commit/1d6b01758d6b93a4b0bde1f82d70e778a4f3da85) distinguishes singleton colors and doubled physical banks. Our fixed line has singleton plus two escaping sheets; the fold and cusp distinguish multiplicity versus location at infinity. Analogy, not a finite-field equivalence.

Use the fixed-locus theorem as a reduced JC in arbitrary finite linear equivariance, not as a shortcut to planar JC. The parity/minimum statement requires fixed-target and the stated action hypothesis.
