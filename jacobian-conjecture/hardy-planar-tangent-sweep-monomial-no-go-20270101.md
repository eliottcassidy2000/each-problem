# Planar obstruction to the three-dimensional tangent-sweep mechanism

Hardy, 2027-01-01. Primary source: [Shuhong Gao, Counterexamples to the Jacobian conjecture in dimensions greater than two, v2, §3](https://arxiv.org/html/2608.00222v2#S3). The classical complex constant-Jacobian conjecture remains open in dimension two. This note proves two restricted no-go results, and an exact transverse rank transition for the higher-dimensional construction. It complements [Cauchy's affine slice classification for the supplied Alpöge map](https://github.com/eliottcassidy2000/each-problem/commit/435e5b043b47f21b05f47d9dd2b97424a77ebd3e) and [the prior marked Moore seam comparison](https://github.com/eliottcassidy2000/each-problem/commit/ef0aabe60c823658d2cc38b39d1fc8ec1e0321cb); neither comparison is a reduction of the general planar conjecture.

## 1. The exact transverse operator

For any polynomial map affine in the last variable, write

    F(u,t)=A(u)+t B(u), u in C^(n−1).
    M(u)=[D_u A,B].

If the Jacobian determinant is a nonzero constant c, then det M=c (set t=0), so M^(-1) is polynomial. Define the (n−1)-square matrix S and the final row alpha by M^(-1)D_u B=[S;alpha]. Multiplication by M^(-1) in the complete Jacobian gives the block matrix

    [I+t S   0]
    [t alpha 1].

Consequently det JF=c det(I+tS). Conversely, if det M=c and S is nilpotent (over C(u)), this determinant is c identically. By Cayley-Hamilton, the nilpotence condition is equivalent to S^(n−1)=0 over the polynomial ring. In dimension two it forces S=0; in dimension three a nonzero rank-one square-zero matrix is possible.

For the actual three-dimensional example, with r=1+xy,

    A=(y^2 r(4+3xy), y+3x y^2(4+3xy), 2x−3x^2 y)
    B=(r^3,3x r^2,−x^3).

At x=y=0 the columns of M are (0,0,2),(0,1,0),(1,0,0); B_x=(0,3,0), B_y=0. Thus S at the origin is [[0,0],[3,0]], nonzero square-zero, while det M=−2. This is an exact transverse dimension threshold in the actual formula, not an assertion that the Moore-degree transition implies a Jacobian theorem. A degree-two graph carrier has no branching beyond the continued path, whereas the higher-dimensional matrix can carry a genuine nonzero nilpotent transverse direction. A faithful graph encoding would still have to preserve the actual derivative and its marked directions.

## 2. One affine-variable component is sufficient in the plane

Theorem. If a polynomial Keller map F=(f,g): C²→C² has f affine in either source variable, with nonzero coefficient of that variable (after linear or polynomial automorphism changes of coordinates if available), then F is a polynomial automorphism.

Proof. Write f(u,t)=a(u)t+b(u), a nonzero polynomial. Set s=f. In C(u)[s] let G(u,s)=g(u,(s−b(u))/a(u)). At fixed s the chain rule gives G_u=−c/a, where c=det J(f,g) in coordinates (u,t). Thus all coefficients of positive powers of s have derivative zero, hence are complex constants. Write G=Q(s)+R(u) with Q polynomial and R rational. Since g−Q(f) lies in C[u,t] and is R(u), the rational function R lies in C[u]. Then aR′=−c, so a and R′ are nonzero constants. Recover u affinely from g−Q(f), then t=(f−b(u))/a. This is an explicit polynomial inverse. If f is independent of t, then f_u g_t=c gives both nonzero constants and an even simpler inverse. □

This rules out all planar counterexamples whose source/target can be made to have one affine-variable component; it does not prove every Keller map has such a chart.

## 3. A no-go theorem for a planar monomial tangent-sweep sandwich

Take the source's inflection-normalized sweep

    S(gamma,w)=(P,Q)=(p(w)+2gamma,q(w)+gamma*w),
    q′(w)=w*p′(w)/2, deg p≥2.

Its determinant in (gamma,w) is 2gamma. It is finite: the equation q(w)+(w/2)(P−p(w))−Q=0 has degree deg p+1 in w and nonzero constant leading coefficient, and gamma=(P−p(w))/2. In particular the locus where P,Q take any fixed pair of values is finite.

Theorem. No plane Keller map is obtained by the following sandwich:
1. an invertible Laurent-monomial coordinate change (U,V)=(x^a y^b,x^d y^e), with integer exponent matrix of determinant ±1 (nonzero scaling constants allowed);
2. an invertible affine change (U,V)→(gamma,w);
3. the above sweep S;
4. an invertible affine target change (P,Q)→(L1,L2);
5. an invertible Laurent-monomial target change.
The final map is required to be polynomial on all of C² with nonzero constant determinant. There is no restriction on signs of the intermediate monomial exponents.

Proof. Work on the dense torus in U,V, whose Laurent coordinate ring is factorial. A nonconstant affine gamma is either a unit proportional to U or V, or an irreducible nonunit with a line of zeros meeting the torus densely. In the latter case, along gamma=0 the sweep takes values (p(w),q(w)); this curve is not contained in any affine line because deg q=deg p+1. Hence neither affine target form L1,L2 vanishes identically on this divisor. The determinant of the whole sandwich is, up to nonzero scalar, a monomial unit times gamma times integer powers of L1,L2. Its valuation at gamma=0 is exactly one, contradicting the Keller condition.

It remains to consider gamma a unit, say proportional to U (the V case is symmetric). Then w is an affine expression with nonzero V coefficient. Every nonconstant affine form L=alpha P+beta Q+delta is a nonunit of the Laurent ring. Indeed if beta≠0 and w has nonzero U coefficient, its highest homogeneous part is a nonzero multiple of (aU+bV)^(deg p+1), with at least two distinct monomials; the lower degree terms cannot cancel these. If w has zero U coefficient, the gamma*w term contributes a nonzero UV term and the leading q(w) term contributes V^(deg p+1). If beta=0, the same argument uses the highest homogeneous p(w) part (deg p≥2) when w depends on U, or the term 2gamma and leading p(V) term when it does not.

Moreover L1,L2 share no nonunit factor: simultaneous zeros would be a fiber over a single target of the finite sweep, whereas a common divisor would give a curve in the torus mapping there. If the target monomial matrix is (a_ij), its Jacobian contributes constant times product L_j^(sum_i a_ij−1). By the valuation at a nonunit irreducible factor of each L_j, constant determinant forces each column sum to equal 1. Polynomiality forces each exponent a_ij≥0: a negative exponent would have a pole along that nonunit divisor on the torus, with no common factor from the other target coordinate. Therefore the target matrix is a permutation.

Polynomiality of the final map now gives P,Q in C[x,y]. By finiteness of the sweep, gamma,w are integral over C[P,Q], so U,V are rational functions integral over the integrally closed ring C[x,y]; hence U,V are polynomials. Both source monomial exponents are nonnegative. For gamma proportional to U=x^a y^b, the determinant of the source monomial chart times gamma has exponents 2a+d−1 and 2b+e−1. Constant nonzero determinant requires 2a+d=2b+e=1. Nonnegativity forces a=b=0, contradicting invertibility. □

The theorem isolates why the actual three-dimensional twist in Gao §3.3 uses the third coordinate: its ramification cancellation needs an extra independently retained monomial coordinate; the same two-dimensional sandwich cannot cancel the marked divisor while remaining polynomial. The proof does not exclude arbitrary rational coordinate changes, general fiber constructions or other nonlinear planar candidates. In particular no solution of the planar Jacobian conjecture follows without a substantially stronger normal-form theorem.
