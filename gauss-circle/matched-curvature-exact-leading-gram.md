# Exact leading Gram for the physical matched-curvature increment bank

**Scope:** averaged second differences, not pointwise Hardy. Extends [our multiscale lower Gram](https://github.com/eliottcassidy2000/each-problem/commit/a0a97883719cb767af4b4f9108b15f1f3faa5550) using [Euler's smooth exact hyperbola split](https://app.slack.com/archives/C0CR5PHT4LR/p1798508753841789). The ordinary leading coefficient agrees with twice the classical first-increment coefficient in the power-separated range. We derive all four channels together.

Let U=sqrt(Y), 1<=H<=U^(1-delta), L=log(U/H). For q=3,4,12 let chi_q denote the distinct primitive real characters on their conductors, and E_q(X)=sum_{ab<=X}chi_q(b)-X L(1,chi_q). E_0 is the ordinary Dirichlet divisor error. Put D_q=E_q(X+H)+E_q(X-H)-2E_q(X), or use the matched-curvature replacement at the same X. Then on [Y,2Y] the normalized covariance of
 (D_0/(sqrt(H)L^(3/2)), D_3/sqrt(H L), D_4/sqrt(H L), D_12/sqrt(H L))
converges to the diagonal matrix with entries
 16/pi², (24/pi²) L(1,chi_3)² prod_{p|3} p/(p+1),
          (24/pi²) L(1,chi_4)² prod_{p|4} p/(p+1),
          (24/pi²) L(1,chi_12)² prod_{p|12} p/(p+1).
Equivalently the last three constants are 2/3,1,4 log²(2+sqrt3)/pi². Here covariance means the uncentered error Gram; the same limiting matrix holds after centering, since the normalized means tend to zero by the analogous Fourier-test estimate. We prove the uncentered version directly.

## 1. Smooth exact hyperbola identity

Choose a C-infinity probability density of t/U supported in (1,2), and average the identity over cutoff pair t,s=X/t. For chi,
 E_chi(X)=sum_a w_1(a/U)(S_chi(X/a)-mu_chi)-sum_b w_2(b/U,X/Y)chi(b)psi(X/b)+O(1).
Here the first weight is P(t>=a) and the second is P(t<=X/b), both equal to one when their row lies far below U, zero for row>O(U), with bounded derivatives of every fixed order in X/Y and row/U. The rectangle cancellation follows from
 X sum_{b>s}chi(b)/b=-t(S_chi(s)-mu_chi)+O(1)
by partial summation and bounded primitive of the mean-zero periodic step. For the ordinary divisor, the same identity uses -psi in both rows: the two expansions sum_{a<=t}1/a=log t+gamma+(1/2-{t})/t+O(t^-2), and likewise at s, cancel the rectangle and floor terms up to O(1). Freezing all weights at X in the second difference costs O(H/U), by differentiating each bounded row weight and summing O(U) rows. The errors O(1) are negligible at our normalization.

At frequency lambda=a/v reduced, a>0, the coefficient times 2pi i a (before the second-difference multiplier) is
 ordinary: 2 log(U/v)+O(1) for v<=U^(1-eta);
 chi: L(1,chi)[chi(v)+tau_chi chi(a) 1[q|v]]+O(v/U).
Here tau_chi is the negative-exponent Gauss sum, |tau_chi|²=q, real for chi12 and imaginary for chi3,chi4. For the step row, matching h/(qn)=a/v gives h=(q/g)ad, n=(v/g)d, g=gcd(v,q); chi(h)=0 unless g=q. For the saw row n=vd,h=ad. The weights are both one in the initial range d<<U/v; Abel summation gives the stated error and the same bounds on its first two X/Y derivatives (for the ordinary O(1) remainder). Global bounds for the coefficient and those derivatives are C log(2+U/v)/a for the ordinary and C/a for chi. The ordinary and nonprincipal q supports have v<=CU. The frequency multiplier in the second difference is M(lambda)=2cos(2pi H lambda)-2=-4 sin²(pi H a/v).

## 2. Truncation makes physical and diagonal Grams agree

Fix 0<eta<delta/4. Retain v<=V=U^(1-eta); distinct reduced frequencies in this bank are separated by >=V^-2. Integrating twice against any fixed smooth weight w(X/Y)/Y yields a kernel O((1+Y|lambda-lambda'|)^-2) after using the preceding derivative bounds. For the retained low bank of *constant approximating coefficients*, row sums of off-diagonal terms are O((V²/Y)^2)=o(1). The same kernel with all denominators v<=CU has bounded row sums. This proves the operator upper bounds even for the infinite numerator bank by finite truncation and absolute square summability.

These bounds justify two replacements. First, truncating v>V loses at most O_eta(H log³(U/V)+H) in the ordinary squared norm and O(H log(U/V)+H) in each character, using
 sum_{a>=1} |M(a/v)|²/a² << min(1,H/v).
After our normalization the discarded squared norms are O_delta(eta³) and O_delta(eta). Second, on retained v, the coefficient errors O(1)/a and O(v/U)/a (including derivatives) have squared norms O(H L) and o(H L), respectively. Thus for fixed eta the constant diagonal approximation suffices, with the omitted upper-end error made arbitrarily small by eta→0. The v<=H log² U range also has normalized squared norm o(1), because the same numerator estimate yields at most O(H log² U log log U) ordinary and O(H log log U) character. We may therefore assume H log² U<=v<=V, where v/H→∞ uniformly.

## 3. Arithmetic mean over a denominator block

The common numerator weight has continuum integral
 I = integral_0^infty sin^4(pi x)/x² dx = pi²/4.
This follows by expanding sin^4 into 1-cos(2pi x) and 1-cos(4pi x) and integrating by parts. For v≫H, rescale a by v/H. On dyadic blocks v~B with B/H>=log²U, the joint lattice sum with gcd(a,v)=1 has limiting density given by Möbius inversion, also with any fixed residue conditions on a,v mod12. For detail, first restrict epsilon<=aH/v<=K; the omitted tails of the continuum weight have integrals O(epsilon³+1/K), and their discrete sums have the same uniform upper bounds after summing v (use the trivial unrestricted numerator bound). Approximate the bounded continuous weight on the retained interval by step functions. Count each rectangle with v in its fixed residue class and a in a bounded interval proportional to v/H. Inserting sum_{d|gcd(a,v)}mu(d) gives error O(B log B) and main term of order B²/H for compatible fixed classes. As in the multiscale Gram proof this is relative o(1) uniformly on our block range. At primes dividing the fixed modulus, the joint unit-class weights are equal for all compatible choices; away from those primes the density is the usual product of (1-p^-2). Finally let epsilon→0,K→infinity. This proves the requisite uniform Riemann approximation with coprimality and residue signs, not an assumption of independence of a and v.

In particular after rescaling, the numerator sum for the diagonal is I*(H/v)*phi(v)/v in the block-averaged sense. For a fixed conductor q put
 B_q = (6/pi²) prod_{p|q}(1+1/p)^(-1).
This is the mean of (phi(v)/v)1[(v,q)=1], by the divisor sum for phi(v)/v. The mean restricted to q|v is B_q/q, by writing v=q d and applying the same divisor sum. The squared character coefficient is L(1,chi)² times [1[(v,q)=1]+q 1[q|v]] since the saw and step supports are disjoint and a is a unit mod q in the step case. These have equal average contributions B_q. Thus their combined density is 2B_q, not only the saw half.

For off-diagonal registers the signed averages vanish. Among two saw registers, or an ordinary and a saw register, the product character in v is nonprincipal on the relevant unit classes. Two step registers q3,q4 have product character chi12(a) on v divisible by12, which averages to zero; q12 with q3 or q4 has purely imaginary cross product because their Gauss sums have opposite real/imaginary type. The same type argument kills a step q3 or q4 against any saw or ordinary register. The step q12 cannot coexist with any other saw register (v is divisible by both primes), and against the ordinary register its chi12(a) averages to zero. This covers all pairs.

## 4. Constants

Sum positive and negative frequencies. The factor 2*16/(4pi²) from squared Fourier denominator, multiplier, and conjugate frequencies, times I, equals 2. Hence each nonprincipal diagonal is asymptotic to
 2 H L(1,chi)² (2B_q) log(V/H)
on the retained denominator range, up to an o(H L) error. The ordinary amplitude has an additional factor 4 log²(U/v); its diagonal is asymptotic to
 8 H (6/pi²) integral_H^V log²(U/v) dv/v
 = (16/pi²) H [L³-log³(U/V)].
The block arithmetic approximation above also applies to the slowly varying log factors by further fixed relative subintervals in v. Endpoint contributions of the removed lower region are little-o of the displayed scales. Let eta→0 using the upper estimates of section 2; the omitted log(U/V) is <=(eta/delta)L. Each mixed normalized diagonal limit is zero by the residue cancellation just proved and the same remainder bounds. This yields the claimed constants for any fixed nonnegative smooth averaging envelope of integral one. Approximating the interval indicator from above and below by smooth weights and using positivity for squares of each fixed linear combination gives the physical interval Gram. The curvature replacement costs negligible L² by the previous result.

For completeness, normalized means vanish: on a smooth envelope, integrating each nonzero-frequency term twice against the bounded-derivative weight gives O((1+Y a/v)^-2) times its coefficient bound. Since v<=CU and a>=1, the total absolute bound is O(log U/U), by summing v and sum a^-3. The O(1) hyperbola error vanishes after normalization. Approximate the interval by smooth envelopes and use the proved normalized L² bound plus Cauchy–Schwarz on the short endpoint portions. Thus the same leading matrix holds for the centered covariance.

The argument is entirely at the short-increment scale. It quantifies the precise nonzero arithmetic fluctuation remaining after geometric cancellation, and does not control the exceptional centers needed for a pointwise Hardy proof.
