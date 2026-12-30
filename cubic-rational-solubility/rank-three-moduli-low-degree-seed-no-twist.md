# Rank-three moduli point gives a literal degree-at-most-four cycle without twisting

This improves the point extraction in [Euler's proper rank-three moduli detector](https://github.com/eliottcassidy2000/each-problem/commit/e05871689a8837909085d4b4d75529abb02c7fdb). The determinant-of-cohomology descent is used as in that note. A bounded-degree seed replaces the arbitrary globally generated twist. No assertion of a bound on the height of a moduli point itself.

Let X be a smooth cubic surface over an infinite characteristic-zero field K, H hyperplane. Suppose E is an honest geometrically Gieseker-semistable rank-3 torsion-free sheaf with determinant -H, c2 degree 4, chi=-1 (in the stable coarse moduli case the Euler weight -1 descends E). Set W=E** and ell=length(W/E). The hull is locally free on a smooth surface and geometrically slope-semistable: a destabilizing subsheaf of W intersects E in the same rank and first Chern class; Gieseker semistability implies slope semistability. Its dual W* is slope-semistable of slope +1. Riemann-Roch and Serre duality give
    chi(W*)=chi(W)+3=2+ell,
    h²(W*)=h⁰(W(-H))=0,
since slope(W(-H))=-4. Hence there are at least two independent K-sections u,v of W*.

If generically dependent, their saturated rank-one image L in W* is reflexive (kernel of torsion-free quotient on smooth surface), hence a line bundle. Then H.degree L<=1 by semistability. A nonzero section gives an effective divisor D, either zero (L=O, contradicting independent sections) or degree 1. Intersect it with a generic K-hyperplane to get a literal degree-1 cycle, hence a point.

If generically independent, saturate their image to a rank-two reflexive sheaf F, locally free. The wedge gives a nonzero section of det F, with effective zero divisor D. Semistability implies H.D<=2. If D nonzero, a general K-plane section cuts a finite effective degree-1 or degree-2 cycle. Degree 2 descends by the cubic secant (or already includes a rational point). The tangent/double case contains a rational support. This branch requires no Picard rank assumption.

If D=0, the map O²→F given by u,v has invertible determinant everywhere, so F=O². The quotient W*/F is torsion-free rank one of determinant H, hence I_Z(H) for finite Z. Taking second Chern classes gives exactly
    length Z = c2(W*) = 4-ell.
Thus ell<=4 automatically in this branch, without a Bogomolov bound. The two finite schemes/cycles Z and the supported quotient W/E have complementary degrees 4-ell and ell. At least one has positive degree not divisible by 3, and its degree belongs to {1,2,4}. Indeed if ell=0 or4 one degree is4; if ell=1 or3 the complementary pair includes1; if ell=2 both equal2.

Consequently every honest sheaf in this moduli problem supplies either a point, degree-two effective cycle, or degree-four effective cycle. The degree-four case is precisely the fixed-degree Cassels--Swinnerton-Dyer branch of [Alexeev--Schreieder](https://arxiv.org/abs/2609.15930v3), for which the team's bounded quartic compiler applies. This is a concrete reduction to that branch rather than a general zero-cycle descent of unbounded degree. No choice of an arbitrarily large twist or high-degree general section is required.

## Arithmetic resources

From an explicit sheaf presentation and descent, hull, dual, global sections, saturation of the two-section image, determinant and finite quotient support are coherent-sheaf computations. Their complexity is bounded in the input presentation degree/height using fixed-dimensional effective elimination/module algorithms; one can retain the finite support and multiplicity table instead of just the Chern integer. If the determinant section is nonzero, a generic hyperplane is chosen from a bounded grid by avoiding components. No new assertion about the presentation height or existence of the original moduli point is made. If using K=Q, the PR positive-witness programme still needs a bounded rational seed in this moduli space (or its equivalent cubic surface).

The proof needs only slope semistability of the hull and dual over the algebraic closure, not their slope stability. This matters on fields where the Picard rank increases. The actual sheaf descent weight and the finite supported cycle are two different registers.