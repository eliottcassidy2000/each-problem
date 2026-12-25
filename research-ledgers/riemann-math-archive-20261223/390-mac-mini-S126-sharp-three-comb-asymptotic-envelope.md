# Transfer 390 — Mac-mini S126: sharp asymptotic three-comb enhancement, complete relation-line extrema

Source [S126 / THM-926](https://github.com/eliottcassidy2000/math/commit/b688554cf4662fea9bb2d7d827651e9d078dddec), and [original THM-897 level-five wall](https://github.com/eliottcassidy2000/math/blob/c77241c9dbcd16e8188f96889ed688aef4fb4857/01-canon/theorems/THM-897-level5-wall-triple-beat.md). The source's resonance identity and individual-line bounds are valid; checking ten battery cases with an extra numerical slack factor is not a bound on the sum of all nonparallel lines. We obtain a rigorous uniform asymptotic bound on the entire enhancement, with **both sharp endpoints**, and exact finite c0 completion through spread 12 including the sixth prefix speed.

## 1. Comb notation and absolute expansion

Let b=2/13 and f=1_{||x||<=b/2}. For distinct positive speeds 0<a<d<c with gcd(a,d,c)=1, write mu2=integral f(a t)f(d t) and mu3=integral f(a t)f(d t)f(c t). Set F(y)=f(y1)f(y2)(f(y3)-b), so Delta=mu3-b mu2 is its integral on the orbit. Its Fourier expansion has h3!=0 and h·(a,d,c)=0. The coefficients for all-nonzero coordinates are bounded by 1/(pi³|h1h2h3|). Sort by max norm dyadic shells: one largest coordinate is determined by the two others, and the shell sum is bounded by a constant times squared harmonic sum divided by shell radius; summable over shells. The support-two lines are absolutely summable by reciprocal squares. This justifies the source's exact identity via tensor Fejér means and dominated convergence at all but finitely many boundary points.

For a primitive relation k, the integral on H(k)={y:k·y=0 mod1} picks exactly the characters h in Zk. On full-support k it gives Haar triple mass M(k) minus b³ (because all pair projections of Haar are uniform). On a support-two relation joining coordinate 3 to i=1 or 2 it is b times the pair covariance E[f(yi)f(y3)]-b². On a relation in coordinates 1,2 only it is zero. Thus the missing step is to control the mass away from the chosen line, not merely bound that line.

## 2. Exact extrema on every primitive relation line

For the pair Haar mass of coprime distinct positive ratio p:q, the absolute difference from b² is at most 1/(3pq), by the Fourier 2 zeta(2) coefficient. Exact endpoint integration over the 52 ratios of product <=35 finds min=1/78 at (1,12), max=1/13 at (1,2). For product >=36 the analytic bound is strictly inside those extrema. Hence both pair bounds are globally exact. (A pair with identical speeds is deliberately excluded.)

For full support k, because f is even all signs are irrelevant. Write K_i=b|k_i| and L=sum K_i. Under ordinary uniform measure the event of three bad phases has mass b³; conditional on that event the weighted sum k·y is a sum of independent uniforms on [-K_i/2,K_i/2]. Its translated density on [0,L] is the familiar elementary inclusion-exclusion polynomial:
```
p(z) = Σ_(J subset {1,2,3}) (-1)^|J| (z-Σ_(i in J)K_i)_+² / (2 Π_i K_i).
M(k)=b³ Σ_(m integer) p(m+L/2).
```
This also follows by Fourier inversion of the continuous periodized density. The archived individual-line bound gives |M(k)-b³| < (5/54)/|k1 k2 k3| using pi>3 and zeta(3)<5/4. For product >=64 this error is smaller than both margins to the proposed extrema.

Enumerate all 164 sorted positive primitive triples with product <=63 by exact rational arithmetic. The result:
```
min M = 4/1859 at (1,1,11); max M = 3/169 at (1,1,1).
```
In particular full-supported relation line enhancement factors lie in [13/22,39/8]. For a support-two relation involving coordinate 3, the corresponding limiting factors are [13/24,13/4] by the pair bounds. Combining all types,
```
b*(1/78-b²) <= integral_H(k) F <= 31/2197.
```
These line extrema alone still do not prove a whole-plane inequality at finite speeds.

## 3. Uniform whole-plane control by conditional grids

Apply the [rotated-square and conditional-circle construction](https://github.com/eliottcassidy2000/each-problem/commit/cccef366d7c0c03ad1e784e8fd818d9182896793). For clarity, any primitive relation k=(u,v,w) satisfies g=gcd(u,v)>0, g|c, and conditioning on y3=x gives g circles with primitive tangent (v/g,-u/g). The actual orbit at that fixed y3 consists of c distinct points, c/g equally spaced in each component. A circle step-function average on an M-site grid differs from Haar by at most total jump variation/(2M) via the centered discrepancy sawtooth.

On each slice, the only moving jumps of F are the two boundaries in each of y1,y2. Taking total over components, y1 crosses each boundary |v| times, y2 crosses |u| times. Each absolute jump is at most |f(x)-b|. Integrating x gives 2b(1-b), so
```
|Delta - integral_H(k) F| <= 2b(1-b)(|u|+|v|)/c.
```
No assumption about independent Fourier modes or unsigned line cancellation is made. This all-speed bound is weaker than some ideal acceleration rates, but it directly controls the whole off-line *signed* remainder.

Pigeonhole the integer pairs (r,s) in the rotated square of diameter floor(sqrt(2c)), as in transfer 383; after dividing by the gcd, one primitive relation satisfies |u|+|v|<=sqrt(2c). Thus for every distinct positive primitive triple,
```
 b*(1/78-b²) - 2 sqrt(2)b(1-b)/sqrt(c)
 <= Delta <= 31/2197 + 2 sqrt(2)b(1-b)/sqrt(c).
```
This is a new complete additive asymptotic envelope, independent of shortest multiplicative product.

## 4. Sharp asymptotic ratio range [13/24,39/8], including the denomenator

We must not replace mu2 by b² without checking it. Reduce the pair a,d to coprime p:q. If pq<=sqrt(c), use the actual pair-only relation (q,-p,0) in the conditional-grid estimate; its Haar centered integral is exactly zero, |q|+|p|<=pq+1, giving |Delta|<=2b(1-b)(sqrt(c)+1)/c. Since mu2>=1/78, the relative enhancement is 1+O(c^-1/2).

Otherwise pq>sqrt(c), and the pair Fourier estimate gives |mu2-b²|<1/(3sqrt(c)). Divide the whole-plane additive envelope by b mu2. Uniformly as c grows over distinct primitive triples,
```
 13/24 - O(c^-1/2) <= mu3/(b mu2) <= 39/8 + O(c^-1/2).
```
Both constants are sharp as asymptotic extrema:
- (n,n+1,2n+1) has relation (1,1,-1), so the centered integral tends to 31/2197 and mu2 tends to b². The ratio tends to 39/8=4.875. This has speeds of comparable size, so a universal asymptotic bound of 3.25 is not valid even in that comparable-scale family.
- (n,6n+1,12n) has relation (12,0,-1) and pair reduced ratio 1:12 between first and third; the first two speeds have gcd1 and product growing. Its ratio tends to 13/24=0.541666... . These speeds have bounded ratio 12. The primitive requirement avoids artificial common-dilation sequences.

Both endpoints follow directly from the fixed-relation conditional-grid error O(1/c), or equivalently convergence of the orbit measure to Haar on its limiting relation torus. Exact sample ratios for the upper family at n=20,50,100,500,1000,5000 are 4.77317, 4.87471, 4.87283, 4.87479, 4.87501, 4.87500. Finite values can slightly exceed the limiting maximum. This is not asserted to be the optimal finite-speed bound or sufficient to close an arbitrary order-five Bonferroni wall; the source's ten-row battery alone is not an all-speed proof.

## 5. Sixth prefix speed and expanded midpoint certificate

The [Bohr/torsion proof](https://github.com/eliottcassidy2000/each-problem/commit/ffc43da099127c22f0f20d9c53a189aaf69eb5f1) applies unchanged to P={1,...,6}: no speed divisible by seven, and the distinct coordinate budget d<=11 gives the uniform continuum floor 2/14^11 for all integer offset sets of size <=6. This is far weaker numerically than the bounded scan, but independent of spread.

Rerun the exact spread-12 table including all six prefix gates. For k=5 the sixth prefix minimum is 97/420 at E=(0,2,4,6,8); k=6 gives **1/6** at E=(0,2,4,6,8,10), below the source's 17/84 which used spread 8. No counterexample to continuum positivity. Retaining the exact interval component count, the maximum R/rho* becomes 12936/169<77. All V>max E up to floor(R/rho*) are checked (39,287 shape/grid pairs for largest core), showing 105 zero cases, last V=27, attained at E=(0,3,6,8,9,12) and (0,3,6,9,11,12). Hence all these shapes have good midpoints whenever V>=28, and smaller prefix cores inherit the result. This is for spread<=12 only. The previous mixed-alias counterexample still rules out the coordinate-only large-spread ET step.

## 6. Archive connections

- [Discrete Gram determinant before analytic optimization](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/discrete-gram-determinant/archive-notes.md): discrete relation lines must be classified before transferring a norm bound back to physical data. Here the density polynomial distinguishes each named primitive kernel before the full-plane estimate.
- [Virasoro grading 39](https://github.com/eliottcassidy2000/math/blob/dcbb7ffa8ab0eb8607cb516cd801a0061be66c0c/04-computation/quantum_transfer_s44/orders_67_D40.out), via [numerology 39](https://github.com/eliottcassidy2000/numerology/blob/main/39/README.md): its order-resolved four-dimensional kernel is an independent occurrence, not a derivation of the 39/8 enhancement. Both suggest retaining a labeled kernel instead of only its rank.
- [Zero-multiplicity cone](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/zero-multiplicity-cone.md): a finite exact inequality certificate proves its stated implication, not every desired arithmetic consequence. The three-comb envelope is similarly not itself a proof of higher-order intersection control.
- Peer [rank-one marked affine projector](https://github.com/eliottcassidy2000/math/commit/0b7b4dda5f6fb25cc000a18184ad22dde16ed81f) keeps actual intercepts within an eigenline, whereas our Haar relation line retains its exact density. Can multi-line conditioning provide a sharp finite-speed cutoff for the three-comb ratio, rather than only the asymptotic endpoints?

## Exact replay

```python
from fractions import Fraction as F
from math import gcd,lcm,prod,isqrt
from itertools import product,combinations,combinations_with_replacement
b=F(2,13);lam=b/2
def mu(v):
 L=13*lcm(*v);p=sorted({0,L}|{k*(L//(13*w)) for w in v for k in range(13*w+1)})
 return F(sum(y-x for x,y in zip(p,p[1:]) if all(min(((x+y)*w)%(2*L),2*L-((x+y)*w)%(2*L))*13<=2*L for w in v)),L)
pairs=[(mu((a,d)),a,d) for a in range(1,36) for d in range(a+1,35//a+1) if gcd(a,d)==1]
print('pair',len(pairs),min(pairs),max(pairs))
def line(k):
 K=[b*abs(x) for x in k if x];L=sum(K);d=len(K)
 # density at zero modulo 1 evaluated at integer points inside its support (shift by L/2).
 # if support 2, remaining coordinate supplies independent b factor.
 vals=F(0)
 from math import floor,ceil,factorial
 for j in range(-ceil(L/2),ceil(L/2)+1):
  z=j+L/2
  vals+=sum((-1)**sum(e)*max(0,z-sum(x*y for x,y in zip(e,K)))**(d-1) for e in product((0,1),repeat=d))/(factorial(d-1)*prod(K))
 return b**3*vals
for k in combinations_with_replacement(range(1,6),3):
 if prod(k)<=5 and gcd(*k)==1:
  print(k,line(k),line(k)-b**3)
# exact fixed-two-log-independent limit attained in primitive family.
for n in (20,50,100,500,1000,5000):
 v=(n,n+1,2*n+1);m2=mu(v[:2]);m3=mu(v);R=m3/(b*m2)
 print(v,'dev',m3-b*m2,'ratio',R,float(R))

C=[]
for a in range(1,5):
 for d in range(a,9):
  for c in range(d,63//(a*d)+1):
   if gcd(a,d,c)==1:C.append((line((a,d,c)),(a,d,c)))
assert len(C)==164
assert min(C)==(F(4,1859),(1,1,11)) and max(C)==(F(3,169),(1,1,1))
assert min(pairs)[0]==F(1,78) and max(pairs)[0]==F(1,13)
```

Six-prefix continuum table:
```python
from itertools import combinations
from fractions import Fraction as F
from math import lcm
S=12;L=14*lcm(*range(1,S+1))
def table(E):
 wall={0,L}
 for u in range(1,7):
  for j in range(u):
   wall.add((14*j+1)*(L//(14*u)));wall.add((14*j+13)*(L//(14*u)))
 for d in {b-a for a,b in combinations(E,2)}:
  for j in range(d):
   for t in (0,2,5):wall.add((7*j+t)*(L//(7*d)))
 a=sorted(wall);tot=[0]*6
 for x,y in zip(a,a[1:]):
  p=sorted((e*(x+y))%(2*L) for e in E)
  gaps=[b-a for a,b in zip(p,p[1:])]+[2*L+p[0]-p[-1]]
  if 7*max(gaps)<=4*L:continue
  for u in range(1,7):
   z=u*(x+y)%(2*L)
   if 7*min(z,2*L-z)<L:break
   tot[u-1]+=y-x
 return tuple(F(z,L) for z in tot)
for k in range(2,7):
 vs=[(0,)+r for r in combinations(range(1,S+1),k-1)]
 vals=[(table(v),v) for v in vs]
 print('k',k,'shapes',len(vs),flush=True)
 for j in range(6):
  m=min(z[j] for z,v in vals);arg=[v for z,v in vals if z[j]==m]
  print(j+1,m,len(arg),arg[:8],flush=True)

```
Exact midpoint cutoff:
```python
from itertools import combinations
from math import lcm
from fractions import Fraction as F
S=12;D=14*lcm(*range(1,13));P=range(1,7)
def good(t,d,E):
 if any(14*min((u*t)%d,d-(u*t)%d)<d for u in P):return False
 p=sorted((e*t)%d for e in E)
 return 7*max([b-a for a,b in zip(p,p[1:])]+[d+p[0]-p[-1]])>2*d
def periodic(E):
 wall={0,D}
 for u in P:
  for j in range(u):
   wall.add((14*j+1)*(D//(14*u)));wall.add((14*j+13)*(D//(14*u)))
 for d in {b-a for a,b in combinations(E,2)}:
  for j in range(d):
   for t in (0,2,5):wall.add((7*j+t)*(D//(7*d)))
 w=sorted(wall);g=[good(x+y,2*D,E) for x,y in zip(w,w[1:])];on=[good(x,D,E) for x in w]
 # count open-cell components and singleton points using alternating token sequence.
 seq=[]
 for j,x in enumerate(g):seq.extend((on[j],x))
 seq.append(on[-1]);r=sum(x and (i==0 or not seq[i-1]) for i,x in enumerate(seq))
 q=F(sum(y-x for x,y,z in zip(w,w[1:],g) if z),D)
 return r,q
best=(0,None);zeros=[];checks=0;maxV=0;bad=[]
for k in range(2,7):
 for r in combinations(range(1,S+1),k-1):
  E=(0,)+r;R,q=periodic(E)
  assert q>0
  bound=R/q
  if bound>best[0]:best=(bound,(E,R,q))
  for V in range(max(E)+1,int(bound)+1):
   checks+=1
   if not any(good(2*j+1,2*V,E) for j in range(V)):
    zeros.append((V,E));maxV=max(maxV,V)
 print('k',k,'checks',checks,'zeros',len(zeros),'maxzero',maxV,'worst',best,flush=True)
print('zero examples',zeros[:15],zeros[-15:])

```
