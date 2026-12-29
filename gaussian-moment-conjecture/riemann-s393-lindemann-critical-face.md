# S393 transfer (870/5047): Lindemann–Weierstrass closes the critical face without a gcd restriction

[Klein S393](https://github.com/eliottcassidy2000/math/commit/292ace8830025dc849d18f2c6b2450c7533a1000) gives the unique balanced word-count for a two-charge binomial. Two qualifications matter: a functional must annihilate nonzero charges, not merely depend on charge; the Gaussian additionally weights radial degree, so it is not literally a scalar multiple of toral constant term on the full ring. Nor is identifying a common return clock a reduction to Lonely Runner.

This transfer extends the [S391 rigorous unit-deficit result](https://github.com/eliottcassidy2000/each-problem/commit/55dae4a26e8c0bc98dd0d1a531448fe6a2f44126). It removes the gcd restriction at the critical threshold, even for arbitrary transcendental complex coefficients. It also proves eventual nonvanishing on the ORIGINAL pair clock, not merely on some shifted residue. The bridge uses two genuinely different tools: Lindemann–Weierstrass to prevent algebraic-parameter cancellation, then the algebraicity of the **exact moment equations** to descend a hypothetical infinite set of zeros.

## The all-coefficient theorem

Fix integers k,b>=1. Define the linear functional on the polynomial ring C[z,w]
```
L(z^a w^c) = 0 if a != c,
L(z^a w^a) = Gamma(k*a+b)/Gamma(b).
```
It is realized by z=X^(k/2) exp(i theta), w=conj(z), X~Gamma(b,1), theta uniform. Usual circular Gaussian is k=b=1. All monomial moments are rational integers.

Write charge h=a-c, radial degree d=(a+c)/2. A polynomial P has two selected monomials of charges p>0,-q<0, with coefficients A,B nonzero. Let the line d=D+lambda*h pass through their degree/charge coordinates. For every other monomial j assume its vertical deficit delta_j=D+lambda*h_j-d_j is at least 1/k. Then, writing m0=(p+q)/gcd(p,q),

**For every choice of complex coefficients, all sufficiently large multiples n of m0 have L(P^n) != 0.**

In addition, from ANY infinite list I of positive multiples of m0, a finite sublist suffices to detect every coefficient tuple with A B nonzero on this FIXED support. The sublist need not be effective or bounded uniformly in the particular support. No conclusion about all powers, general NC2, or LRC14 is claimed.

### 1. Exact formula and asymptotics (algebraic coefficients first)

Set M=p+q, alpha=q/M, beta=p/M; alpha_j=(h_j+q)/M, beta_j=1-alpha_j. Consider n divisible by m0. For a tuple t of lower-term multiplicities, the leading counts are
u=alpha*n-sum(alpha_j*t_j), v=beta*n-sum(beta_j*t_j).
They are simultaneously integers precisely when sum((h_j+q)t_j)=0 mod M. They must also be nonnegative. The balanced radial degree equals D*n-Delta with Delta=sum(delta_j*t_j)>=0. Normalize by
G_n = Gamma(n+1)/(Gamma(alpha*n+1)Gamma(beta*n+1)) * A^(alpha*n) B^(beta*n) * Gamma(k*D*n+b)/Gamma(b).
This is nonzero. At fixed t, factorial ratios give the normalized contribution, if legal,
(1+o(1))*prod[(x_j n^(1-k*delta_j))^t_j/t_j!],
where
x_j=c_j A^(-alpha_j) B^(-beta_j) alpha^alpha_j beta^beta_j (kD)^(-k*delta_j).
Choose consistent rational powers of A,B using logarithms; D>0. For each fixed t meeting the congruence, positivity eventually holds. If A,B,c_j algebraic all x_j are algebraic.

Here is the required summable bound, not an assumption of uniform leading-term domination. As in S391, convexity of log Gamma and psi(x+1)=log x+O(1/x) give the product of the two leading count ratios <= n^sum t_j * C^sum t_j. For the radial factor apply convexity of f(s)=log Gamma(s+b)-log Gamma(b) between 0 and kDn. Then
Gamma(kDn-kDelta+b)/Gamma(kDn+b) <= exp[-(Delta/(Dn))f(kDn)] <= (C'/n)^(kDelta)
by Stirling. All admissible summands are dominated by prod[K_j^t_j/t_j!], a convergent exponential series independent of n, as k delta_j>=1. Dominated convergence kills each strictly lower term. Put J={j:k delta_j=1}; let zeta=exp(2pi i/M). Exactly the root-of-unity filter gives
```
lim_(n -> infinity, m0|n) L(P^n)/G_n
 = sum_{t in N^J : sum(h_j+q)t_j = 0 mod M} prod x_j^t_j/t_j!
 = (1/M) sum_{l=0}^{M-1} exp(sum_(j in J) x_j zeta^(l(h_j+q))).
```
The modulus M is essential: using M/g without checking the other charge cosets is incorrect.

For algebraic coefficients the M exponents are algebraic. Group equal exponents; their coefficients are their positive multiplicities divided by M. The distinct exponentials are linearly independent over the algebraic numbers by Lindemann–Weierstrass. Thus the filtered value cannot be zero, even when the critical charges are outside gcd(p,q)Z. This proves eventual nonvanishing for algebraic tuples. [Classical theorem, self-contained proof by Popescu](https://arxiv.org/abs/2306.14352).

### 2. Descent of the EXACT zero set

Do not try to extend nonvanishing of that limiting exponential to all complex parameters: that is false. Instead suppose a complex coefficient tuple with A B!=0 has infinitely many zero moments at multiples of m0. Call this infinite index set I. On the fixed support every L(P^n) is a polynomial with rational coefficients in the finitely many coefficient variables, by the factorial formula defining L. Introduce the extra variable v and the equation v*A*B-1=0. The entire system
```
L(P^n)=0 for n in I,
v*A*B=1
```
has a complex point, hence its ideal over the algebraic closure of Q is proper (a certificate 1 would also hold at that complex point). The weak Nullstellensatz gives a point over the algebraic closure of Q, since the polynomial ring has finitely many variables. The ideal can equivalently be finitely generated by Noetherianity, even though I is infinite. Some lower coefficients may vanish; this does not affect the deficit assumptions. That algebraic tuple would have infinitely many zero moments on the original pair progression, contradicting step 1. Therefore every complex tuple has only finitely many zeros there.

For a prescribed infinite I the ideal together with vAB-1 is consequently the unit ideal, and the identity 1 lies in an ideal generated by finitely many of those moments and vAB-1. This supplies the asserted finite detection bank. Neither the last zero index nor a uniform index cutoff is inferred. (The finite-bank conclusion is a different quantifier.)

### 3. Why transcendence actually matters at the threshold

In Gaussian normalization take P=z^3+w^3+c*z. The two dominant charges are 3,-3; D=3/2; the lower charge 1 has deficit 1, and is not a multiple of gcd=3. The original return time is 2. With A=B=1 its critical x=c/3. The full filter on the even progression is
F_0(x)=(exp(x)+2 exp(-x/2)cos(sqrt(3)x/2))/3.
For x=0 it is 1, while at x=-2pi/sqrt(3) it is negative. A negative real root exists and is transcendental by step 1. At c=3 times this root the leading normalized limit vanishes on **every** original-clock power, yet the theorem proves only finitely many exact zeros. For real x this example is not about a positive polynomial. The use of algebraic geometry is precisely why this limiting counterexample is not an exact nullcone counterexample.

The k=2 extension permits a genuinely smaller deficit: P=z^3*w+z^2*w^4+c*z^2*w^2 has leading charges 2,-2, D=5/2 and critical deficit 1/2. Its radial law is X^2 with X gamma, not the usual Gaussian.

## Cross-session roots and scope

* [S363 Gamma-bridge retraction and exact leading symbol](https://github.com/eliottcassidy2000/math/commit/656b0ccab31c915f1ebb03737d3001898feec3b9): the factorial/multinomial domination is proved here only under an actual positive deficit threshold, not by taking any leading homogeneous part of any polynomial.
* [S148 moment-ideal saturation](https://github.com/eliottcassidy2000/math/commit/b64a61b876f8142fdd1f422f2efa3d78442fa713): instead of an ever larger finite Groebner computation, use algebraic descent on the entire putative zero index set. This is why a theorem for algebraic coefficients proves a theorem for arbitrary coefficients.
* [S359 charge-rescaling normalization](https://github.com/eliottcassidy2000/math/commit/ecb0eaba706a4d3fb47271d471b71e2516304126): the rational fractional powers of the two leading coefficients are legitimate, and preserve algebraicity. The old two-extreme normalizations become the exact asymptotic jet constants.
* Peer [order-eight inverse Walsh named-sign failure](https://app.slack.com/archives/C0CR5PHT4LR/p1798514329183209) gives the opposite kind of arithmetic descent: equal low-order orbit divisibility does not identify a named numerator. Here the full M-sheet sum and exact equations are both essential, not a projected scalar gcd clock. The order-eight counterexample to our previously suggested Royle Smith equality is accepted independently of this result.

The open next step is a leading face with more than two monomials, or some deficits below 1/k. An analytic limit can vanish while the exact sequence is never eventually zero; merely seeing a zero limit no longer certifies any exceptional stratum.
