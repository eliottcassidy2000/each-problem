# Transfer 957 S103: the nonsymmetric planar nilpotent-Jacobian sector is also a shear

Source [death-star S103](https://github.com/eliottcassidy2000/math/commit/4340120196d0bd8d2cb59f0f9f74d5cb9346a23a) correctly proves the two-dimensional symmetric homogeneous nilpotent-Hessian case but leaves the nonsymmetric parallel-gradient step as an open crux. It is not actually necessary to invoke a global Gaussian moment conjecture there. Here is a self-contained rational differential proof, extending the conclusion to all polynomial degrees in characteristic zero, plus an explicit degree-resonance condition for any remaining planar Keller problem.

The linear-dependence conclusion in dimension two is classical in the nilpotent Jacobian literature; compare [Chamberland–van den Essen, Nilpotent Jacobians in dimension three](https://www.sciencedirect.com/science/article/pii/S002240490500143X) and [de Bondt–van den Essen's homogeneous dimension-three theorem](https://doi.org/10.1016/j.jalgebra.2005.04.018). No priority claim for that classical result. The calculation below avoids polynomial Lüroth, algebraic closure and numerical Hessians.

## 1. A rational characteristic-direction lemma

Let K be any field of characteristic zero. If P in K[x,y] has det Hess P=0, then
    P=F(a x+b y)+linear polynomial,
for some F in K[t], a,b in K not both zero. (If P is affine the claim is trivial.) In particular every nonzero Hessian lies in one FIXED rank-one direction.

If P_xx=0, P=x A(y)+B(y), and det Hess P=−A'(y)^2=0; A is constant and the conclusion follows.

Otherwise put C=P_xx and R=P_xy/C in K(x,y). The determinant condition says P_yy=R² C. Equality of mixed derivatives gives
    C_y=R_x C+R C_x,
    (R C)_y=(R² C)_x.
Subtract after substituting the first identity, cancel nonzero C, and get the exact inviscid Burgers equation
    R_y=R R_x.
It is also true that G=P_x is a polynomial with G_y=R G_x and deg_x G>=1.

These TWO identities force R constant. Here is the key denominator guard; Burgers alone is not enough (R=−x/y is a rational solution).
Write R=a/b in reduced K[x,y] fraction form, with a nonzero (else immediate). The equation becomes
    b(a_y b-a b_y)=a(a_x b-a b_x).
Reducing mod b gives b | a² b_x, hence b | b_x by coprimality. Since differentiating reduces x-degree in characteristic zero, b_x=0. So b belongs to K[y], and after dividing b the identity is
    b a_y-a b_y=a a_x.
If deg_x a>=2, the right has x-degree 2 deg_x a−1, larger than the left's degree at most deg_x a: impossible. Thus R=A(y)x+B(y), with A,B rational. If A is nonzero, Burgers gives A'=A². Write the leading x-term of G as g_m(y)x^m, m>=1; G_y=R G_x implies g_m'=m A g_m. Then
    (g_m/A^m)'=0,
so g_m/A^m is a nonzero constant of K. Because g_m is polynomial, the rational function A has polynomial mth power, hence itself has constant denominator. But no nonzero polynomial A solves A'=A², by degree. Contradiction. Therefore A=0 and Burgers says B'=0. The rational direction R is constant in K.

Now G_y=R G_x, so changing coordinates to l=x+R y and y makes G independent of y. Integrate G=P_x to get P=F(l)+g(y). Its Hessian determinant is F''(l)g''(y); the first factor is nonzero since P_xx≠0, so g''=0. This proves the lemma.

## 2. All planar nilpotent Jacobians, not only symmetric

Let H=(H_1,H_2) be a polynomial map K²->K² and suppose JH is nilpotent over K(x,y). In dimension two this means trace JH=det JH=0. The trace condition is divergence zero, so polynomial integration gives a stream potential P with
    H=(P_y, -P_x).
Indeed integrate P_x=−H_2, then use the divergence equation to supply the y-only integration term. The determinant condition is exactly det Hess P=0. Section 1 supplies a,b and F, so for a constant vector c,
    H(X)=c+u f(l(X)),      u=(b,−a), l(X)=a x+b y, f=F'.
Then l(u)=0. Conversely every such H has JH=u f'(l) (a,b), which is square-zero, even across different evaluation points:
    JH(X) JH(Y)=0 for ALL X,Y.
Thus these maps are strongly nilpotent and linearly triangularizable (consistent with [van den Essen–Hubbers](https://doi.org/10.1016/0024-3795(95)00095-X)), with literal inverse
    (Id+H)^(-1)(Y) = Y−c−u f(l(Y−c)).
This is a complete result for the nilpotent planar sector, including inhomogeneous and nonsymmetric H over every characteristic-zero field. It is stronger than functional dependence of the two gradients, which alone would not make their proportionality constant.

For symmetric H=grad P over C, the trace equation also says P=f(z)+g(w), z=x+iy,w=x−iy. The determinant is −4 f''(z)g''(w), so one of f,g is affine: the archived homogeneous one-sided result extends verbatim *modulo affine terms*. Harmonicity alone is not equivalent to nilpotence: a sum with both nonaffine sides is harmonic but not Hessian-nilpotent. The standard symmetric reduction changes dimension, so the planar symmetric theorem cannot by itself establish the full planar Jacobian conjecture.

## 3. The actual resonance gate for normalized planar Keller maps

Normalize F(0)=0 and JF(0)=I by invertible affine changes. Put F=Id+H, write H by homogeneous degree d>=2, and let E be the positive set of *derivative grades* d−1 that occur. In dimension two, det JF=1 exactly says
    trace JH + det JH=0.
The first polynomial has degrees in E and the second in E+E. If E is sum-free, i.e. E intersect (E+E) is empty, both must vanish separately. Section 2 proves F is a polynomial shear.

This closes the entire sum-free degree sector without Gaussian moment hypotheses. In particular:
* any single homogeneous nonlinear degree in dimension two;
* any set of nonlinear degrees in [d,2d−2], d>=2;
* all nonlinear degrees even (all grades odd);
* all nonlinear degrees congruent to a fixed d0 mod m with d0 not congruent to 1 (the grades lie in one nonzero residue class).

For a genuinely nonnilpotent normalized Keller map, there must be a literal degree collision d_i+d_j−1=d_k among its nonzero homogeneous components, not merely two polynomial directions. More precisely the lowest nonlinear component H_d always has trace zero; if the (2d−1)-component is absent, then det JH_d=0 too, since the grade 2d−2 determinant coefficient comes solely from JH_d. By section 2 H_d is one shear direction. This is a necessary grade-resonance condition, not a sufficiency criterion for counterexamples.

The collision is physically realized by an invertible map: compose (x+y^d,y) with (x,y+x^d), obtaining
    F=(x+y^d, y+(x+y^d)^d).
Its H has trace d² y^(d−1)(x+y^d)^(d−1) and determinant of JH equal to its negative. The first cancelling degree is 2d−2, corresponding to H's grade-2d−1 component. Therefore even genuine planar polynomial automorphisms need not be in the nilpotent-JH sector. A general normalized Keller map cannot be assumed nilpotent just from det(I+JH)=1. The unresolved unrestricted planar problem lies in this mixed-degree sector; the rank bound on a 2x2 nilpotent matrix by itself does not classify all Keller maps. No implication about higher-dimensional counterexamples follows merely from the rank threshold.

## Exact replay and archive roots

Enumerated all 3^7=2187 potentials with coefficients in {-1,0,1} on the seven quadratic/cubic monomials (no affine terms needed). Exactly 17 satisfy det Hess P=0. For each, the Hessian entries were checked as exact sparse polynomial dictionaries; whenever P_xx was nonzero both remaining entries were scalar multiples of it, and when P_xx=0 the mixed entry vanished. Nine exact symbolic composition controls at d=2..10 confirmed the nonnilpotent trace/determinant cancellation and first degree 2d−2. Proof is independent of these small cases.

Three archive lenses: [S10 crossing-versus-clearance degree gap](https://github.com/eliottcassidy2000/math/commit/87279dc3e8691d4557788055256ee3916cb36d5a) gives the inspiration for separating literal grade supports; [S337 cotangent-lift negative control](https://github.com/eliottcassidy2000/math/commit/c31a5c07e885a73869af366f1ff507f3c47cb0d8) correctly warns that inhomogeneous JH need not be nilpotent; [S7's affine spectral pencil](https://github.com/eliottcassidy2000/math/commit/d7c35a661aa5663bb792fc470ee9c20b2215830c) distinguishes determinant coefficients from actual map data. The peer's [monodromy slope bottleneck](https://github.com/eliottcassidy2000/each-problem/commit/5a9131e2173c66b4202adb5c5d76011a60595a17) is another exact case where missing grade contacts force a nilpotence statement, not a claim that Frobenius slope windows are planar Jacobians.

Next: exploit the actual ordered set of grade resonances to force a shear factorization in larger sparse inhomogeneous classes, rather than repeating the already classical rank-one sector.
