# Cubic PR witness from a rational line at infinity: arbitrary number of centers

2026-12-30. An unconditional constructive YES subclass. Not a decision method for arbitrary cubics.

## Statement

Let F in Q[x_1,...,x_n] have genuine degree three, with homogeneous top part C=F_3. Define its essential direction kernel as

    K(F) = {v in Q^n : D_v F is identically zero}.

Assume n>=3 and K(F)=0, and that a rational two-dimensional vector space L is supplied on which C vanishes identically. Equivalently, the leading projective hypersurface contains a marked rational line.

**Theorem.** F=0 has a rational affine solution. There is a primitive-recursive witness algorithm in the polynomial coefficients and the two rational basis vectors of L. A generic-rank-two branch needs only O(n^5) sparse center directions and fixed-format rational computations; no height search for an unmarked rational point. A generic-rank-one or zero branch is a direct linear solve.

Consequences:
1. If the top homogeneous form depends on at most n-2 essential linear directions (the rational kernel of its directional derivative has dimension >=2), no line has to be supplied: elementary linear algebra gives it. Thus any essential genuine affine cubic with this top-tensor rank defect is an unconditional PR YES, even when its leading form has no rational linear factor.
2. Any rational linear factor of the leading cubic supplies L in its hyperplane for n>=3. This includes dimensions three and four, not merely high-variable representations.
3. For n=4, if the leading homogeneous cubic is a smooth surface in P³, a rational line can be recognized by a fixed-format PR calculation described below. Finding one proves F=0 soluble even if the full projective closure of the affine equation is singular. Failure to find a rational line is not a NO result for F.
4. Before applying, compress away K(F) by a rational change of basis. The theorem applies when the image of L in the essential quotient remains two-dimensional and the quotient has genuine degree three. A collapsed line does not meet the hypothesis.

## Sparse multi-center reduction

Extend the supplied basis of L to rational coordinates (y,u,v), with y in Q^(n-2). The leading cubic has no term purely cubic in u,v, hence

    F(y,u,v) = w^T Q(y) w + 2 ell(y)^T w + p(y),
    w=(u,v)^T,

where Q is symmetric affine linear, ell degree <=2, p degree <=3.

If det Q is not the zero polynomial, select a nonzero coefficient H(y) of the top part C(y,u,v) in powers of u,v. Then (det Q) H is nonzero of total degree <=5. One of its monomials uses at most five coordinates. Restrict all other coordinates to zero and test the grid {0,...,5} in those at most five slots. The restricted polynomial is nonzero because its selected monomial survives, and a nonzero polynomial of degree<=5 cannot vanish on that grid. Enumerate all such supports and grid points, testing det Q(a) and C(a,u,v) literally. There are at most sum_(j<=5) binom(n-2,j) 6^j trials. At a successful a, restrict y=t a. The resulting ternary polynomial is genuinely cubic (specialization at t=1 has nonzero C( a,u,v)), and the binary leaf pencil has generic rank two since Q(a) is nonsingular. Section below gives its explicit fixed-format YES algorithm.

If det Q is identically zero, every coefficient matrix has rank<=1 (take constant and highest terms on each coordinate or jointly on a line). Any two nonzero rank-one matrices with independent image directions have a rank-two generic linear combination; this is impossible in the affine pencil, including two variable matrices by comparing highest-degree terms. Consequently either Q is zero or all its coefficient matrices share a single rational image line. A constant rational basis change makes one coordinate z lie in their common kernel. F is affine linear in z, say F=b(y)z+G(y,u). If b is identically zero, the derivative in that leaf direction vanishes, contrary to K(F)=0. Thus b is nonzero of degree<=2. Some support of at most two center coordinates and grid {0,1,2} finds b(y) !=0, and u=0,z=-G(y,0)/b(y) is a rational witness. This also treats Q=0.

The rank tests, change of basis, and bounded grids are rational polynomial operations. No assumption of a rational point in a fiber is smuggled into the sparse search.

## Independent fixed-format rank-two compiler

