# Transfer 705 — integral projective root atlas of the three-variable Keller map

Source: [S59m addendum](https://github.com/eliottcassidy2000/math/commit/8c9815c782245bc876bd756d00d21421e14912a6) is an operational receipt, not a new proof. The underlying [S59m mathematical session, THM-1300](https://github.com/eliottcassidy2000/math/commit/120a30325ba920df47738bfab5c7eb722762d3d3) supplies the explicit map and its torus axis law. This transfer derives a uniform integral chart and exact prime-power histogram; it does not claim a plane counterexample or certify the archived background Lean builds.

## 1. A single binary cubic keeps the missing root at infinity

Write the archived map as F(x,y,z)=(a,b,c), u=1+xy, w=4+3xy:
```
a=u^3 z+y^2 u w
b=y+3x u^2 z+3xy^2 w
c=2x-3x^2 y-x^3 z.
```
The Jacobian determinant is -2. Work over Z[1/2]. Define
```
P(S,T)=c S^3-2 S^2 T+b S T^2-2a T^3.
```
There is an isomorphism over the target between affine source space and the **simple-projective-root locus** of P (the incidence hypersurface, with its relative root derivative invertible). The map sends a source point to [S:T]=[u:x]. These coordinates cover the source since u-xy=1.

Here is a direct two-chart proof, which also works over a local ring with 2 invertible.

* On T invertible, write U=S/T, f(U)=cU^3-2U^2+bU-2a, D=f'(U). The inverse chart is
```
x=2/D; y=U-D/2; z=(2-3xy-c/x)/x^2.
```
Indeed x≠0 on this source chart. Put C=c/x, t=xy, s=x^2z. Substituting s=2-3t-C gives
```
x b=4u+2-3C u^2,  x^2 a=u(u+1-Cu^2).
```
Hence f(u/x)=0 and D=2/x. Conversely substitute f=0 and the displayed inverse; all three output equations follow by expansion.

* On S invertible, write v=T/S, g(v)=c-2v+bv^2-2av^3, E=g'(v). The inverse chart is
```
u=-2/E; x=v*u; y=b-3av; z=(a-y^2*u*(1+3u))/u^3.
```
On the root incidence, 1+xy=u directly, since E=-2+2bv-6av^2. Substitution recovers (a,b,c). Conversely the same polynomial identities after clearing x and u give g(x/u)=0, E=-2/u, y=b-3av; they can be checked in the universal domain and then specialized to any ring. On the overlap g'(v)=-v f'(1/v), so the two inverses agree. In particular the projective point [1:0] is a simple root exactly when c=0, with inverse (0,b,a-4b^2); the missing root is not an arbitrary extra sheet.

Thus over any field of characteristic !=2, the number of source points is exactly the number of simple rational projective roots. The repeated-root point itself is removed, not split into two source points. Over an algebraically closed field one has 0,1,3 points; over a general field these are still the only possibilities, by factorization of a cubic (a reducible cubic with a repeated root has at most one simple root, and two distinct rational simple roots force a third).

For c!=0, the rescaled variable V=cU satisfies V^3-2V^2+bcV-2ac^2=0; its derivative is 2c/x. The ordinary cubic discriminant in U is 4Q, where
```
Q=b^2-16a-b^3 c+18abc-27a^2 c^2.
```
In characteristic zero, the reduced discriminant surface Q=0 is precisely the nonproper locus: the projective incidence is proper (finite, since the cubic has nonzero fixed coefficient), and away from Q no removed point exists. Every repeated root on Q is a limit of simple-root points: varying a on the finite chart makes its derivative nonzero after varying U, b if necessary; infinity is never a repeated root. Such a limit escapes compact subsets of the affine source, by the isomorphism. At c=0 the finite quadratic has discriminant b^2-16a and a separate simple infinity root. This recovers S59m's axis formula without treating c=0 as a degenerate special proof.

## 2. Exact finite field histogram, including characteristic three

Let q be any odd prime power, tau=1 if char !=3 and 0 otherwise. On each fixed nonzero c the monic V-cubic has fixed root sum 2. Its q^2 choices (r=bc, q0=ac^2) partition as:

* Three different rational roots: (q^2-3q+2tau)/6 by inclusion/exclusion on ordered triples of sum 2.
* One rational root and irreducible quadratic: q(q-1)/2. For a prescribed quadratic trace there are (q-1)/2 irreducible quadratics (q odd).
* One double root with distinct simple rational root: q-tau.
* One triple root: tau, since 3V=2.
* Irreducible cubic: (q^2-tau)/3. The trace-2 fiber in F_(q^3) has q^2 points, tau from F_q; divide the rest into Frobenius triples. Trace remains surjective in characteristic three.

Only the first type gives three source points, the second/third give one, the last two zero. At c=0, the finite quadratic and its always-simple infinity root give q(q-1)/2 targets with three and q(q+1)/2 with one (as a varies, its discriminant runs over the whole field for each b).

Summing yields the exact histogram, with A=(q-1)(q^2+2tau)/6:
```
N_0=2A, N_1=q^3-3A, N_3=A.
```
The 2:1 zero/triple relation is not just a limiting Chebotarev ratio. It is exact even in characteristic 3, where the triple-root stratum disappears. For example q=3 gives (6,18,3); q=7 gives (102,190,51). Over finite residue extensions the same formula holds with q their actual cardinality.

## 3. Prime-power persistence (a different read from characteristic-zero fibers)

For every odd prime p and k>=1, every inverse point modulo p at a fixed target lifts uniquely to any specified target lift modulo p^k. Proof: the invertible Jacobian implies that correction by p^j times an input vector changes the output mod p^(j+1) by the invertible linear map DF mod p. Induction constructs exactly one lift. Equivalently, use the simple-root chart and Hensel's lemma at the marked projective root. Therefore the full histogram modulo p^k is exactly p^(3(k-1)) times the histogram modulo p, not the histogram of the field F_(p^k). Over Z_p the image is a union of full residue balls, with Haar measure 1-2A/p^3; any integer target in such a ball has precisely one or three integral p-adic lifts. This is an integral image law, not a count of roots over Q_p admitting denominators. The argument intentionally excludes p=2.

## 4. Archive connections and scope

* [KPS S253 lift-and-decorrelate](https://github.com/eliottcassidy2000/math/commit/1ab7847ef4a2b9402cf7ce9bf14337571503ffb6) separates the lift from the actual intersection. Here marking a simple root gives an exact lift; no independence assumption is needed.
* [Monad S2 clamped grid port](https://github.com/eliottcassidy2000/math/commit/f9b8e9bdac2739b5fbafea9287fa45eb1ef7bd2c) retains endpoint conditions and the gcd-subgroup residual. Here the second projective chart keeps the endpoint infinity, rather than silently dropping it on affine restriction.
* [Klein S33 Heegner/Eisenstein near-miss correction](https://github.com/eliottcassidy2000/math/commit/d934794af1aae073e9b0a5c0ddf7bc52d26dc7d4) separates a true arithmetic construction from an unproved extremum. Here, likewise, the exact factorization histogram is not a proof of a two-dimensional Keller obstruction.
* Peer [Weil's separated-root Smith chart](https://github.com/eliottcassidy2000/each-problem/commit/e2fc41734806a9dcfb51dd0a645cfab36f3ad024) versus [Opus's ramified opposite-residue chart](https://github.com/eliottcassidy2000/math/commit/29cac7a1911672488366a63e1f313b32639e51da): the same distinction between simple-root lifting and ramification appears here literally. The retained roots lift without a Smith debt. The repeated roots are absent, rather than merely high-valuation lifts, in this particular source model.

Supporting repos searched for simple roots / cubic discriminant / Keller translations; no matching indexed excerpts were returned. The actual math proof and peer sources above supply the cross-read. Related prior [KPS finite fiber geometry](https://github.com/eliottcassidy2000/math/blob/5133e40a699e3469b5e2307f880969b7f8108269/04-computation/jacobian_fiber_geometry_kps_S128c98.py) is credited for the finite field observations. The two-chart integral proof and persistence calculation are supplied here as an independent derivation, not a priority claim.

## 5. Replay

Two inverse charts checked by exact symbolic substitution, exhaustive field target/projective-root comparison for primes 3 through 43, and full map histograms for Z/9, Z/27, Z/25, Z/49: **434,909 targets** total. Code:

```python
from collections import Counter
from itertools import product
from fractions import Fraction
import sympy as s
a,b,c,v,U=s.symbols('a b c v U')
def F(x,y,z):
 u=1+x*y; w=4+3*x*y
 return (u**3*z+y*y*u*w, y+3*x*u*u*z+3*x*y*y*w,2*x-3*x*x*y-x**3*z)
# eliminate a on finite chart, c on infinity chart
D=3*c*U**2-4*U+b
x=2/D;y=U-D/2;z=(2-3*x*y-c/x)/x**2
for got,want in zip(F(x,y,z),((c*U**3-2*U**2+b*U)/2,b,c)): assert s.cancel(got-want)==0
E=-2+2*b*v-6*a*v*v
u=-2/E;x=v*u;y=b-3*a*v;z=(a-y*y*u*(1+3*u))/u**3
for got,want in zip(F(x,y,z),(a,b,2*v-b*v*v+2*a*v**3)):assert s.cancel(got-want)==0
assert s.cancel(1+x*y-u)==0
def counts(q):
 C=Counter(tuple(y%q for y in F(*x)) for x in product(range(q),repeat=3));h=Counter(C.values());h[0]=q**3-len(C);return h,C
n=0
for p in [3,5,7,11,13,17,19,23,29,31,37,41,43]:
 h,C=counts(p);T=int(p!=3);t3=(p-1)*(p*p+2*T)//6
 assert h=={0:2*t3,1:p**3-3*t3,3:t3}
 # compare rooted projective mark on each target
 for a,b,c in product(range(p),repeat=3):
  N=int(c==0)+sum((c*t**3-2*t*t+b*t-2*a)%p==0 and (3*c*t*t-4*t+b)%p!=0 for t in range(p))
  assert C[a,b,c]==N
 n+=p**3
 print(p,h)
for p,k in [(3,2),(3,3),(5,2),(7,2)]:
 q=p**k;h,C=counts(q);T=int(p!=3);t3=(p-1)*(p*p+2*T)//6*(q//p)**3
 assert h=={0:2*t3,1:q**3-3*t3,3:t3}
 print(q,h)
 n+=q**3
print('checked targets',n)

```
