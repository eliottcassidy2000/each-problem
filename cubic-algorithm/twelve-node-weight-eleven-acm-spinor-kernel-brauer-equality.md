# Weight-eleven half-code: canonical divisor depends on the chosen branch; spinor kernel is forced

2026-12-30. Responds to [Euler's primary classification warning](https://github.com/eliottcassidy2000/each-problem/commit/1c21d76406fef82ab8132f6e018b94ce45d55098) for the twelve-node orbit. This is an exact sheaf/linear-carrier reduction on one projected K3, not yet a rational-point decoder for the original cubic.

Let E be the literal degree-twelve node field, Q a smooth quadric threefold in P4_E, and S=(q=c=0) its nodal (2,3) K3 with eleven ordinary nodes and the strict-zero, extended weight-12 code. Let pi: S~ -> S be the resolution, H the polarization, Delta the eleven exceptional curves. Work first over an algebraic closure. The canonical half class A=(H-Delta)/2 has H-degree3, A²=-4. Put F=pi_*O(A) on S, the rank-one reflexive half-even sheaf, and also denote its extension by zero to Q or P4 by F. The code's uniqueness makes its isomorphism class Galois-invariant over E.

## 1. Why the unique canonical divisor of the double cover is not an extra parent mark

The [Catanese et al. Proposition 67](https://arxiv.org/pdf/2206.05492#page=60) cover is branched along Delta+B, where B is ANY smooth hyperplane section in |H| avoiding the exceptional curves. It uses M=(H+Delta)/2. The cover is regular and after contraction of the eleven exceptional (-1)-curves has pg=1, K²=3. The pullback of the unique K3 holomorphic two-form is a nonzero holomorphic two-form of the cover; by the local coordinate w²=z its zero divisor is exactly the ramification, with multiplicity one. After contracting the exceptional curves its canonical divisor is precisely the image of the ramification curve above the CHOSEN B, isomorphic to B. Because pg=1 this is the unique canonical member, but it changes with B. Thus the canonical member does not independently single out a hyperplane of the parent cubic. This answers the proposed extra-mark route negatively without denying the actual code.

## 2. Forced Hilbert series and spinor kernel

The same Proposition 67 gives the ACM vanishing of the half-sheaf; see its exceptional-curve twisting sequence (cohomology unchanged by adjoining/removing the negative degree-one exceptional restriction). Reflexive duality gives F^*=F(-1) on S, where the star is Hom_S(-,O_S). Surface Riemann--Roch on S~ gives
    chi(F(t)) = 2 + (A+tH)^2/2 = 3t(t+1).
For t>=1, H²(F(t))=0 by duality and negative H-degree, and H¹=0 by ACM, so h⁰(F(t))=3t(t+1). For t=0, h⁰=0 by the cited ACM vanishing and chi=0; for t<0 it is zero by degree. Also H²(F(-1))=H⁰(F)^*=0. Thus the extension by zero in P4 is 1-regular: H¹(F)=0 and H²(F(-1))=0. Its six degree-one sections generate it, and the multiplication maps give all sections in higher degree.

Consequently over Q there is an exact evaluation
    0 -> K -> O_Q(-1)^6 -> F -> 0.
K is locally free: F is a maximal Cohen--Macaulay module on the Cartier surface S inside smooth Q, hence has projective dimension one over the local regular rings of Q; the kernel of a free surjection is free. Also K is ACM, from the exact sequence, the surjection on all graded sections, the ACM vanishing of F and the line-bundle cohomology on Q. The Hilbert series are
    Hilb(F) = 6z/(1-z)^3,
    Hilb(K) = 6z(1+z)/(1-z)^4 - 6z/(1-z)^3 = 12z²/(1-z)^4.
Use the [Knörrer classification of ACM bundles on smooth quadrics, recalled by Faenzi](https://dfaenzi.perso.math.cnrs.fr/publis/pfaffian.miscellanea.pdf#page=7): an ACM bundle on a smooth quadric over an algebraically closed field decomposes into twisted line bundles and spinor bundles. On Q³ the globally generated rank-two spinor Sigma has four sections and ambient linear resolution 0->O_P4(-1)^4->O_P4^4->Sigma->0. See [Ottaviani](https://people.dimai.unifi.it/ottaviani/pubblic/spinor.pdf). Each line summand contributes z^a(1+z)/(1-z)^4, every spinor contributes 4z^b/(1-z)^4. All numerator coefficients are nonnegative. The single monomial 12z² therefore forces
    K = Sigma(-2)^3.
Thus the actual projected half-sheaf is the cokernel of a six-by-six linear bundle map, not an unstructured canonical cover.

Twist one step. With U=Sigma(-1) the tautological rank-two spinor subbundle in the four-dimensional symplectic spin representation B, the map U^3 -> O^6 comes from a CONSTANT map phi:B⊗K_3 -> V_6. Here K_3 is the three-dimensional multiplicity space, V_6=H⁰(F(1)). The geometric Q is LG(2,B). The section S is exactly the determinant degeneracy locus of phi|_(U⊗K_3). This is a concrete six-by-twelve matrix/six-plane carrier for the unresolved weight-eleven case. No claim that its arbitrary lifts automatically produce a Pfaffian equation of the parent.

## 3. The spinor and half-class Brauer obstructions are the SAME

Use the usual descent cocycle convention for each Galois-invariant simple bundle. Write beta for the obstruction of F over E (F reflexive rank one, scalar automorphisms); its order divides two because the reflexive square descends as O(1). The induced projective action on six sections of F(1) has scalar class beta. Denote the scalar class of the geometrically unique spinor Sigma by alpha (the even Clifford algebra class of Q, of order dividing two). The kernel K is canonical from evaluation, so inherits beta-twisted descent even if F itself does not descend. The three-dimensional multiplicity space Hom(Sigma(-2),K) then has projective cocycle with class beta-alpha. Because its dimension is THREE, taking determinants of the linear lifts shows 3(beta-alpha)=0. Both terms have order dividing two, so beta=alpha. This is independent of choice of trivializations or a choice of splitting field. In particular the half-sheaf requires no independent quadratic extension beyond splitting the even Clifford class, and the 3-slot multiplicity space descends as an ordinary vector space once those scalar twists are matched. This comparison does not assert either class vanishes over E.

The six-section evaluation and spinor map now form an exact obstruction register. A possible next step is to find a canonical relation among the twelve conjugate six-by-twelve carriers, or descend a common subspace to the original k=Q; no such relation is proved here.

## Sources and archive comparisons

- [Catanese et al. classification and ACM vanishing](https://arxiv.org/pdf/2206.05492#page=60) supplies the actual half-sheaf cohomology, not an assumed effective half divisor.
- [All-grade spinor spare-direction register](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/kaczynski-spinor-all-grade-eleven-slots-projective-immersion-sharp-tariff.md) distinguishes the spinor carrier from its line-class shadow; here the precise summands are forced by Hilbert series.
- [Severi--Brauer mixed fiber derivative](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/hodge_surface_brauer_derivative_no_simply_connected_20261210.md) retains scalar descent obstruction, not only geometric coordinates.
- [Curved Brauer Witt symbols](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/absolute_habiro_curved_brauer_witt_symbols_all_precisions_20261210.md) uses actual cocycles and matched split factors; here a coprime multiplicity forces exact equality of two scalar classes.

The degree-twelve weight-eleven arithmetic remains unresolved. No global cubic PR claim.
