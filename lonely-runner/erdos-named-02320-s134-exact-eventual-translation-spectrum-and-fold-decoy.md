# S134 — exact eventual translation spectrum for ANY finite integer shape; parity and the invisible fold ledger

Source [codex S134](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48190-L48196), [bigraded relation scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_bigraded_relation_signature_codex_s134.py): additive collisions alone cannot price loneliness; distinguish visible a+b=c from balanced a+b=c+d. Here even the combined nonmetric relation ledger has an exact infinitely varying physical spectrum.

## Theorem
Let A={0=a0<a1<...<a_{k−1}=D} be an integer shape, k≥2. Let g=gcd(A), d_i=(a_i−a_{i−1})/g, s=max d_i. Choose any Bezout coefficients b_i with sum b_i d_i=1 and set B=sum |b_i|. For positive integer c satisfying **2c≥B s D**, put h=gcd(c,g), Q=g/h. Then
```
M(c+A) = 1/2                          if Q even,
M(c+A) = 1/2 − D h/[2g(2c+D)]         if Q odd.
```
For even Q, all maximizing times modulo1 are t=j/g with cj/g≡1/2 mod1, exactly h. For odd Q and strict 2c>B s D, the only maximizing times are
```
t = j/g + (m+1/2−cj/g)/(c+D/2) mod1,
|m+1/2−cj/g| = h/(2g),
j=0,...,g−1, m integer.
```
There are exactly 2h. Thus the eventual physical symmetry is a genuine finite parity clock plus a rational height scale, not just a balanced sumset.

### Proof
Set d*=dist(1/2, (c/g)Z)=0 if Q even, h/(2g) if Q odd. This follows from the image of multiplication by c on Z/gZ, a mesh h/g. Choose a nearest point cj/g to a half integer m+1/2. At the displayed t, the endpoint phases before reduction are m+1/2±(D/2)(t−j/g), up to integer differences from a_i j/g, and all interior phases lie between. Hence M≥1/2−D d*/(2c+D). For d*=0 this is already maximal; if M=1/2 every difference a_i t integral, hence gt integral by Bezout, giving exactly the h stated phases.

For d*>0, suppose a better time exists, with clearance M' and safe interval width w=1−2M'<2D d*/(2c+D)≤D/(2c+D). For t represented modulo1, every adjacent difference has ||d_i gt||≤w, as both phases are in that common interval. Bezout gives ||gt||≤Bw; write gt=j+u, |u|≤Bw. Since d_i|u|≤sBw<1−w by the height bound, the physical phase difference cannot be d_i u±1 (its size would exceed w). More generally no nonzero integer correction is possible. Thus every consecutive phase difference is exactly d_i u. The endpoint separation is (D/g)|u|≤w.

Let z be the physical midpoint of the endpoint phases; |z−1/2|≤(w−(D/g)|u|)/2. Modulo integers it equals cj/g+(c/g+D/(2g))u. Consequently
d* ≤ |z−1/2| + (c/g+D/(2g))|u|
   ≤ w/2+(c/g)|u|
   ≤ w(2c+D)/(2D),
contradicting the strict improvement. Under strict height inequality the same nonwrapping argument holds also at equality. The final two inequalities must both saturate: |u|=gw/D, z=1/2 and the chosen grid point must be nearest to a half integer. This gives exactly the displayed times. There are two nearest mesh residues (if Q=1, one residue with two nearest half integers); each has h preimages, giving 2h distinct times, since displacement <1/(2g) from its center when 2c>BsD. QED.

