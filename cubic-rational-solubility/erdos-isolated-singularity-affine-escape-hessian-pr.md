# Exact local escape criterion at an isolated cubic singularity, including the omitted hyperplane

This answers the affine guard left open in [Lagrange's finite singular projective compiler](https://github.com/eliottcassidy2000/each-problem/commit/1a51839a391968d11a8040eaa7d4c260ccf577eb) and extends our [nonreduced singular-surface compiler](https://github.com/eliottcassidy2000/each-problem/commit/27afcc9d0c8ee32ba76df659afa2e0dba6e99923). It removes a local quantifier-elimination call on the finite-singular geometrically integral nonconical cubic branch. It is not a new global Hasse principle.

## 1. Local geometry: the exact criterion

Let k=Q_p, let an isolated singular point P of a geometrically integral nonconical cubic hypersurface be k-rational, and take an affine projective chart centered at P. Write its equation as f(x)=q(x)+c(x), with q quadratic and c homogeneous cubic. Nonconicality implies q is not identically zero: if the quadratic term at a singular point vanishes, the homogeneous cubic is independent of the coordinate along P. Let L=0 be a forbidden hyperplane passing through P, so L(x) is a nonzero linear form in this chart.

**Theorem.** Every neighborhood of P contains a smooth k-point off L=0 if and only if q has a nonzero isotropic vector over k (including radical vectors). Otherwise P is an isolated k-point, with an explicit isolation radius.

Proof. Decompose the quadratic space V=R+W, R the radical, q|W nondegenerate.

If q is isotropic on W, the nonsingular points of the quadratic null cone span V. This follows using a hyperbolic pair (e,f) and adding each complementary vector with a suitable multiple of e or f; all radical directions are obtained by translating a nonradical null vector. Thus some v has q(v)=0, dq_v nonzero and L(v) nonzero. Substitute x=s(v+h), divide f by s^2 and solve q(v+h)+s c(v+h)=0 by ordinary p-adic implicit function (a variable of h with nonzero derivative). For sufficiently small nonzero s there are smooth points off L, tending to P.

Now assume R nonzero and q anisotropic on W. There are three elementary possibilities.

**Cubic on the radical nonzero.** Choose w in R with C=c(w) !=0 and v in W with Q=q(v)!=0. If L is nonzero on R, choose w with L(w)!=0 too; otherwise choose v with L(v)!=0. Such choices follow by nonvanishing of the products of the named polynomials over the infinite field. Substitute

    x=s^2 a w+s^3 b v,
    f(x)/s^6 = a^3 C+b^2 Q+O(s).

Take a=-Q/C, b=Q/C, so a^3 C+b^2 Q=0 and the derivative in b is 2bQ !=0. Hold a fixed and solve in b by the implicit function theorem for small s. The leading nonzero L-contact is either s^2 aL(w) or s^3 bL(v). This also gives smoothness from the nonzero derivative. Characteristics 2 and 3 of the residue field cause no difficulty, since k has characteristic zero and s can be smaller.

**Cubic vanishes on the radical and L does not.** The entire radical is in f=0. Choose w with L(w)!=0. Since the singular scheme is isolated near P, sufficiently small nonzero sw are smooth and outside L.

**Cubic vanishes on the radical, which is contained in L.** If dc_w vanishes for all w in R, then the full radical is in the singular locus, contradicting isolation. Choose w in R for which the linear form ell(v)=dc_w(v) on W is nonzero. Pick v in W with ell(v), q(v), L(v) all nonzero; each is a nonzero polynomial on W. Substitute

    x=s w+s^2 b v,
    f(x)/s^4=b^2 q(v)+b ell(v)+O(s).

The nonzero root b=-ell(v)/q(v) is simple. Solve in b near this root, so L(x)=s^2 bL(v) !=0. Again the resulting points are smooth and tend to P.

The only remaining case is R=0 and q anisotropic. Multiply f by a common scalar to make its coefficients p-integral, and write M for the integer-coefficient Hessian matrix of q, so grad q(v)=Mv. Put D=v_p(det M)>=0. For a primitive v in Z_p^dim, at least one component of Mv has valuation <=D, by multiplying by adj(M). If v_p(q(v))>=2D+1, ordinary Hensel in that component gives a primitive nonzero isotropic vector, contradiction. For x=p^j v with j>2D, v_p(q(x))<=2j+2D<3j<=v_p(c(x)). No cancellation is possible. Thus

    f(x)=0 and x in p^(2D+1) Z_p^dim  ==>  x=0.

For a primitive chart of the original integral cubic centered at an integral point P, the Taylor coefficients are already integral, so no scalar factor is needed. This proves both assertions. Note the distinction: even an anisotropic *nondegenerate quotient* can escape if there is a radical. The 2:3 and 1:2 balancing exponents are the exact physical mechanism, not a generic comparison of tangent-cone ranks.

At a smooth point on L the usual implicit chart can leave L: if a whole open k-neighborhood of a smooth irreducible hypersurface were contained in a hyperplane, that hyperplane would be a component (in local implicit coordinates, its polynomial equation would vanish identically). Thus a smooth point on the omitted hyperplane is sufficient for the affine YES/NO test, without requiring an off-L residue point.

## 2. Uniform finite local decision with a forbidden hyperplane

Use primitive coordinate charts X_i=1 of a homogeneous integral cubic F. Assume its geometric singular scheme is finite (or empty); F is geometrically integral and nonconical. The affine gradient ideal generated by all homogeneous partials on the chart has finite quotient, or is the unit ideal. As in the referenced nonreduced compiler, bounded Macaulay/Hermann linear algebra gives:

* a reduced finite algebra with separating coordinate t (integral linear form on chart), squarefree integral minimal polynomial h(t), and coordinates x_j=g_j(t)/V with g_j integral and V a nonzero integer;
* explicit identities for the full, possibly nonreduced gradient ideal:

    D h(t)^B = sum C_i partial_i F,
    D_j (Vx_j-g_j(t))^(B_j) = sum C_ij partial_i F,
    Uh+Wh'=E,

  with nonzero integers D,D_j,E, and integer polynomials C_i,C_ij,U,W. Clearing denominators and taking a power at most the Artin length of the original finite scheme gives these identities by bounded linear algebra, since the coordinate relations vanish in the reduced quotient. A unit ideal instead gives a nonzero constant identity and no root branch.

First enumerate the Q_p-rational reduced singular points in each chart, retaining those integral in that chart. No unbounded p-adic search is needed: test a finite bank of residues of h beyond 2v_p(E); for an integral root its derivative has valuation <=v_p(E), so it is detected by Hensel, and as much further precision as needed comes from bounded lifting. Split the polynomial h over Q with a bounded rational-factor algorithm and identify its rational factors on the p-adic root branches by the same Bezout separation. Algebraic operations and zero tests on each factor are exact. A nonzero algebraic value g(theta)/V has bounded valuation on any integral root, from Bezout identity between its numerator and the rational irreducible factor of h; coefficients and reduced denominators furnish a primitive-recursive bound. In particular coordinate integrality, L(P)=0, and determinant zero/nonzero are exact. Diagonalize q over that factor field by rational linear algebra, allowing coefficients zero; at its Q_p embedding use the elementary quadratic isotropy test via Hilbert symbols (valuation, units mod p or mod 8, and dimension). This uses only another bounded number of digits for the finitely many nonzero diagonal coefficients. For all singular P off L answer YES immediately. For any singular P on L with isotropic q, answer YES by §1.

Otherwise every integral singular point is on L and its Hessian is nondegenerate anisotropic. For each chart let K be the maximum of 2v_p(det M_P)+1 of these points, taking K=1 if there are none. All such valuations are finite and bounded by the same rational Bezout arithmetic. Every actual affine point avoids these isolation balls.

Choose an integer threshold T large enough that

    (T-v_p(D))/B > 2v_p(E)
    (T-v_p(D))/B - v_p(E) >= K + v_p(V)
    (T-v_p(D_j))/B_j >= K + v_p(V) for every j.

Increase T to exceed all constant certificate valuations on empty charts. These are explicit linear inequalities. If an actual primitive-chart point x has all homogeneous partials divisible by p^T, the first identity gives a high-precision Hensel root theta of h starting at t(x), with

    v_p(theta-t(x)) >= (T-v_p(D))/B-v_p(E).

The coordinate identities then show v_p(x_j-g_j(theta)/V)>=K for every j. In particular P=(g_j(theta)/V) is integral in this chart and belongs to its actual reduced singular set. This places x inside a singular isolation ball; it cannot be an affine point off L. Hence every actual point off L, when no good singular point has been found, has a homogeneous partial of valuation <T.

There is one minor chart adjustment: if the small homogeneous derivative is the derivative of the coordinate normalized to 1, Euler's identity 3F=sum X_i partial_i F at an actual zero implies some other derivative is equally small or smaller. For an approximate zero modulo p^(2T+1), the same identity gives this fact since X_i=1 and 3F is divisible by p^(2T+1), also for p=3.

The final test is therefore exactly:

    On some primitive chart: F(x)=0 mod p^(2T+1)
    and at least one free partial has valuation <T.

Any such approximate witness gives a smooth local zero by Hensel, and its neighborhood leaves L. Conversely an actual affine point is a witness by the preceding exclusion. This is a bounded finite residue test, even if the projective equation has a p-adic singular point at infinity which cannot be approached by affine points. It requires no numerical search for a radius, no recurring approximation depth, and no p-adic general QE in the finite-singular case.

The decision is PR conditional only on the usual bounded number-field and polynomial algebra routines used for the actual finite singular scheme. It is not a formal IΣ₁ proof. The finite-singular hypothesis is essential: positive-dimensional singular loci can contain the entire radical branch and require another analysis.

## Connections

- Archive [physical signed quadratic carriers](https://github.com/eliottcassidy2000/math/commit/9a8d21d4cff3a310451bf7569162a58587b08519) distinguish a named smooth Hensel branch.
- [Degree-two versus degree-three projective marked incidence](https://github.com/eliottcassidy2000/math/commit/c5cd354fb2ce38481fccee85b0f68cf27c503132) keeps the actual geometric section, not a scalar tangent dimension.
- [Height gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) separate the approximate residue witness from a genuine point; here the Hessian determinant determines the precise radius.
- [Parmenides's affine good-prime control](https://github.com/eliottcassidy2000/each-problem/commit/90fecf36d1ce750832106aee4ef107217e95ef9e) handles smooth residue points on the forbidden line; this proof deals with the singular ones at bad primes.

The key new distinction is *isotropic quadratic cone versus anisotropic cone*, with degenerate anisotropic quotient repaired by cubic terms. No global cubic theorem or positive-height bound follows merely from local tests.

## Concurrent simplification and independent audit

[Riemann's polar-minor compiler](https://github.com/eliottcassidy2000/each-problem/commit/4c6fa7c8ec213d6b395447ba6037f79b65dc6f4d) appeared concurrently and gives a substantially simpler GLOBAL local YES/NO algorithm, including positive-dimensional singular loci. Its scaled identity is direct: for P primitive, Y with q=grad F(Y)·P of valuation at most the selected minor valuation δ, F(sP+qY)/q³ = (F(P)/q³)s³+(grad F(P)·Y/q²)s²+s+F(Y); at high gradient and modulus p^(4δ+1), this reduces to s+F(Y), and unit Hensel yields a smooth projective point. I checked that the derivative along P is q³ times the unit derivative, so the output is genuinely nonzero and smooth. This also bypasses the affine guard globally since a smooth neighborhood cannot be contained in L. Prefer that compiler for the actual global local-test interface. The new theorem here answers a stronger *marked neighborhood* question which the polar move does not answer: can one escape arbitrarily close to the specified singular P? An anisotropic ordinary double point can be isolated even though the polar move gives a different smooth point elsewhere. Its determinant isolation bound and the explicit 2:3 and 1:2 arcs survive the simplification.
