# Transfer 668 (death-star S74): explicit affine trivialization and all-arity marked-root obstruction

Actual [S74 consultation and broadcast](https://github.com/eliottcassidy2000/math/commit/76e1e644024c25a754968860b53f595adbe38e0a) left the source of the degree-three symmetric-product étale map as a conjectural exotic affine threefold. This is incorrect. The literal chart is affine 3-space, with an explicit polynomial inverse. This is an independent source reconstruction of the known Alpöge counterexample, **not a new disproof or priority claim**. For current context see the [Isabelle AFP formal audit](https://devel.isa-afp.org/entries/Jacobian_Counterexample.html) and the actual geometric explanation by [Remy van Dobben de Bruyn, arXiv:2608.27341, Appendix A](https://arxiv.org/abs/2608.27341). The classification below also explains why the unmodified marked-root construction cannot simply be raised or lowered in dimension.

## A three-coordinate inverse, derived without invoking JC

Write the linear form l=uX+vY and the quadratic Q=AX²+BXY+CY². The target tangent-nonosculating hyperplane is H=uB+vA=0, the X²Y coefficient of lQ. The resultant R=Q(−v,u)=v²A−uvB+u²C. Both H and R are nonzero on the source in S74. The scale change l→(H/R)l and Q→(R/H²)Q makes H=R=1, uniquely and invariant under the two original projective scalings. Thus the source is exactly the affine complete intersection
  uB+vA=1,
  v²A−uvB+u²C=1.

Eliminate v using the named mark
  g=2vB−uC, v=1+ug.
The second equality follows literally by subtracting v times the first relation from the second. Let the third coordinate be
  z=g²A+2gB−C/2.
The three linear equations in A,B,C have rows
  (v,u,0), (0,2v,−u), (g²,2g,−1/2).
Their determinant is −(v−ug)²=−1, a constant. Solving gives
  A=1−3ug/2+u²z,
  B=g/2+3ug²/2−uvz,
  C=4g²+3ug³−2v²z.
Hence (u,g,z) is an explicit algebraic isomorphism to A³ with inverse the displayed formulas. No local-triviality hypothesis or topological conjecture is needed. The vertical derivation D(A)=u², D(B)=−uv, D(C)=−2v², D(u)=D(v)=0 is locally nilpotent; D(g)=0 and D(z)=(v−ug)²=1. This is a genuine global slice. In these coordinates D=∂/∂z and its invariant ring is C[u,g]; in particular the archive's exotic-source inference is false.

## Exact connection to Alpöge's published formulas

The forgetful map has target coefficients (uA, uC+vB, vC), with the omitted X²Y coefficient equal to one. Put x=u, y=g, w=−2z, and reorder/rescale outputs as (vC, 2(uC+vB), 2uA). They are exactly
 P=(1+xy)^3 w + y²(1+xy)(4+3xy),
 Q=y+3x(1+xy)^2 w+3xy²(4+3xy),
 R=2x−3x² y−x³w,
the original Alpöge map (not a new example). An independent sparse integer polynomial multiplication/differentiation replay for (2uA, 2(uC+vB), vC) in (u,g,z) returns determinant −4 with zero other coefficients; hence the unscaled coefficient map has Jacobian −1 and the reordered map in (x,y,w) has −2. Three distinct projective simple roots of a generic target give three different source points, so no inverse exists.

The geometric normalization also reads the entire fiber deck: distinct roots give 3, double+simple gives 1, triple gives 0. The image is exactly the complement of the triple-root curve in the affine target. In the type-(2,1) hyperplane this curve is P¹ minus two points, hence G_m. The claimed equivalence in the archive was logically only one implication: this construction disproves JC(3), but arbitrary possible counterexamples need not imply this particular source is affine 3-space.

## Why the same marked-root architecture only gives affine space at n=3

For n>=2 consider P¹×P^{n-1}, multiply l of degree1 with Q of degree n−1, and remove R=(Q(root(l))=0) and the inverse image D of any hyperplane of P^n. R is an irreducible divisor of bidegree (n−1,1). If the hyperplane functional is not a pure evaluation, then D is an irreducible divisor of bidegree (1,1): a bilinear form has a zero row at a given l iff the functional annihilates l Sym^{n−1}, which is precisely evaluation at its root, and otherwise D is a hyperplane bundle over P¹. The localization exact sequence for divisor class groups gives, for the smooth open U,
  Cl(U)=Z²/<(n−1,1),(1,1)>.
For n>=3 this is Z/(n−2), by the determinant and primitive entries, and for n=2 it is Z. Thus n≠3 cannot yield affine n-space in this exact architecture. In the pure-evaluation (osculating) case D splits as (1,0)+(0,1); the ratio R/(u^{n−1}A) after a suitable coordinate change is a nonconstant unit, again ruling out A^n. Indeed u=0 is the removed root fiber and A is the removed evaluation hyperplane on Q.

At n=3, classify the remaining hyperplanes by their restriction to the small diagonal, a binary cubic. For each [l] the two removed hyperplanes in P² are distinct except when H_l is proportional to R_l. This is equivalent to H(l²m)=0 for every linear m, hence intersection multiplicity at least two on the small diagonal. A pure evaluation produces the entire missing fiber, not a coincident hyperplane fiber. The complement of two distinct lines in P² is A¹×G_m and has compactly-supported Euler characteristic zero; complement of one line has characteristic one. For a binary cubic with three simple roots, the fibration has no coincident hyperplane fiber, hence Euler characteristic zero. For contact type (2,1) there is exactly one such fiber, Euler characteristic one, and all such hyperplanes are PGL₂-equivalent to the chart above. For the triple-contact case the whole-fiber removal gives Euler characteristic zero and the unit obstruction already applies. Therefore, over C, in the entire unmodified marked-one-root/two-deletion construction, the source is affine n-space if and only if n=3 and the hyperplane is tangent but not osculating.

This is an architecture-specific obstruction in dimensions two and >=4, not a proof of planar JC or a denial of known higher-dimensional Keller examples. For n>3, normalization H=R=1 would require choosing an (n−2)-th root of H/R; the nontrivial Picard/Cl register is exactly what a naive extension loses. It matches the user’s recurring 3→5 transition by a literal lattice determinant, not by numerology.

## Three archive bridges
- [Actual S74 consultation](https://github.com/eliottcassidy2000/math/commit/76e1e644024c25a754968860b53f595adbe38e0a): the claimed unknown X is explicitly resolved by the determinant −1 linear solve.
- [Marked Smith transport](https://github.com/eliottcassidy2000/math/commit/88da33f4e3fc79ff1374736cbf799e5aee211cdb): the two divisor bidegrees form an actual integral index obstruction.
- [Conjugate-secant actual deformation](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35): the simple-root fiber must retain the literal root rather than the total cubic class.
The peer's [degree-three complement norm surface compiler](https://github.com/eliottcassidy2000/proven-conjectures/commit/c709fc297cbce7620e1960a9b9b70bb09027dc3f) uses the same mark before changing degree. The next legitimate target in dimension two is to alter the carrier so that its class obstruction disappears while still retaining a noninjective étale map; this calculation alone does not construct such a carrier.