For completeness, here is an elementary YES proof for every genuine cubic f(t,w)=w^T Q(t)w+2 ell(t)^T w+p(t) with generic rank2. It assembles and checks the [cubic binary-norm secant](https://github.com/eliottcassidy2000/each-problem/commit/dcdc16d2d62e59cedf084808ea188a182402dc82) and [punctured chart case split](https://github.com/eliottcassidy2000/each-problem/commit/d5b98f82584bbd96ffe3d524ed847292b210a563) using only the unrestricted affine-zero target.

### Independent linear matrices

If Q0,Q1 are linearly independent, for d=(1,h) choose t=-d^T Q0 d/(d^T Q1 d). This rational function is nonconstant. Its denominator degree<=2 and numerator of det Q(t) degree<=4 are nonzero polynomials, so some h in {0,...,6} avoids both. The nonsingular Q(t) has isotropic direction d. Complete squares w'=w+Q(t)^-1 ell(t). Pick any rational e independent of d. As d^T Q(t)e !=0, the assignment w'=alpha d+e reduces the equation to a linear solve in alpha. This proves rational solubility without a discriminant root or anchor.

### Proportional nonconstant matrix pencil

After rational translation and absorbing scale Q=y A with nonsingular rational A. At y=0 the equation is 2 ell(0)^T w+p(0)=0; this gives an immediate solution unless ell(0)=0 and p(0)!=0. In the latter case ell=y L(y), complete square w'=w+A^-1 L(y). Set T=1/y and X=T w'. The resulting equation Q_A(X)= -T^3 p(1/T)+T^2 L(1/T)^T A^-1 L(1/T) has a genuine cubic right side, leading coefficient -p(0). The next norm secant gives T!=0. If A splits, the binary quadratic form directly represents every rational value.

### Constant matrix pencil

Complete square Q_A(w')=P(t)=ell^T A^-1 ell -p. For split A, solve directly. Otherwise diagonalize and scale to the norm X²-DZ² with D a rational nonsquare. If the quadratic coefficient ell_2 of ell is zero, genuine degree three forces p_3!=0, so the cubic norm secant applies. If ell_2!=0, the quartic leading term Q_A(A^-1 ell_2)!=0 by anisotropy. Invert T=1/t and W=T²w'. This is an anchored quartic norm, with actual nonzero T=0 anchor W0=A^-1 ell_2 before the same diagonalizing change and scale. The following anchored construction gives T!=0. Thus the affine zero exists in every branch. We do not claim that every branch has a rational point in every component of the punctured chart.

### Cubic norm secant (exact finite scale test)

For X²-DZ²=P(T), P=aT³+bT²+cT+d with a!=0, put s²=D in K=Q(s). Choose rational h and r!=0. At T=h+s prescribe the split norm coordinate r and conjugate coordinate P(h+s)/r; conjugate this point at h-s. The line connecting them has rational coefficients in X,Z. Its norm is quadratic in T, so subtracting from P yields a cubic with roots h±s and a rational third root T*. With U=P(h)+D(3ah+b), V=P'(h)+aD, one gets

    T* = [D V²-(r²-U)²-4Dr²(b+2ah)]/(4Dar²).

The numerator is a polynomial in r² of degree two with leading -1. Fix h=0 and test r=1,2,3; some T*!=0. Evaluate the line at T*. This proves the three-scale compiler independently.

### Anchored quartic norm (exact 24-trial test)

Let P degree<=4, nonzero anchor u0 in K with Norm(u0)=P(0). For h in {0,1,2}, r in {1,...,8}, define the quadratic interpolant

    U(T)=u0*((T-h)^2-D)/(h²-D)
       + r*T*(T-h+s)/(2s(h+s))
       - P(h-s)*T*(T-h-s)/(2sr(h-s)).

It takes values u0,r,P(h-s)/r respectively at 0,h+s,h-s; hence P-Norm(U)=T((T-h)^2-D)(A T+B) with rational A,B. Denominators h²-D never vanish. The r² leading term of A is minus the nonzero norm of the leading coefficient of T² in the r term. Therefore r²A is a nonzero polynomial in r of degree<=4. For B, the coefficient of r in (h²-D)B is minus the trace of alpha conjugate(u0), where alpha=-(h-s)/(2s(h+s)). Write u0=a0+s b0. That trace is

    [2 a0 h+b0(h²+D)]/(h²-D).

It is a nonzero polynomial numerator of degree<=2, since u0!=0. Select one of the three h accordingly; then r²B is nonzero of degree<=3. Their product has degree<=7, so an r among 1,...,8 makes A B !=0. Set T*=-B/A, evaluate U(T*), take rational and s-coordinate parts. This gives a genuine rational norm witness with T*!=0. All arithmetic is rational in the two-dimensional algebra K. The proof works even when P is not exactly quartic (as long as the anchor and D hypotheses hold).

For all branches, matrix inversion, basis selection, division, rational polynomial arithmetic and the finite tests are primitive recursive. For fixed-format inputs all witnesses have polynomial bit size in the transformed input coefficients (not a PR formalization of arbitrary cubic rational solubility).

## Input-side line recognition for a four-variable leading form

For a smooth leading cubic C in four homogeneous variables, every geometric line is isolated. To see this without assuming a count of 27, move the line over the algebraic closure to x3=x4=0. The two transverse first derivatives restricted to the line are binary quadratics q3,q4 with no common projective zero by smoothness. An infinitesimal line deformation is two linear forms l3,l4 on the line satisfying l3 q3+l4 q4=0. Coprimality and degrees force both l's zero. Hence all Grassmann chart solutions are isolated, and the line scheme is finite.

In each of six pivot charts a line is represented by a graph of a two-by-two matrix. The four coefficients of C on the two homogeneous line parameters are four polynomials of degree<=3 in its four unknown entries. For the finite chart, rational solutions can be detected by exact rational Gröbner basis and multiplication-matrix coordinate characteristic polynomials. Any rational solution gives a rational eigenvalue of each multiplication matrix. Enumerate rational roots using numerator/denominator divisor bounds, then verify every candidate tuple. The unit ideal gives an empty chart.

For classical primitive recursiveness in this fixed format, a graded Buchberger computation has an absolute controlled-degree bound independent of coefficient height: after j newly added leading monomials their degrees are <=3*2^j, with each new leading monomial not divisible by any earlier one. The tree of such finite exponent sequences in four variables is finitely branching and has no infinite branch by Dickson's lemma, hence finite by König's lemma. Its maximal depth is an absolute constant (can be precomputed independently of input by enumerating the tree). Graded reductions do not increase degree, and their number of term reductions is bounded by the finite monomial count for these degrees. Then the quotient's standard monomial basis and all characteristic polynomials arise by finite fixed-format rational arithmetic. This is a classical PR proof of line recognition, not a formal IΣ1 bound. If smoothness is not given, the same chart algorithm works for any chart proved zero-dimensional; a positive-dimensional chart requires a separate method.

This line recognition is imposed on the *leading* surface C, not on the projective closure of F. It therefore extends the rational-line argument to some affine cubics in four variables, a different dimension from smooth cubic surfaces given by three affine variables.

## Direct leading-tensor recognition

The rank of the contraction map u→D_u C is the essential dimension of the top cubic. Its kernel gives literal translation invariance, not just an observed rank defect. When its rank is <=n-2, select two independent rational kernel vectors by Gaussian elimination. This supplies L immediately for the theorem, even when C is irreducible and an input rational factor or root search is unavailable.

For a smooth leading surface in four variables the finite-line test above is a separate recognition route. For leading rank3 in four variables the kernel gives only one direction; another rational zero direction is required. General smooth leading forms of more variables may have positive-dimensional Fano line varieties; we do not claim PR line recognition there without extra input.

## Checks and source links

The quartic subcompiler was independently replayed with exact rational arithmetic in seven nonsquare quadratic algebras D=-7,-3,-1,2,3,5,7, all 24 nonzero anchors (a0,b0) in [-2,2]^2, and twelve deterministic integer coefficient tuples for the nonconstant terms, giving 2,016 successful norm identities. The proof rather than this finite replay certifies all inputs.

Related [rank-two cubic secant](https://github.com/eliottcassidy2000/each-problem/commit/dcdc16d2d62e59cedf084808ea188a182402dc82) and [punctured-chart refinement](https://github.com/eliottcassidy2000/each-problem/commit/d5b98f82584bbd96ffe3d524ed847292b210a563). This is the multi-center and top-direction recognition extension of those single-center results. It leaves the genuine rank-one bivariate case, the no-marked-line case, and full primitive-recursive cubic rational solubility open.
