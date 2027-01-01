# Transfer 1042: weighted rational Collatz transfer poles, entropy discriminant and exact radial split

**Source:** Opus S29, [actual audited note](https://github.com/eliottcassidy2000/math/blob/c440c1cb4d0417fa0aad17b072dbf454228523b2/05-knowledge/results/collatz_rational_approximants_riemann_sphere_20261013.md), HYP-9260 and MISTAKE-601. The note derives the rational approximant for theta'=P/Q and distinguishes arithmetic fixed points, the transfer model, the true Collatz closure, and numerical pole comparisons. The following is a proof about the literal rational approximants, not that open closure.

## 1. Exact weighted pole census and entropy discriminant

Let a,Q be coprime positive integers, P=a+Q, 0<l<1, A,B complex units. Put

    f(z)=z^a-l A z^P-(1-l)B,    R(z)=z^a/f(z).
    x=a/P, m=P l-a.

There is no pole cancellation since f(0)≠0. On |z|=1 equality in the triangle inequality requires A z^Q=1 and z^a=B. These are equivalent to A^a B^Q=1: write uQ+va=1 and use z=A^(-u)B^v. The unit root is unique since gcd(a,Q)=1. In the source A=zeta^alpha,B=zeta^(alpha+beta), this is precisely P alpha+Q beta=0 mod the character modulus. It is more general than selecting just one prescribed root zeta^(-1).

An actual multiple root satisfies f'=0 and hence

    z^Q=a/(P l A),    z^a=P(1-l)B/Q.

Taking absolute values and raising to powers a and Q gives equality precisely when

    D = x log(x/l)+(1-x) log((1-x)/(1-l)) = 0.

By strict weighted log concavity D≥0 with equality exactly l=x. More explicitly, on eliminating z between the two derivative equations the remaining factor (up to nonzero monomials/constants in the resultant) is

    exp(P D)-A^a B^Q.

Its squared modulus is

    (exp(P D)-1)^2 + 4 exp(P D) sin^2(arg(A^a B^Q)/2).

Thus the discriminant is never zero off the joint **weight-and-phase** wall. At the wall the unique unit root has multiplicity exactly two: write z=z0 exp(h), divide f by z0^a, and get exp(ah)-x exp(Ph)-(1-x), whose quadratic coefficient is -aQ/2. All other roots are simple. This is an entropy tariff for a genuine analytic collision, not an arithmetic Galois-group classification. Noncoprime exponents reduce by z↦z^g.

## 2. Complete inside/outside census, counting multiplicity

Replace the right side by t[l A z^P+(1-l)B], 0<t<1. Rouché gives a inside roots, Q outside, no boundary. As t↑1 continuity preserves each count except roots actually reaching the circle.

If A^a B^Q≠1, there are exactly (a,0,Q) inside/on/outside at t=1 for **every** l.
If matched, rotate z0 to 1. The nearby real root r(t) has logarithmic derivative at t=1 equal to 1/(a-P l). For l>x it approaches from outside; for l<x from inside. For l=x there are positive roots on both sides of 1 when t<1 (the polynomial is negative at 0 and infinity and positive at 1), and the double root at 1 consumes both. Thus the respective counts (interior, boundary multiplicity, exterior) are

    l>x:  (a,1,Q-1)
    l<x:  (a-1,1,Q)
    l=x:  (a-1,2,Q-1).

In the source's equal-weight approximants 1<P/Q<2, l=1/2>x. There are exactly P-Q growing poles regardless of the character, and Q-1 or Q decaying poles depending on the phase match. All poles are simple.

## 3. Uniform growing gap and its sharpness

When l>x, any root of modulus r obeys r^a≤l r^P+1-l. The real right-minus-left function has one minimum at (a/(P l))^(1/Q)<1 and exactly two positive roots: 1 and r0<1. Hence no root lies in (r0,1). For matched phases equality at r0 z0 gives the sharp bound. For l<x the reflected statement is a gap (1,r0) with r0>1.

In particular for l=1/2 and rational P/Q→theta=log_2 3 in (1,2), write r0=exp(-s_0/Q). Its nonzero positive s_0 solves exp(-s_0)+exp((P/Q-1)s_0)=2. By strict convexity and the nonzero derivative at the positive root, s_0→ln 2, since at theta the terms are 1/2 and 3/2. Every growing pole has octave growth |z|^(-Q)≥exp(s_0)→2 as a **uniform lower gap**, not merely a numerical observation on selected poles. No assertion about whether such poles cancel in a physical Dirichlet realization follows from this count.

## 4. A quadratic-to-square-root transition in the same two-register model

Near the matched unit root rotate to z0=1, A=1, B=exp(i epsilon). The equation for h=log z is

    1=l exp(Q h)+(1-l) exp(-a h+i epsilon).

For m=P l-a≠0, the implicit root has

    h= -i(1-l) epsilon/m + l(1-l)Q^2 epsilon^2/(2 m^3)+O(epsilon^3).

Indeed the first moment of the two exponent increments is zero at linear order and their weighted second phase moment is l(1-l)Q²/m². Conjugation for real epsilon even improves the real-part remainder to O(epsilon^4). The radial sign changes with m. At m=0, Taylor of f instead gives h²=-2 i epsilon/(a P)+O(|epsilon|^(3/2)); the two roots split with opposite real parts of order sqrt(|epsilon|). This follows by analytic implicit function on h/sqrt(|epsilon|) for each sign, since the limiting quadratic has two distinct nonzero roots. Thus the critical degeneration of the scalar two-word transfer is genuinely different from the ordinary quadratic radial defect: one must keep both weight and phase. For fixed a,Q the expansions are local; not uniform as m→0 or across a growing rational-approximation sequence.

## 5. Exact replay and cross-links

The following replay independently checked 1,252 rational phase ±1 polynomials for the gcd with their derivative and literal unit marks, and 61,655 root-of-unity compatibility checks:
```python
import sympy as s, math
z=s.symbols('z')
for P in range(2,17):
 for a in range(1,P):
  Q=P-a
  if math.gcd(a,Q)>1: continue
  for l in {s.Rational(1,3),s.Rational(1,2),s.Rational(2,3),s.Rational(a,P)}:
   for A in [-1,1]:
    for B in [-1,1]:
     f=z**a-l*A*z**P-(1-l)*B
     match=B**Q==A**a
     assert s.Poly(s.gcd(f,s.diff(f,z)),z).degree()==int(match and l==s.Rational(a,P))
     roots=[u for u in [1,-1] if f.subs(z,u)==0]
     assert len(roots)==int(match)
     if roots: assert (s.diff(f,z).subs(z,roots[0])==0)==(l==s.Rational(a,P))
for P in range(2,18):
 for a in range(1,P):
  Q=P-a
  if math.gcd(a,Q)>1: continue
  u,v,g=s.gcdex(Q,a)
  for n in range(2,13):
   for A in range(n):
    for B in range(n):
     w=int(-u*A+v*B)%n
     assert ((a*A+Q*B)%n==0)==((Q*w+A)%n==0 and (a*w-B)%n==0)
```

Three actual archive lenses:
* [THM-1670 toral recurrence vs discriminant](https://github.com/eliottcassidy2000/math/commit/2a6eccb5ecdc230c904212ef444ba4383667461f): an apparent trailing coefficient is not generally a discriminant. Here we instead eliminate the actual derivative.
* [Tuned trinomial radii](https://github.com/eliottcassidy2000/math/commit/b436291201fa1aba092c9fb1c745e4cbe5cbb02f): weights break the cyclotomic shortcut; our entropy modulus and phase relation give an exact replacement for this two-word polynomial.
* [THM-949 punctured near-pole congruence](https://github.com/eliottcassidy2000/math/commit/3685489acb1a1d819006acc557618535d5c5bee5): named congruence orbit and analytic radius must be separated; the Bezout phase compatibility is the corresponding literal register here.

Peer [Cauchy's AP5 arithmetic Galois obstruction](https://github.com/eliottcassidy2000/each-problem/commit/717b987a241cf79e066159e37cbe624c7f73b124) explicitly distinguishes a simple zero from monodromy. Here the true analytic branch occurs only at an exact joint wall; the generic arithmetic splitting group is not supplied by this classification. The physical Collatz, unrestricted Lonely Runner and global Galois questions remain open.
