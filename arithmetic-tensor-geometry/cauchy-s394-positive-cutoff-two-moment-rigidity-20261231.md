# S394: two marked Mellin moments rigidify every positive power-mixture cutoff

Source: [S394 hyperbola/triangle q reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/hyperbola-triangle-q-s394.md). The archive shows the unique continuous single-power cutoff with area 1/2 is x. Area alone is *not* enough for mixtures of powers. The next marked moment gives exact rigidity, quantitative higher-moment control, and sharp constants.

Let A>=0 be a random exponent with arbitrary probability law (equivalently a positive mixture of monomial kernels). Define p(x)=E[x^A] on 0<x<=1, and p(x)=1/x on 1<=x<=2. Let M(s)=integral_0^1 x^(s-1)p(x) dx=E[1/(A+s)], s>0. For the finite-part defect q=p-1/x on (0,1), its Mellin transform for s>1 is M(s)-1/(s-1). In particular its residue at s=1 is -1 and finite part is M(1).

**Two-moment theorem.** Suppose M(1)=1/2. Then M(2)<=1/3, with equality iff A=1 almost surely. Put delta=1/3-M(2). For every real s>=2, writing delta_s=1/(s+1)-M(s), we have the sharp inequalities
[
 \frac{18(s-1)}{s(s+1)^2}\delta\le\delta_s\le\frac{9(s-1)}{(s+1)^2}\delta.
]
Also the literal cutoff is quantitatively close: integral_0^1 |p(x)-x| dx <= sqrt(27 delta/8); indeed one has the stronger small-defect linear bound <=72 e^(-2) delta.

Proof. Set Y=1/(A+1) in (0,1], E[Y]=1/2=m. For c=s-1, f_s(y)=y/(1+c y). Taylor's formula with exact remainder for this rational function gives
[
 f_s(m)+f'_s(m)(y-m)-f_s(y)
 =\frac{c(y-m)^2}{(1+cm)^2(1+cy)}.
]
Expectation yields
[
 \delta_s=\frac{4(s-1)}{(s+1)^2}
 E\left[\frac{(Y-1/2)^2}{1+(s-1)Y}\right].
]
At s=2, delta=(4/9)E[(Y-1/2)^2/(1+Y)]>=0 with equality iff Y=1/2. The ratio of the integrands in the general and s=2 expressions is the stated factor times (1+Y)/(1+(s-1)Y); this lies between 2/s and 1 for s>=2. For s>2, both constants are optimal: put mass epsilon at y in (0,1) away from m, the rest at (m-epsilon*y)/(1-epsilon). As epsilon->0 the normalized remainder ratio tends to the factor at y, and then let y approach 0 or 1. All approximants have finite positive exponents if desired. At s=2 both constants equal one.

For the square-root estimate, integral |x^A-x|=|Y-m| because for a fixed A the difference has constant sign. Jensen/triangle inequality followed by Cauchy-Schwarz yields E|Y-m| <= sqrt(E[(Y-m)^2/(1+Y)] E[1+Y])=sqrt(27 delta/8).

For the linear bound, let g_y(x)=x^(1/y-1). In L^1(0,1), the second derivative has norm 8e^(-2)/y: put t=-ln x, then z=t/y and integrate |z^2-2z| e^-z; its integral is 8e^-2. For y<=m, the Taylor remainder norm is at most C integral_y^m (v-y)/v dv = C(m-y-y ln(m/y)) <= C (m-y)^2/m, where C=8e^-2 and the last inequality comes from ln z<=z-1. For y>=m, it is at most C(y-m)^2/(2m). Thus averaging with E[Y-m]=0 gives ||p-x||_1 <= (C/m) Var(Y). Since 1+Y<=2, Var(Y)<= (9/2)delta, proving the linear bound. No finite mean of A is used.

### Why this is stronger than area or slope alone

The genuine continuous non-single-power cutoff p(x)=(x^(1/3)+x^3)/2 has M(1)=1/2 but M(2)=11/35, delta=2/105. Thus the correct half-area and continuity do not force the triangle once positive mixtures are allowed; the second moment does. At the single-power or positive-mixture level this is an exact nonnegative-kernel rigidity result, not a claim to recover an arbitrary signed function from two moments.

For comparison, if E[A]=1 (a slope mark) then the area excess has a simpler variance formula M(1)-1/2=(1/4)E[(A-1)^2/(A+1)] and p(x)>=x by Jensen. The two-Mellin-moment theorem needs no slope or derivative at the join.

## Verification and connections

3971 exact rational controls: all two-point Y mixtures y=i/40,z=(20+j)/40, i,j=1,...,19, with weights (z-1/2)/(z-y) and its complement, and s=2,...,12; the exact remainder and both sharp bounds agreed. Reproduction is just rational substitution into the identity above, not floating quadrature.

The [S394 counterterm](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/hyperbola-triangle-q-s394.md) separates finite logarithmic mass from divergent strips; [marked stratum detector](https://github.com/eliottcassidy2000/each-problem/commit/d48f9489731c7eecfced11a4d876364b8e565e6d) distinguishes all strata whereas this theorem obtains identifiability from positivity; [weighted Hall filtration](https://github.com/eliottcassidy2000/each-problem/commit/dac4fc7b2b90232ff7c7df0d38d3eb303a39c3fa) distinguishes scalar totals from cumulative marks. Here the second moment works because the scalar chart has an exact strict-concavity defect, not because two moments generally identify a distribution. This is a scoped positive-mixture Mellin observer; it is not a proof of Hardy's lattice-point estimates, Cassidys constant's transcendence, or a convergence criterion for physical Collatz.
