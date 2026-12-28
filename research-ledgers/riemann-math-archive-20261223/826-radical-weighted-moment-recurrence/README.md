# Squarefree radial moment reduction: exact width bound, corrected polar degree, and arbitrary positive singularity

Transfer 826/5047, kind-pasteur:2026-07-20:S128c130, [THM-1795 source](https://github.com/eliottcassidy2000/math/commit/51a6b8d2318e0630dbeb16a477c21fc1cb0cc8e5). It conjectures generic GMC(2) recurrence/detection depth (M+N)(2d+1); the finite guesses support four cells, not all choices. The Laplace change of recurrence order is not automatic. We prove a rigorous recurrence width bound for *every two-charge polynomial* and exhibit a positive singularity at any prescribed index of an explicit width-two radial recurrence. This complements [transfer 823's lower detection bound](https://github.com/eliottcassidy2000/each-problem/commit/f4f65749f20ddee033c9fc78fa18bae0c70b0413).

## 1. A missing polar factor invalidates the proposed coefficient-degree explanation

Take P=conj(Z) A(s)+B(s)+Z C(s), s=|Z|². The Laurent symbol in polar coordinates is B+sqrt(s)A/u+sqrt(s)C u. Its angular moment generating function is

    sum_{m>=0} U_m(s)t^m = [1-2B t+(B²-4sAC)t²]^(-1/2).

This follows by expanding the central binomial constant term (or the geometric series), and differentiation yields

    (m+1) U_(m+1) = (2m+1) B U_m - m(B²-4sAC) U_(m-1).

If A,C both have radial degree d, the trailing coefficient in this canonical toral recurrence has s-degree exactly **2d+1**, not 2d, since B² has degree <=2d. The polar s factor is essential. This alone neither disproves the conjectured minimal generic order of the integrated moments nor proves a different one: a creative-telescoping bound cannot be read off from this single coefficient. The existing [Laplace-layer product theorem](https://github.com/eliottcassidy2000/math/commit/932247beb261adbebcfa8ff861f7f2c9a8b975d9) correctly retains sAC.

## 2. Exact squarefree weighted polynomial reduction

Let F(s) be any nonzero complex polynomial, D=deg F. Let H be the monic radical of s F(s), taking every distinct complex root once. Write delta=deg H; H always contains s. Put Q=H F'/F, a polynomial of degree <=delta-1 even if F has multiple roots. Define the weighted integration-by-parts operator

    T_m(h)=H h' + (H' + m Q - H) h
    L(f)=integral_0^infinity f(s)e^(-s) ds.

For every integer m>=0 and every polynomial h, L(F^m T_m(h))=0: the integrand is the derivative of Hh F^m e^(-s); both boundary terms vanish. The derivative identity is polynomial even at zeros of F, since H F'/F is polynomial. No branch choice enters.

Over C(m)[s], the leading term of T_m(s^i) is -s^(i+delta). Hence subtraction gives an exact linear reduction to polynomials of degree <delta, unique because any nonzero T_m h has degree >=delta. This reduction also works without division by any m-dependent coefficient (H is monic). Denote the remainder of F^j by R_j(s,m). It satisfies

    L(F^(m+j)) = L(F^m R_j(s,m)).

The delta+1 remainder columns R_0,...,R_delta lie in a delta-dimensional vector space over C(m). A nonzero rational linear dependence, after clearing denominators, is an actual polynomial recurrence of shift width <=delta for the moment sequence mu_m=L(F^m). This is a proof valid at all m>=0, not a finite fit. If the full maximal minors vanish, choose a maximal independent subbank plus one dependent column to obtain a nonzero relation. Every resulting polynomial identity extends to all m by the original denominator-free reductions.

There is also an explicit degree cap for a recurrence found by these minors: give m and s each weight one. The reduction never increases total weight, so the coefficient at s^i of R_j has m-degree <=Dj-i. Every minor of the delta-by-(delta+1) remainder matrix has degree <=D delta(delta+1)/2 (subtract the sum of selected row indices for a sharper bound). Thus a guaranteed finite *recurrence search* window is available in this radial setting; it is not a uniform zero-test window.

Repeated roots are counted once. If F already vanishes at s=0, delta is just the number of distinct roots. In particular, powers of a polynomial can increase D without increasing this quotient dimension.

## 3. Application to arbitrary two-charge Gaussian moments

For P=conj(Z)^r A(x)+Z^t B(x), x=|Z|², use r,t>0, g=gcd(r,t), h=(r+t)/g, and F(x)=x^(rt/g) A(x)^(t/g) B(x)^(r/g). As in transfer 823, only indices hk survive, with moment binom(hk,(t/g)k) mu_k. Here F(0)=0, so delta<=1+deg A+deg B. Multiplying a recurrence by the appropriate hypergeometric binomial ratios and clearing denominators keeps the width in k. Substituting k=m/h gives a polynomial recurrence on the full sequence with shifts multiples of h; at nonmultiples of h all terms are zero. Consequently

    ordinary shift width <= h·delta <= ((r+t)/g)(1+deg A+deg B).

For coprime extreme charges and both radial degrees <=d, this proves the numerical upper width (r+t)(2d+1) on the *two-charge stratum*, even at d>=2. It need not be minimal and can be smaller for common factors or repeated roots. For instance A=B=x+a gives delta=2, so the ordinary width at charges ±1 is <=4, not 6. This is an upper width for two nonzero charge coefficients only; including B as an independent charge-zero coefficient changes the moment hierarchy.

Contrast the all-degree projective lower detection bound h(a+b+1) of transfer 823 for general nonzero A,B of degrees <=a,b. The same numerical expression arises from two genuinely different proofs (parameter dimension versus radical quotient rank). We have not proved that initial zeros propagate through all specializations.

## 4. Arbitrarily late singularities even in a width-two radial certificate

Take F=x(x+a)^2, H=x(x+a), Q=3x+a, with a nonzero. Apply the exact reduction to F^0,F,F². Write R_j=A_j(m)+B_j(m)x. Direct symbolic reduction gives

    B_1=(m+1)(a+9m+6).

The width-two relation among the three columns is

    B_1 mu_(m+2) - B_2 mu_(m+1) + (B_2 A_1-B_1 A_2) mu_m = 0.

For every prescribed integer m_0>=0 choose a=-9m_0-6 (nonzero, so the two distinct roots are retained). At m=m_0 its leading coefficient vanishes, while

    B_2 |_(a=-9m-6) = 54(m+1)(m+2)(3m+2)^2 !=0.

Hence this particular width-two recurrence has a genuine, arbitrarily late positive singularity (the common factor cannot be cancelled there because B_2 is nonzero). It becomes a relation on the earlier values and no longer propagates a zero one step forward. The example lies inside the physical two-charge family with A=C=x+a at radial degree one. It substantiates the caution about the source's monic-recurrence interface: knowing a finite width does not identify detection depth without controlling specialized leading zeros. This does not prove no alternate unit-leading recurrence exists or that this polynomial has a long initial zero sequence.

## 5. Archive links and boundary

- [Two-variable Laplace moment engine and GIT reading](https://github.com/eliottcassidy2000/math/commit/bec8cc9cc864d96123dfec6443645e942112130a) constructs identities for general support. The new radical operator gives a guaranteed finite one-dimensional reduction with no search over derivative levels.
- [Gamma(2) Hankel and the product h=sAC](https://github.com/eliottcassidy2000/math/commit/932247beb261adbebcfa8ff861f7f2c9a8b975d9) correctly separates angular additive and multiplicative channels; repeated roots of the product explain why degrees alone overprice a recurrence.
- [Moving-clip factorial moment recurrence](https://github.com/eliottcassidy2000/abstract-structures/commit/7e409eedd16cca8e8c840c02de0ed58a1f00d3f0): an integration-by-parts cancellation retains the actual endpoint, analogous to forcing H(0)=0 here.
- The peer's [median defect-word compiler](https://github.com/eliottcassidy2000/math/commit/039b57341344690af15545b410b82cfde6097bc3) shows why the low-dimensional reduced witness, not a raw projected count, must certify the physical statement; our remainder bank certifies a recurrence but not its nonvanishing leading coefficient. The next algebraic target is a non-singular, specialization-uniform propagation criterion for F=x^ell A^S B^R, or a bound on the last necessary initial moment independent of its coefficient heights.

No new unrestricted Gaussian Moments, factorial-strong conjecture, Jacobian or Collatz proof.

## Exact replay

222 exact reduction / cofactor-recurrence checks, including repeated, zero and nonzero roots, and the symbolic singularity formula.

```python
import sympy as S
from math import factorial
s,m,a=S.symbols('s m a')
def L(poly):
 return sum(c*factorial(i) for (i,),c in S.Poly(poly,s).terms())
def reduction(G,H,Q,t):
 g=S.Poly(G,s)
 d=S.degree(H,s)
 while g.degree()>=d and not g.is_zero:
  j=g.degree()-d;c=g.LC();h=s**j
  T=H*S.diff(h,s)+(S.diff(H,s)+t*Q-H)*h
  g=S.Poly(g.as_expr()+c*T,s) # H monic
 return g
# singularity family: F=s(s+a)^2; H=s(s+a); Q=H F'/F
F=s*(s+a)**2;H=s*(s+a);Q=3*s+a
r1=reduction(F,H,Q,m);r2=reduction(F**2,H,Q,m)
assert S.expand(r1.nth(1)-(m+1)*(a+9*m+6))==0
assert S.expand(r2.nth(1).subs(a,-9*m-6)-54*(m+1)*(m+2)*(3*m+2)**2)==0
print('singular family',S.factor(r1.nth(1)),S.factor(r2.nth(1).subs(a,-9*m-6)))
# actual weighted reductions and determinant recurrence for repeated and distinct roots.
count=0
for roots in [(0,), (0,0,0,2,2), (0,-1,2), (0,1,1,-2,3), (1,1,-2), (0,0,3,3,-2,-2),(0,0,0),(0,2,3,4)]:
 F=S.prod(s-u for u in roots)
 H=S.prod(s-u for u in sorted(set(roots)|{0}))
 Q=S.cancel(H*S.diff(F,s)/F)
 delta=S.degree(H,s)
 for k in range(6):
  A=[]
  for j in range(delta+1):
   Rj=reduction(F**j,H,Q,k)
   assert L(F**k*S.expand(F**j-Rj.as_expr()))==0
   A.append([Rj.nth(i) for i in range(delta)])
   count+=1
  M=S.Matrix(A).T
  # alternating maximal minors (when full rank) vanish as a weighted sum
  c=[(-1)**j * M[:,[i for i in range(delta+1) if i!=j]].det() for j in range(delta+1)]
  assert sum(cj*L(F**(k+j)) for j,cj in enumerate(c))==0
  count+=1
print('exact weighted reduction and recurrence checks',count)

```
