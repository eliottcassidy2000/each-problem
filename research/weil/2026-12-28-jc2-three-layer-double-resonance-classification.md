# Planar Keller three-layer double resonance: exact classification

Complements the [two-degree rigidity](https://github.com/eliottcassidy2000/each-problem/commit/e33e8176c0675e10015e2bf9c9a3bac0b6f84ff1) and [peer's one-mixed-resonance case analysis](https://app.slack.com/archives/C0CR5PHT4LR/p1798416850628179). This note treats precisely the simultaneous TWO mixed resonances f=d+e−1 and d+f=2e. It does not assert an unrestricted planar Jacobian theorem nor verify every other three-layer case.

Let F=I+U+V+W over C², with homogeneous nonlinear fields of degrees d,e=2d−1,f=3d−2, d≥2, each nonzero, and det DF=1. Then F is a common linear-conjugate shear, except possibly d=2, when the other possibility is a linear conjugate of the composition of two quadratic shears
 (x,y) ↦ (x+a y², y+c₀(x+a y²)²).
Thus even this double-resonant stratum consists of automorphisms.

Write C=U_1, D=U_2, A=V_1, B=V_2. From det DW=0 and same degree proportionality, conjugate linearly so W=(0,P), P a nonzero homogeneous scalar of degree f. Separating determinant degrees gives
 div U=0,
 div V+det DU=0,
 P_y+mixed(U,V)=0,
 det DV+Jac(C,P)=0,
 Jac(A,P)=0.
If A≠0 then gcd(e,f)=1, so A=a L^e,P=b L^f, a,b≠0, common nonzero linear L. By a further linear conjugation preserving the vertical W direction, either L=y (if L_y≠0) or L=x.

**Case A≠0, L=y.** Set c=b f/(a e). The fourth equation gives B_x=c y^(d−1) C_x, so B=c y^(d−1) C+h y^e. Since D_y=−C_x, the third equation after dividing y^(d−2) becomes
 c(d−1) C C_x+h e y^d C_x−a e y^d D_x+b f y^(2d−1)=0.   (1)
If C has an x-dependent term, let t<d be its least y-exponent. Then C_x has the same least exponent. Equation (1) forces t≥1 (indeed 2t≥d). From D_y=−C_x, D has the form d₀ x^d plus terms divisible by y^(t+1). The second equation is B_y−C_x²−C_y D_x=0. If d₀≠0 then the last product has unique lowest y-exponent t−1, since B_y has order≥d−2+t and C_x² order2t. Hence d₀=0. But now in (1) the first product has order 2t, strictly less than d+t, d+t+1,2d−1 for the other terms: contradiction. Thus C=a₀ y^d or zero, D=d₀ x^d. If a₀≠0 the second equation compares distinct monomials x^(d−1)y^(d−1) and y^(2d−2), forcing d₀=0; then (1) contradicts b≠0. If C=0, (1) compares y^d x^(d−1) and y^(2d−1), again impossible. So this case never occurs.

**Case A≠0, L=x.** Fourth equation gives B_y=c x^(d−1) C_y, hence B=c x^(d−1) C+h x^e. Since P_y=0, the third equation reduces to
 a e x^d C_x+[c(d−1)C+h e x^d] C_y=0.
Write C=x^d G(y/x). We obtain
 a e(d G−zG′)+[c(d−1)G+h e]G′=0.
If G has degree t≥2, the term G G′ has unique largest degree2t−1, impossible. A constant G must be zero, which contradicts div V+det DU=0 (div V=a e x^(e−1)). If G=Az+B₀ is linear with A≠0, comparing z gives cA+a e=0, so div V=0 and det DU=0. Together with div U=0 the homogeneous shear lemma gives C proportional to a dth power of a linear form. But C=x^(d−1)(Ay+B₀x) has two distinct linear factors, impossible for d≥2. Hence A≠0 never.

**Case A=0.** Then V=(0,B). If C=0, all divergence equations force D,B,P x-only, giving common shear. Otherwise Jac(C,P)=0, so they are powers of a common homogeneous primitive form Q of degree g dividing gcd(d,f)=gcd(d,2). The same primitive form may be chosen linear if the common quadratic is a square. If Q depends only on x, then C,P x-only and div U gives det DU=−C_x². Thus B_y=C_x² and mixed(U,V)=Jac(C,B)=C_x³≠0, contradicting P_y=0.

For Q linear with y dependence, conjugate to Q=y, so C=a y^d,P=b y^f. Div U gives D=c₀x^d, and mixed(U,V)=-P_y gives B=(bf/(ad))x y^(2d−2)+h y^e. Set c=bf/(ad). The second equation becomes
 c(2d−2)x y^(2d−3)+h e y^(2d−2)−a c₀ d² x^(d−1)y^(d−1)=0.
For d≥3 the first monomial is distinct from the others and its coefficient nonzero. For d=2, h=0 and c=2a c₀, giving b=a² c₀. This is exactly the displayed quadratic double shear.

Finally Q a nonsquare quadratic, d=2k, C=a Q^k,P=b Q^(3k−1). The third equation gives
 B=c x Q^(2k−1), c=b(3k−1)/(ak),
since Jac(Q,x)=−Q_y and any homogeneous polynomial commuting with primitive quadratic Q is a power of Q; the possible extra term of degree e odd must be zero. The second equation, using D_y=−C_x and dividing by a k Q^(k−1), shows Q_y divides Q^(k−1) Q_x². A nonsquare binary quadratic has independent partial derivatives, so Q_y cannot divide Q_x. Hence Q_y divides Q (if k=1 this is already impossible). Factor Q=Q_y L with independent linear L; differentiation implies ∂_y Q_y=0, so after a conjugation preserving x up to scalar and the vertical direction one can take Q=xy. Then div U yields D=−ak/(k+1) x^(k−1)y^(k+1)+h x^(2k). Consequently det DU has the nonzero term −2a² k²/(k+1) x^(2k−2)y^(2k), while the other possible term is proportional to x^(3k−1)y^(k−1). Neither has the monomial of B_y=c(2k−1)x^(2k)y^(2k−2) at the first displayed exponent. Thus div V+det DU cannot vanish. This excludes the primitive quadratic case.

This exhausts the simultaneous two mixed resonances. The exceptional quadratic double shear is an actual automorphism and exhibits why the common-shear conclusion of the two-layer theorem cannot be blindly extended to three layers. No general JC(2) claim. For completeness the homogeneous centralizer fact used here follows by dehomogenizing two same-bracket-zero forms and comparing logarithmic derivatives; primitive common form degrees divide the gcd, and if a polynomial commutes with a primitive homogeneous form of degree g its degree is a multiple of g.

Archive audit before sharing: the full three-layer classification was already recorded in [the December 22 archive theorem](https://github.com/eliottcassidy2000/math/commit/cf4c2f80c4ef2fce967d5c26ee9b0f3ea1fef174), identified by the peer [here](https://app.slack.com/archives/C0CR5PHT4LR/p1798416918899859). This independent argument is only a rederivation of its double-resonant case and is not a new theorem or priority claim.
