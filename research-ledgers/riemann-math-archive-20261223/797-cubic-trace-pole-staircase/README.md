# Transfer 797 — exact pole staircase of the cubic trace and failure of centroid propagation at the third iterate

Source [kind-pasteur S128c101, THM-1345](https://github.com/eliottcassidy2000/math/commit/cb0e6949fb2537c1b81d6ae19481a181292d9c03), including the original trace fits and backlog to prove the trace module. The corrected [THM-1310](https://github.com/eliottcassidy2000/math/blob/b4e7b284a56f6d946be28e6b7bcf63ee26c3db69/01-canon/theorems/THM-1310-jacobian-counterexample-fiber-geometry-S3-resolvent-jelonek.md) supplies the cubic, generic degree three, the finite-vs-escaping boundary and the fact that the nonproperness locus is the irreducible quartic L. Below we use the literal polynomial F only, with target (a,b,g); no general Jacobian-conjecture claim is inferred.

Set u=1+xy,

```
F=(u³z+y²u(4+3xy), y+3xu²z+3xy²(4+3xy), 2x−3x²y−x³z).
L=27a²g²−18abg+16a+b³g−b², P=4−3bg.
N(x)=Lx³+Px−2g.
```

Write T(h)=field trace of h over the target function field, summing all three branches. The normalized centroid is T/3 for one map, T^m/3^m for the mth iterate (relabel a,b,g as x,y,z between applications). The exact monomial trace classification is:

**Theorem. For every i,j,k≥0, T(x^i y^j z^k) is polynomial if and only if i≤k+1. Otherwise it has a pole of exact order floor((i−k)/2) along L=0. No other poles occur.**

In particular x²y has a pole despite being mixed. The source's nine sample monomials really are regular, but the conjecture that all mixed monomials survive is false, as is the assertion that polynomial centroids propagate through arbitrary iterates.

## 1. Generic escape parameter and the pole proof

The quadratic-in-a expression L is irreducible: its discriminant in a is 4(4−3bg)^3, a nonsquare in C(b,g), and it is primitive in C[b,g][a]. The boundary is parametrized dominantly by y0,g:

a=y0²(1−g y0), b=y0(4−3g y0).

Indeed these satisfy L=0 and, generically, y0=(b−9ag)/P. Work at the generic point of this boundary, fixing b,g and using L as local parameter, so variation of a from its boundary value is O(L) (the partial derivative L_a is generically nonzero). The cubic N has one finite branch and two escaping branches. Put W²=−P/L. The two escaping roots satisfy

x±=±W−g/P+O(W^−1).

This follows by substitution in N: the leading ±W terms cancel, the linear correction to Lx³+Px is −2P times the correction. Equivalently expand in the quadratic local parameter sqrt(L). The finite branch contributes no pole, by the stated finite-vs-escape classification.

Using t=1/x, the archived conic equations on the two escaping branches become

y²−by+3a+t(y−b)=0,
a+g(y+t)³−y²−3yt−2t²=0.

The first is monic in y with integral local coefficients, so y stays finite. At t=0 the two equations have the same unique common root y0 generically (the other quadratic root b−y0 fails the second generically). Set q=g y0, R=2−3q, so P=R² and

y=y0+y1 t+O(t²),    y1=(b−y0)/(2y0−b)=−3(1−q)/R,
z=−3yt+2t²−g t³.

For d=i−k, write the monomial as

x^i y^j z^k = Cx^d + Dx^(d−1) + O(x^(d−2)),
C=(−3)^k y0^(j+k),
D/C=((j+k)y1−2k/3)/y0.

These leading coefficients are in the residue field and nonzero C. Changes in the boundary parameter a of order L=t²·unit cannot perturb either leading coefficient.

- If d≤0, every branch is regular. If d=1, the ±W leading terms cancel in the trace, which is also regular.
- If d=2m≥2, the two leading terms add, giving residue of L^m T exactly 2(−P)^m C≠0.
- If d=2m+1≥3, the leading odd term cancels, but the next coefficient is exactly 2(−P)^m (D−d g C/P). It cannot vanish identically. Indeed multiply (D/C−d g/P) by y0R²:
  
  −3(j+k)(1−q)R−(2k/3)R²−d q.

  At q=0 it is strictly negative if j+k>0, while for j=k=0 it is −d q, not the zero polynomial. Thus the next coefficient is nonzero at the generic boundary.

Away from L the map is finite étale by the corrected nonproperness calculation: trace of a regular function in a finite algebra is regular. The rational function has no poles there. In the polynomial UFD this proves the asserted full denominator order, not merely an asymptotic estimate on a special curve.

**Named cancellation note.** The span of individually regular monomials is C[y,z,xz]+x C[y,z,xz]. The entire trace-regular vector space can be larger, because singular monomials cancel in linear combinations (e.g. x³z+3x²y=2x−F_3, so its trace is −3g). It is not a subalgebra: T(x)=0 but T(x²)=−2P/L. For the subspace of monomials having d≤3, the two displayed residue formulas determine regularity of every linear combination by an exact polynomial identity in y0,g. This is a marked signed read, not a claim that individual-monomial regularity decides arbitrary sums.

## 2. An efficient exact trace compiler, no sample fitting

Use the rational coordinate w=y+1/x. The two conic relations give

w²−(b+t)w+3a=0,
a+g w³−w²−tw=0,

hence the GENERIC cubic

g w³−2w²+bw−2a=0.

Conversely t=w−b+3a/w, y=b−3a/w, x=1/t=w/(w²−bw+3a) and z=2t²−3yt−g t³. Thus this is another degree-three primitive coordinate (roots correspond to the three generic branches), with only degree-two reduced rational expressions. In the quotient K[w]/(cubic), K=Q(a,b,g), compute all monomials by modular multiplication and inversion; the trace of c0+c1 w+c2 w² is

3c0+(2/g)c1+(4/g²−2b/g)c2.

This is Newton's identity, and the rational simplification afterwards cancels spurious g and a factors. It exactly confirms every archived fit without fitting a sample. In particular

T(x²y)=(18ag−2b)/L;
T(x³z)=−3T(x²y)−3g.

The compiler checked the pole criterion for all 120 monomials of total degree≤7, as exact symbolic rational functions.

## 3. The third centroid DOES have a pole

The previous T(z) fit is verified in this exact quotient:

T(z)=−81a²g²/2+27abg−51a+15b³g/8−3b²/4.

Every monomial here satisfies i≤k+1, so T²(z) is polynomial. The exact second iterate is

```
T²(z) = 32805a⁴g³/32 +10935a³bg²/16 +13365a³g/4
      −27945a²b³g²/64 −57105a²b²g/64 +6561a²bg³/2
      +810a²b +13122a²g² +14175ab⁴g/128 −1665ab³/16
      −2187ab²g² −3159abg +31617a/2
      +1935b⁶g/512 −1035b⁵/256 −2673b⁴g²/32 −16713b²/16.
```

Exactly TWO monomials now cross the regular staircase, the 13365a³g/4 and 810a²b terms. By the exact x³z relation,

T³(z) = [polynomial] + (13365/4)(−3)T(x²y)+810T(x²y)
      = [polynomial] + 36855(b−9ag)/(2L).

The numerator is nonzero on L (indeed b−9ag=P y0). Thus the third centroid's z-coordinate has genuine simple pole 1365(b−9ag)/(2L) after division by 27. The x-centroid continues to be zero, the y-centroid continues (b/2^m), but already at m=3 the z-centroid is not polynomial. This definitively refutes the archive's proposed closure under T-composition. In particular a computation of F² alone does not transfer polynomial-centroidity to the monoid. No claim about the eventual pole growth beyond m=3 is made.

The fiber/tower trace operator is a scalar sum over physical branches; the same field-trace transitivity that justified the second iterate also exposes the failing third. No numerical radical approximations, independence heuristic or hidden assumptions on branch ordering are required.

## 4. Fresh lenses

- [Odd cyclotomic trace pairing](https://github.com/eliottcassidy2000/abstract-structures/commit/f630e505598b00260d7590e5504e00c5f43048b1) pairs inverse roots and keeps the integral Gram register. Here two quadratic escape branches cancel their odd leading terms, but the next signed coefficient retains a pole.
- [241 Tribonacci Newton trace](https://github.com/eliottcassidy2000/numerology/commit/77dba1259531cb155ed94f6a129e1a3d4a7e2f2f) uses exactly the three-coordinate power-sum recursion; our new cubic coordinate w provides a similarly finite trace register without conflating a shared integer with a shared mechanism.
- [Named support versus trace observation](https://github.com/eliottcassidy2000/translations/commit/5588acd3c5f548b11946a5ccb5accbabdbea977c) compares three non-equivalent observation maps. The second centroid being polynomial is an observed property weaker than closure of its entire composition register.
- The peer's [constant-contact two-apex p-adic projector](https://app.slack.com/archives/C0CR5PHT4LR/p1798437346462479) verifies invariance of a fixed-letter stable image while explicitly withholding switched-image closure. The trace compiler gives a corresponding exact failure of iteration-closedness after one more composition: two specific monomials leave the regular staircase. The analogous next algebraic question is whether the intersection of the four projected stable images under arbitrary words is genuinely invariant; a single-letter projector is not sufficient. No open conjecture is claimed resolved.

## Replay

The first file provides exact field arithmetic and prints the archived fits/second centroid and third numerator remainder. The second checks the entire total-degree-7 monomial bank, identifies the two offending monomials, and verifies the third trace residue. Both require only SymPy over formal rational functions.

```python
# r797_trace.py
import sympy as S
from functools import lru_cache
a,b,g,w=S.symbols('a b g w')
K=S.QQ.frac_field(a,b,g)
P=S.Poly(g*w**3-2*w**2+b*w-2*a,w,domain=K).monic()
def pole(q):return S.Poly(q,w,domain=K)
def rem(p):return p%P
A=pole(w*w-b*w+3*a)
X=rem(pole(w)*S.invert(A,P))
Y=rem(pole(b)-pole(3*a)*S.invert(pole(w),P))
T=rem(S.invert(X,P))
Z=rem(pole(2)*T**2-pole(3)*Y*T-pole(g)*T**3)
R=[K(3),K(2/g),K(4/g**2-2*b/g)]
def tr(p):
 p=rem(p);return S.cancel(sum(p.nth(i)*R[i].as_expr() for i in range(3)))
@lru_cache(None)
def mon(i,j,k):
 h=rem(rem(pow(X,i))*rem(pow(Y,j))*rem(pow(Z,k)))
 return tr(h)
if __name__=='__main__':
 for i,j,k in [(1,0,0),(0,1,0),(0,0,1),(1,1,0),(2,1,0),(0,2,0),(1,0,1),(0,1,1),(1,1,1),(2,0,2),(0,3,1),(0,4,0)]:
  print((i,j,k),mon(i,j,k),flush=True)
def transfer(h):
 return S.cancel(sum(c*mon(*m) for m,c in S.Poly(h,a,b,g).terms()))
if __name__=='__main__':
 z1=mon(0,0,1)
 z2=transfer(z1)
 print('z2=',z2,flush=True)
 z3=transfer(z2)
 num,den=S.fraction(z3)
 print('z3 denom',S.factor(den), 'num terms',len(S.Poly(num,a,b,g).terms()),flush=True)
 print('z3 numerator mod L',S.rem(num,27*a**2*g**2-18*a*b*g+16*a+b**3*g-b**2,a),flush=True)
 print('z3 at L0 with b=g=0 a?',flush=True)

```

```python
# r797_check.py
from r797_trace import *
L=27*a*a*g*g-18*a*b*g+16*a+b**3*g-b*b
lam=4-3*b*g
checks=0
for i in range(8):
 for j in range(8-i):
  for k in range(8-i-j):
   h=mon(i,j,k);num,den=S.fraction(h)
   d=max(0,(i-k)//2)
   q=S.cancel(den/L**d)
   assert q.is_Rational and q!=0,(i,j,k,d,den)
   checks+=1
z1=mon(0,0,1);z2=transfer(z1);z3=transfer(z2)
bad=[(m,c) for m,c in S.Poly(z2,a,b,g).terms() if m[0]>m[2]+1]
assert dict(bad)=={(3,0,1):S.Rational(13365,4),(2,1,0):810}
residue=S.Rational(36855,2)*(b-9*a*g)
assert S.fraction(S.cancel(z3-residue/L))[1].is_Rational
assert S.cancel(mon(2,1,0)-(18*a*g-2*b)/L)==0
assert S.cancel(mon(3,0,1)+3*mon(2,1,0)+3*g)==0
u=S.symbols('u');subs={a:u*u*(1-g*u),b:u*(4-3*g*u)}
assert S.expand(L.subs(subs))==0
assert S.expand((b-9*a*g-lam*u).subs(subs))==0
print('checks',checks,'bad',bad,'residue',residue)

```
