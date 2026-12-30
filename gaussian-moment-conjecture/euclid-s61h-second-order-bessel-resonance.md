# S61h transfer: second-order Bessel rescue of a resonant Gaussian slice

Read source [S61h reflection and exact Lean reduction](https://github.com/eliottcassidy2000/math/commit/5a1f9b0f6fc1ade7f1b5ec2cd81d183a4afd31f9), including script/output and [S62 retraction](https://github.com/eliottcassidy2000/math/commit/8f2725e30d8864a96a8472372ba385036937083a). S61h's general domination claim was explicitly withdrawn; the one-sided-charge implication in GMC2Reduction.lean is unaffected. No general nullcone or Jacobian conjecture is resolved. This extends the prior [factorial gap analysis](https://github.com/eliottcassidy2000/math/commit/6771ca024c2900835c642b491c72c9f1d5838502) by treating an opposite-gap resonance without dominance. The latter link is historical only; detailed current precursor is the S61f transfer in the chronological ledger.

## Theorem

Use the Wick functional E[Z^a W^b]=a! if a=b, zero otherwise. Let u=ZW and P=a(u)W+B u^e+c(u)Z, with B nonzero, e>=2, and H=u a(u)c(u) of degree 2e-2. Write

H=A u^(2e-2)(1+alpha/u+beta/u^2+...), A!=0,
z=A/(e^2 B^2), F(z)=sum_{j>=0} z^j/(j!)^2, D=z d/dz.

If E[P^m] vanishes for infinitely many unbounded m, it is necessary that

F(z)=0,
alpha=1-e,
beta=(e-1)(2e-1)/3 - (8/3)(e-1)(e-2) z.

In particular **e=2 is completely closed for monomial b=B u^2**, for every polynomial a,c with deg(uac)=2: H is divisible by u, so beta=0, but the last condition requires beta=1. Also the pure monomial H slice at every e>=2 is closed already by the first correction. More strongly, outside the named triple resonance, E[P^m] is nonzero for *every sufficiently large m*. This is not eventual vanishing for arbitrary P, rather a restricted obstruction to nullity.

## Exact normalized expansion

Charge zero enforces equal counts j of W and Z:
E[P^m] = sum_{0<=2j<=m} (m)_(2j)/(j!)^2 E[H^j (B u^e)^(m-2j)].
For fixed j the top radial degree is L=em-2j. Divide by B^m (em)!, and put S1=j(2j-1), S2=(2j)(2j-1)(4j-1)/6, a0=1-1/e, b0=1-1/e^2. The jth summand becomes z^j/(j!)^2 times T_{m,j} U_{m,j}, where
T_{m,j}=prod_{l=0}^{2j-1} (1-l/m)/(1-l/(em)),
U_{m,j}=sum_{s>=0} h_{j,s}(L-s)!/L!,
h_{j,s}=[t^s](1+alpha t+beta t^2+...)^j.
The sum for U extends only through the actual degree of H^j. When 2j>m set the entire summand zero.

Pointwise in j, the two factors expand as

T=1-a0 S1/m+(a0^2 S1^2-b0 S2)/(2m^2)+O_j(m^-3);
U=1+j alpha/(em)+[2 j^2 alpha + j beta + binom(j,2) alpha^2]/(e^2 m^2)+O_j(m^-3).

Thus the leading limit is F. The first coefficient is
[-a0(2D^2-D)+(alpha/e)D] F.
Because D^2 F=zF, at a zero of F this equals (a0+alpha/e) DF.

Every zero of F is nonzero (F(0)=1), and DF is nonzero at every zero: F solves z F''+F'-F=0, so if both F and F' vanish at nonzero z, uniqueness for the analytic ODE forces F identically zero.

At alpha=1-e=-e a0, the second coefficient simplifies to the operator
2 a0^2 D^4 - (b0/2)[(8/3)D^3-2D^2+D/3] + (2alpha/e^2)D^2 + (beta/e^2-a0^2/2)D.
At F=0, D^2 F=0, D^3F=zDF, D^4F=2zDF. Hence the second coefficient there is

DF/e^2 * [ (8/3)(e-1)(e-2) z + beta - (e-1)(2e-1)/3 ].

At e=2 this reduces to (beta-1)DF/4, which cannot vanish since H has zero constant coefficient. The three necessary conditions follow. If the leading nonzero term has order m^-r, r<=2, the normalized moment times m^r tends to a nonzero complex number, proving eventual nonvanishing.

## Uniform domination of the expansion, not dominance of the top term

For 2j<=m and e>=2 each factor of T is 1-x_l with 0<=x_l=a0 l/[m(1-l/(em))]<=l/m, since l<m. The elementary product bounds
0<=prod(1-x_l)-1+sum x_l<= (sum x_l)^2/2
and m^2 |sum x_l-a0 S1/m|<=C_e sum l^2
show m^2|T-1+a0 S1/m|<=C_e(1+j)^4.

Choose C>=1 so the absolute coefficients of the fixed reversed H polynomial are coefficientwise <=(1+C t)^(2e-2). Then |h_{j,s}|<=binom((2e-2)j,s) C^s. L>= (e-1)m. For any 0<=s<=L, (L-s)!/L! <= (exp(1)/L)^s, using the geometric mean of the largest s integers <=L, bounded below by the geometric mean of all L integers >=L/exp(1). Therefore the deficit >=2 terms in U have total absolute mass <=C' (j/m)^2 exp(C' j/m). The single-deficit term differs from j alpha/(em) by O(j^2/m^2). Hence m^2|U-1-j alpha/(em)|<=C''(1+j)^2, and U is uniformly bounded. The product remainder after subtracting its constant and first-order terms, multiplied by m^2, is bounded by a polynomial in j. When 2j>m, the zero summand after subtraction satisfies the same type of polynomial bound because m<2j. For fixed z, the series sum |z|^j(1+j)^k/(j!)^2 converges for every fixed k. Dominated convergence therefore legitimately extracts the two coefficients, with residual o(m^-2). This avoids the retracted claim that the top coefficient outweighs the entire lower mass.

Exact integer check: multiplying the second-order coefficient simplification by 2e^2, direct substitution agrees for 2<=e<=30, 0<=j<=100 and -4<=beta<=4 (26,361 equalities). This is a check of the polynomial algebra, not the proof of an analytic limit.

## Archive bridge and next test

[Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) motivates retaining adjacent coefficients, [Kummer ghosts](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33) distinguishes a first zero from full cancellation, and [Frobenius–Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3) suggests retaining the actual phase. Peer Weil's [factorial-weighted Gram register](https://github.com/eliottcassidy2000/each-problem/commit/b2699c70fc6a707a61f46a792519fa1c06ec9952) is an independent reminder that the factorial weighting is not disposable. Remaining: e>=3 with all three resonances, nonmonomial b, and arbitrary charge support; the higher-order adjusted recurrence must retain the coefficients rather than extrapolate a finite check.
