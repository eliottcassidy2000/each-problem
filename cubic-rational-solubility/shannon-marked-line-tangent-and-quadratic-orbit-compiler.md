# Bounded cubic witness from a marked rational line or quadratic line orbit

Scope: smooth cubic surface over Q, or supplied rational line lying in the smooth locus of a cubic hypersurface of arbitrary ambient dimension (for the first construction). This does not assume BSD, rank or a point off the marked line. Inspired by [the leading-smooth-line gate](https://github.com/eliottcassidy2000/each-problem/commit/a031085f839606e93cacf136557912203b99ba11), [peer dominant pencil](https://github.com/eliottcassidy2000/each-problem/commit/a18f4f8b1c0ddda565f0a193b1f88f94661c7ce9), and the question about quadratic line orbits. These are explicit conditional-on-marked-line compilers, not a new theorem about existence of rational lines on arbitrary cubics.

## 1. Smooth projective line: five-site tangent compiler

Let X={F=0} in P^n, n>=3, F homogeneous degree 3 over Q, smooth along a supplied rational line L. If L is not in the excluded affine hyperplane, a rational point on it outside that hyperplane follows by a two-point linear test. Otherwise choose rational coordinates x,y,z_1,...,z_(n-1) with L:z=0 and excluded hyperplane w=z_w=0. Then
    F(x,y,z)=sum_j z_j G_j(x,y)+terms at least quadratic in z.
The binary quadratics G_j have no common geometric zero because X is smooth along L. The projective map [x:y] -> [G_j] is nonconstant: otherwise the quadratics would all be proportional and have a common root. At least one G_j for j != w is nonzero (same argument). Fix such a j; nonconstancy implies there is i != j with
    M_ij(t)=G_j(1,t) dG_i(1,t)/dt - G_i(1,t) dG_j(1,t)/dt
not identically zero. Its degree is <=2 because the cubic terms cancel. The product G_j M_ij has degree <=4. Choose h in {0,1,2,3,4} avoiding its zeros.

At P=(1,h,0), normal vectors Z_v=G_j e_v-G_v e_j (v!=j, G evaluated at h) form a basis of the kernel of G. Z_w has nonzero w coordinate; G'·Z_i=M_ij!=0. If G'·Z_w is nonzero take Z=Z_w, otherwise take Z=Z_w+Z_i. Then G·Z=0, G'·Z!=0, Z_w-coordinate nonzero. Let V=(0,b,Z). Write
    F(sP+tV)=s²t L_P(V)+st² Q_P(V)+t³F(V).
L_P(V)=G·Z=0. The coefficient Q_P(V) has affine-linear dependence on b with slope G'·Z!=0: this follows directly from the displayed expansion in z. At least one b=0,1 gives Q_P(V)!=0. Now
    R=F(V)P-Q_P(V)V
satisfies F(R)=0, with w(R)=-Q_P(V) w(V)!=0. The case F(V)=0 is allowed. This is a five-h test and two final linear choices, plus rational arithmetic independent of coefficient height. It needs smoothness only on the actual projective line, not on the whole leading cubic hypersurface or a checked genus-one rank.

For integral input and supplied rational line, extend the line basis by rational Gaussian elimination, choose excluded w as one transverse covector, and use the above rational operations. Every intermediate height is bounded by a fixed power of coefficient and basis heights for fixed n (and is primitive-recursively bounded uniformly in n). No algebraic factorization or open curve theorem is needed for witness extraction.

## 2. Dominant avoidance map from that line

Assume X is geometrically integral. In the same coordinates let h,b and a_v (v!=j) vary, let Z=sum_v a_v (G_j e_v-G_v e_j), and use the same R formula. Each coordinate of Z has total degree <=3 in parameters, F(V) has degree <=9, Q_P(V) <=7, R <=10. For generic h the tangent hyperplane has equation G(h)·z=0. For each such h the line-through-P parametrization covers an (n-2)-dimensional constructible subset of the tangent hyperplane section: nonzero Q_P makes the generic third point distinct, and the inverse direction is the line from P to R (directions modulo scaling have dimension n-2). The image is not supported in a hyperplane G(h')·z=0 for a different nonproportional normal G(h'): choose Z in ker G(h) avoiding ker G(h'), and choose b outside Q=0. Since the rational parameter space is irreducible, if its image closure had dimension <=n-2 it would have to coincide with each of these fixed-h closures and lie in every tangent hyperplane, a contradiction. Hence it is dense in X.

For any homogeneous degree-d wall W not vanishing identically on X, W(R) w(R) is a nonzero polynomial of degree <=10d+10. Testing every parameter on {0,...,10d+10} provably finds a point outside both walls. Here "wall" can be any hypersurface defined over Q; for a proper closed union choose a nonzero defining equation. This is a primitive-recursive finite search, not a claim the domain is a birational chart.

## 3. A quadratic conjugate pair of skew lines on a smooth cubic surface

Let K=Q(sqrt D), D nonsquare, and let L,Lbar be distinct conjugate lines on a smooth cubic surface X in P³. If they meet, their span is a Q-plane: its plane cubic factors by the two conjugate linear equations, with residual Q-linear factor. (A smooth cubic surface cannot contain a plane.) The residual line is rational; apply sections 1–2 if it lies in the excluded plane. To also avoid any proper wall when the line is not at infinity, choose a hyperplane containing it as temporary excluded plane, then section 2 gives a dense chart and the original wall can be included in W.

If they are skew, choose a K-basis U,V of L and put P=U+(a+b sqrt D)V, for rational parameters a,b. Define rational vectors
    M=(P+Pbar)/2, N=(P-Pbar)/(2 sqrt D).
The cubic on their secant has two conjugate zeroes, so
    F(s M+t N)=(t²-D s²)(alpha s+beta t),
with alpha=-F(M)/D and beta=F(N). Thus the residual point is represented by
    R=D F(N)M+F(M)N.
Its coordinates are polynomials of degree <=4 in a,b.

Dominance: over the algebraic closure the pair parameters on L and Lbar are independent (the map (a,b)->(a+b sqrt D,a-b sqrt D) is invertible). Two skew lines have complementary two-dimensional vector spaces, so a point outside them determines its unique joining secant by decomposition. On the generic joining line, F(sP+tP')=st(A s+B t). Neither mixed coefficient vanishes identically: e.g. A identically zero would force the tangent hyperplane at any smooth P on L to contain both L and Lbar, impossible since they span P³. Therefore the generic residual is outside both lines, and its image determines the generic pair. The image has dimension two and is dense in X. This also excludes the identically-zero residual issue on a nonempty open domain. All constructions descend over Q.

For any degree-d wall W on X and excluded hyperplane w, the polynomial W(R)w(R) is nonzero, degree <=4(d+1). Test (a,b) in {0,...,4d+4}², at most (4d+5)² trials, obtaining a rational point off both walls. For plain affine witness the bound is 25 tests. Inputs are a marked quadratic orbit plus cubic equation, and the arithmetic operations are bounded and PR; no assertion that every cubic surface has such a line orbit. This completes a genuine new marked arithmetic gate (degree-two orbit may have no rational individual line). General cubic rational-solubility still needs a way to recognize or replace missing low-degree marked orbits, and the rank-one genus-one case remains global.

The two constructions share the exact same third-intersection identity but a different resource: five probes select a tangent with nonzero quadratic mark; the quadratic orbit uses two known conjugate roots and height-bounded residual. Neither equates this geometric witness with Collatz ascent/descent.