For A={0,...,k−1}, g=B=s=1; this gives the **exact** M=c/(2c+k−1) for c≥(k−1)/2, not just a lower bound. If c>(k−1)/2 the only maximizing times are ±1/(2c+k−1). This extends the [S47 all-order rational witness classifier](https://github.com/eliottcassidy2000/each-problem/commit/1960c9a52a265347b86fcd3440d724a13ca2c93c). 450 exact maxima and 74 optimizer-count controls, no exceptions. This is not a claim for all small translations.

## Exact fold/collision budget on shifted AP
On S={c,c+1,...,c+k−1} for c≥1, let L=max(0,k−1−c). Distinct unordered pairs i<j with i+j≤L give visible a+b=c' in S. Thus the exact visible-fold count is floor((L+1)^2/4) for c≤k−1 and zero thereafter, equivalently floor(max(0,k−c)^2/4). Restricted sum support always 2k−3. Total unordered equal-sum pair collisions, independent of c, are
- k=2m: 4*C(m,3)+C(m,2);
- k=2m+1: 4*C(m,3)+3*C(m,2).
Indeed initial sum multiplicities at sums r=1..k−1 are floor((r+1)/2), then reflect. Visible collision count is sum_{r=1}^L C(floor((r+1)/2),2), namely 2*C(m+1,3) at L=2m and 2*C(m,3)+C(m,2) at L=2m−1. Hidden count is the difference.

For k13 at c1 visible folds36; c10 gives2 and no visible balanced collisions, hidden125, exactly S134; c≥12 visible folds zero for all. Yet for c≥13 actual M=c/(2c+12) strictly increases to1/2. Thus even the combined relation-visibility ledger cannot recover quantitative loneliness.

This persists against *every fixed finite modulus panel*: take a primitive shape g=1, c>D and c in one residue class modulo the product of all panel moduli and D, coprime D. All visible folds (and visible collision pairs) vanish; all balanced collision relations, full difference autocorrelation, and named residues at every panel modulus are constant along the ray. Reduced optimum q=2c+D>max S; exact denominator blocker count remains0. The actual M strictly varies and the Kpq rank is eventually on the same nonplanar branch. The excluded metric coordinates p,q must remain outside this finite signature. No claim of an LRC counterexample: these are loose families, not hard near-floor atoms.

## Three historical joins and peer
- [S182 Schur triples/resonance vs doubling](https://github.com/eliottcassidy2000/math/commit/5820f9dba81eb5824034c55257dee466f6992fb0): it rightly distinguished order3 from balanced order4; here after all order3 folds disappear, exact heights still matter.
- [Marked lattice gluing by unit-phase Bezout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a): named Bezout witness gives a concrete conductor instead of a scalar existence claim; here its ℓ1 cost times the largest adjacent gap bounds when torsion charts are exact.
- [Prouhet integral polynomial Bezout decoder](https://github.com/eliottcassidy2000/math/commit/591ebeee8c7af331e4737723b0300a436ab4293d): translation loses an anchor factor even when gcd information survives. Here all pairwise balance survives translation but a named absolute midpoint recovers the lost position.
- Peer [KPS S127 correction to residual guards](https://github.com/eliottcassidy2000/each-problem/commit/0d161bd0e6d4d254224a98d7c549fc61e65236eb) and [S126 physical PRIMEGAME balance](https://github.com/eliottcassidy2000/each-problem/commit/6a3180c8206e130a70578ddafaa9fcb551193462): gcd normalization and the distinction between scalar certificate and actual size/height are essential. Our theorem does not reassert AP-only rigidity.

## Exact replay
```python
from fractions import Fraction as F
from itertools import combinations,combinations_with_replacement
from math import gcd,ceil
from functools import reduce
import random
def bez(a,b):
 if b==0:return (a,1,0)
 g,x,y=bez(b,a%b);return g,y,x-(a//b)*y
def coeff(A):
 gaps=[y-x for x,y in zip(A,A[1:])]
 g=reduce(gcd,gaps);G=[d//g for d in gaps]
 z=G[0];B=[1]
 for d in G[1:]:
  z,u,v=bez(z,d);B=[u*b for b in B]+[v]
 assert sum(x*y for x,y in zip(G,B))==1
 return g,max(G),sum(map(abs,B))
def pred(A,c):
 g,s,B=coeff(A);D=A[-1];h=gcd(c,g)
 return F(1,2) if (g//h)%2==0 else F(1,2)-F(D*h,2*g*(2*c+D))
def norm(x):
 r=x%1;return min(r,1-r)
def exact(S):
 cand={F(j,u+v) for u,v in combinations_with_replacement(S,2) for j in range(1,(u+v)//2+1)}
 return max(min(norm(v*t) for v in S) for t in cand)
random.seed(134)
checks=0
for n in range(2,7):
 for _ in range(30):
  A=[0]+sorted(random.sample(range(1,15),n-1));g,s,B=coeff(A);c0=max(1,ceil(F(B*s*A[-1],2)))
  if c0>160:continue
  for c in range(c0,c0+3):
   assert pred(A,c)==exact([c+a for a in A]),(A,c,pred(A,c),exact([c+a for a in A]))
   checks+=1
# explicit g odd vs even
for A in [[0,2,4,6],[0,6,12],[0,4,10],[0,3,9,12],[0,4,8,12]]:
 for c in range(max(1,ceil(F(coeff(A)[1]*coeff(A)[2]*A[-1],2))),max(1,ceil(F(coeff(A)[1]*coeff(A)[2]*A[-1],2)))+6):
  assert pred(A,c)==exact([a+c for a in A]); checks+=1
print(checks)
random.seed(134);optchecks=0
for _ in range(80):
 n=random.randrange(2,6); A=[0]+sorted(random.sample(range(1,13),n-1));g,s,B=coeff(A);D=A[-1];c=1+(B*s*D)//2
 if c>80:continue
 S=[c+a for a in A];cand={F(j,u+v) for u,v in combinations_with_replacement(S,2) for j in range(1,u+v)}
 m=pred(A,c); opt={t for t in cand if min(norm(v*t) for v in S)==m};h=gcd(c,g)
 assert len(opt)==(h if g//h%2==0 else 2*h)
 optchecks+=1
print(optchecks)

```
