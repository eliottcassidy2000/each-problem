# A syzygy-only alternate degree-five descent on smooth cubic surfaces

The current [residual-seven chart](https://app.slack.com/archives/C0CR5PHT4LR/p1798622176380219) produces a degree-five effective cycle by length-12 linkage. This note supplies an independent 5→4 (or immediate rational point) compiler. It does not need a rational Pfaffian representation of the given five points; it extracts a twisted cubic by two rational linear kernels. The remaining quartic decoder is the separately audited skew-net construction, so no unconditional all-input cubic algorithm is asserted.

## Statement

Let X be a smooth cubic surface over Q and let a degree-five closed point P be supplied, e.g. as coordinates over a degree-five field. There is a bounded fixed-degree algebraic algorithm producing either a rational point of X, or an effective degree-four zero-cycle on X. The same conclusion (or a degree-two point, which gives a rational point by secant) applies to a supplied effective degree-five zero-cycle. The algorithm is primitive recursive in the supplied rational input and does not require a full splitting algebra in its six-point reconstruction. This is a downstream descent and does not bound the initially supplied seed height.

## Plane branch

The geometric orbit P is transitive of prime cardinality 5. If its projective span is a plane, the plane is rational by descent; if a line, that rational line lies on X by Bézout and yields a point. In the plane choose a nonzero conic vanishing on P by solving five linear conditions in six coefficients. If no conic component belongs to X, the intersection with the cubic plane section has length 6 by Bézout, and linkage against P leaves length 1. If a rational line component belongs to X, done. Otherwise a geometrically reducible rational conic whose nonrational line belongs to X has both conjugate lines in X. An integral conic contained in X, or the union of both conjugate lines contained in X, divides the cubic plane section, leaving a rational linear factor. A repeated line is rational and either contained or already carries all five points, forcing containment. These handle all conic degenerations.

## Nonplanar branch: six points in linear general position

No four conjugates of P can be coplanar: four-subsets correspond to the five complements, so transitivity would make every four-subset coplanar, contradicting the span P³. No three are collinear, since three collinear plus any fourth are coplanar. Choose rational q outside X and outside the ten planes through any triple from P. This is a nonempty open selection: multiply F and the ten linear forms (over the splitting field), a nonzero polynomial of degree 13. On any fixed affine chart x_0=1 it stays nonzero. A {0,...,13}³ grid therefore contains a good q. We need not split P to choose q: try all grid candidates in the compiler below, only accept an exact length-four residual certificate (or a verified rational point); a good q succeeds.

Over an algebraic closure, five points in linear general position form a projective frame, so move them to the four standard coordinate points and [1:1:1:1]. The sixth has coordinates a_i, all nonzero and pairwise distinct by linear general position. There is exactly one twisted cubic through all six: its parametrization is
`t ↦ [prod_{j!=0}(t−t_j) : ... : prod_{j!=3}(t−t_j)]`, with t_i=1/a_i.
At t_i it gives e_i, at infinity the all-one point, and at t=0 it gives a_i up to a common scalar. Any other twisted cubic admits a P¹ coordinate placing the fifth point at infinity and the sixth at 0; its coordinate cubics then vanish at three of the four first points, their leading coefficients are equal, and t_i are forced proportional to 1/a_i. Rescaling t makes the parametrizations identical. Hence the twisted cubic is Galois-invariant and defined over Q, and it contains rational q. Its existence and uniqueness are a direct elementary frame argument, not a generic rational-curve assumption.

## Exact reconstruction without splitting

Write V=I_{P∪{q}}(2), computed by rational evaluation in the supplied degree-five algebra plus one row at q. On a twisted cubic O(2) restricts to O_{P¹}(6) with the restriction map onto (products of degree-three monomials span every degree-six monomial). Six reduced points impose six independent conditions there. Consequently dim V=4, and dim I_C(2)=3.

Choose any rational basis v_1,...,v_4 of V, and solve the 20-by-16 homogeneous linear system of linear syzygies ∑ L_i v_i=0. Let U⊂Q⁴ be the span of the four variable-coefficient vectors of every syzygy. Then U is exactly I_C(2) written in the basis of V:
- reduce modulo I_C. Only one extra quadric section is nonzero on C. Since C is integral and no linear form vanishes on it, its linear coefficient in every syzygy must vanish.
- the three standard quadrics u0=X0 X2−X1², u1=X0 X3−X1 X2, u2=X1 X3−X2² generate the twisted cubic ideal. Their linear syzygy X2 u0−X1 u1+X0 u2=0 alone has coefficient vectors spanning the three named quadric directions. This remains true after changes of coordinates and basis over the closure; rational rank is unchanged.
Thus a basis of U recovers the three defining quadrics. No Galois labels or full splitting field are used by this solve. In these good cases the first evaluation matrix has rank 6, syzygy dimension 2, and extracted coefficient-span rank 3.

## Degree-four residual

Since q∉X but q∈C, C is not contained in X. The restriction of F to C has degree 9, so W=C∩X has length 9. It is a finite effective Cartier divisor on a smooth curve, hence Artinian Gorenstein in an affine chart containing W. Use a bounded hyperplane grid (at most nine bad linear factors) to choose such a chart. Compute A=H⁰(W,O), I=ker(A→H⁰(P,O)). The Frobenius pairing of A yields dim Ann_A(I)=dim A/I=5, so A/Ann_A(I) has length 4 and supplies the effective residual cycle. It is valid with multiple roots, including overlap at P. Factoring bounded finite algebras with their lengths produces support cycles. For a degree-five effective zero-cycle input not a single closed degree-five point, a support point of degree not divisible by 3 must have degree 1,2,4. A degree-two point gives a rational secant third point (or rational line). Degree-four effective cycle similarly gives a degree 1,2 or 4 support. Thus the entire descent is independent of a degree-five Pfaffian solver; compose with the already supplied degree-four compiler for a rational witness.

All ambient polynomial degrees and variable counts here are absolute constants, evaluation and syzygies are rational linear systems of fixed sizes, grid search is bounded as above, and the zero-dimensional coordinate algebra operations can use fixed-degree elimination or bounded Gröbner bases. For a bad q reject whenever the reconstructed quadrics and F fail finite length 9, containment of P, or residual length 4 (each checked by exact algebra); any accepted output is checked as an actual cycle on X. There is no qualitative unbounded point search.

## Small exact checks

440 six-point projective frames over F_101, with sixth points (1,a,b,c), 2≤a≤12, a<b≤14, b<c≤16, tested. For each: compute four quadrics by evaluation, two linear syzygies via the 20×16 matrix, and rank 3 of the coefficient span; every extracted form vanishes at seven sample parameter values of the explicit twisted cubic (degree-six restriction, hence identically). Zero failures. The proof above is characteristic-zero and does not depend on the finite census.

## Connections

- [Short-jet two-chart annihilator decoder](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/bsd-short-jet-two-chart-annihilator-decoder.md): the same distinction between a low-rank observer and actual named subscheme support. The cubic case extracts ideal directions rather than zeros of a single functional.
- [Principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c): use the marked spine before coarse spectral comparison.
- [Finite Vandermonde two-read extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): a full coefficient span recovers the original directions, not solely rank.
- [Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): induced named kernel/quotient, not just separate ranks.
The numerical 5→6→9→4 is a genuine degree-and-frame construction, not a claim of equivalence with tournament counts. Hadamard's 7→5 residual uses the same Artinian duality but different curve carrier. No uniform initial seed bound, smooth-minimal decision, or IΣ₁ proof follows.
