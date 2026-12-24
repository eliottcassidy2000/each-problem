# Rotation 178/5047 · mac-mini S78 · exact middle-hole correlation resummation

Source [S78](https://github.com/eliottcassidy2000/math/commit/b8e1b51df6ca46c8d45ef221ca0fa9c1f43f9394) explicitly leaves the covering LRC inequality open, and expresses it as a finite centered-correlation sum. [Rotation 177](https://github.com/eliottcassidy2000/each-problem/commit/99c3ecf5027070df510a42907e392994f1e1f163) classifies the first odd covering Schur boundary: B_m=[1,2m] minus {m}, m>=3, uniquely minimizes Schur deficit among primitive (2m-1)-speed covering sets. Here we resolve the actual high-threshold safe measure of B_m at every m>=2, which is a literal resummation for this family.

## Theorem: all marked intervals

Write L_m(rho)=Lebesgue measure of {t mod 1 : ||vt||>=rho for every v in B_m}. For 1/(2m+1)<rho<=1/2:
```
L_m(rho)=(2/m) sum_{1<=b<m, gcd(b,m)=1} [(1-m*rho)/(2m-b)-rho/2]_+.
```
In fact the entire closed safe set is given by the intervals
```
[(k+rho/2)/m, (k+(1-m*rho)/(2m-b))/m]
```
and their reflections t->1-t, for every unit b mod m and its representative inverse k in {1,...,m-1}, retaining the interval exactly when the left endpoint is <= the right endpoint. Interiors are disjoint. This retains the actual phase mark not just its contribution to the measure. Breakpoints occur at rho_b=2/(4m-b). The largest one is 2/(3m+1), confirming the prior exact maximum, with just two maximizing phases at the top.

## Proof

Suppose t is safe at such rho. Among 2m+1 circle points 0,t,...,2mt choose a cyclic gap <=1/(2m+1)<rho; its two indices must differ by exactly m. All points are distinct, since equality could only occur at difference m and would force equality at retained difference 2m. Thus delta=||mt||<=1/(2m+1). By reflection assume mt=k+delta, k in {0,...,m-1}. The direction 2m is retained, and 2delta<1/2 for m>=2, so delta>=rho/2. (At m=2, delta<=1/5.) k must be a unit mod m: if g=gcd(k,m)>1 then the retained v=m/g has ||vt||=delta/g<rho. This also excludes k=0.

Every short arc from it to (i+m)t, 0<=i<=m, has length delta and is a consecutive gap: an intermediate point would be closer than rho to both endpoints, forcing both index differences to be m, impossible when the two endpoints differ by m. Hence the points form one triple (indices 0,m,2m) and m-1 pairs (indices i,i+m, 1<=i<m). The interval of each cluster begins at it mod1 for 0<=i<m. Let r_i=ki mod m in {0,...,m-1}; then start=(r_i+i*delta)/m. The cyclic order is the residue order, since i*delta<1. If b is the inverse of k modulo m, the next cluster index is i+b mod m.

The start-to-start gap is 1/m+b*delta/m when i+b<m and 1/m+(b-m)*delta/m when i+b>=m (using a lifted endpoint for the last wrap). Subtract the physical cluster span: 2delta for i=0 and delta otherwise. The external gap from i=0 is (1-(2m-b)delta)/m; the wrapped successor gaps have exactly this same length; all other external gaps are larger by delta. Thus every external gap is >=rho iff delta<=(1-m*rho)/(2m-b). Every retained difference between clusters is then safe, as each of the two circular arcs contains an external gap. The only retained pair within a cluster is the extreme pair in the triple, whose distance is 2delta. Conversely the interval bounds delta>=rho/2 and delta<=... force delta<= (1-m*rho)/(m+1)<1/(2m+1), hence this entire cluster description holds without assuming safety. This proves necessity and sufficiency, and reflection completes the formula. Measure is the sum of interval lengths, with no independence or Fourier convergence assumption.

## Exact S78 correction

At rho=1/(2m) the formula simplifies to
L_m=(1/m) sum_{b unit} [1/(2m-b)-1/(2m)].
For m=7 (13 speeds, threshold 1/14) it equals 57191/2522520 = 0.02267216910074053. The centered-correlation sum in S78, with safe indicator mean 6/7, is exactly corrsum=L_7/(6/7)^13-1 = -559279234184767/672364527943680 = -0.8318095481557208. The proof therefore evaluates all 2^13 subset correlations jointly on this structural family, not a truncation.

Independent exact clipping: the deep well {1,..,12,182} has D=12 and L=4637/194040 (0.0238971); {1,..,11,13,84} has D=13 and L=563/105105 (0.00535655). Our middle hole has D=6, L=0.0226722. Thus even on these three actual primitive covering sets, increasing Schur deficit is not monotone in positive safe mass.

## Scaling: positive resummation but approaching the -1 wall

For fixed alpha in [1/2,2/3) and rho=alpha/m,
L_m=(2/m²) sum_{b unit} [(1-alpha)/(2-b/m)-alpha/2]_+.
Uniform coprime Riemann-sum estimate for a bounded-variation f on [0,1]:
sum_{b unit mod m} f(b/m)=phi(m) int_0^1 f(x) dx + O(2^omega(m) Var(f) + 2^omega(m)||f||_infty).
Indeed insert 1[gcd(b,m)=1]=sum_{d|gcd(b,m)} mu(d); each d-grid Riemann sum has O(Var(f)+||f||_infty) error, and sum_{d|m}|mu(d)|=2^omega(m). For the displayed f, support starts at x=4-2/alpha, giving
```
L_m = 2 phi(m)/m² * [(1-alpha) log(2(1-alpha)/alpha)-1+3alpha/2]
      + O(2^omega(m)/m²).
```
The bracket is positive for alpha<2/3 by the integral representation; and 2^omega(m)/phi(m)->0 (prime factor product). At alpha=1/2, leading constant is log 2-1/2 times phi(m)/m². The safe-factor mean is 1-2alpha/m and its (2m-1)th power tends to exp(-4alpha), so corrsum+1 is asymptotic to exp(4alpha) times the positive leading safe mass, yet tends to zero. There is no uniform dimension-independent separation from -1 even on this fully solved extremal Schur family.

Near the upper endpoint 2/(3m+1), only b=m-1 contributes, with exact linear slope magnitude (3m+1)/(m(m+1)); each lower breakpoint releases the corresponding unit phase. At m=7 that final slope is 11/28. This is an exact physical shell, not the general AP extremal conjecture.

## Exact controls

Independent rational clipping and the closed-set formula agree at 560 distinct (m,rho) controls (2<=m<=30), including every breakpoint, LRC threshold, fixed upper failure, and sampled intermediate thresholds. The replay:
```python
from fractions import Fraction as F
from math import floor,gcd
from random import Random
def clip(I,v,rho):
 J=[]
 for l,u in I:
  for j in range(floor(v*l),floor(v*u)+1):
   a=max(l,(j+rho)/v);b=min(u,(j+1-rho)/v)
   if a<=b:J.append((a,b))
 return J
def calc(m,r):
 I=[(F(0),F(1))]
 for v in range(1,2*m+1):
  if v!=m:I=clip(I,v,r)
 return I
def formula(m,r):
 return sum(max(F(0),(1-m*r)/(2*m-b)-r/2) for b in range(1,m) if gcd(b,m)==1)*F(2,m)
def predicted(m,r):
 out=[]
 for b in range(1,m):
  if gcd(b,m)!=1:continue
  k=pow(b,-1,m);lo=r/2;hi=(1-m*r)/(2*m-b)
  if hi<lo:continue
  a=(k+lo)/m;c=(k+hi)/m
  out += [(a,c),(1-c,1-a)]
 return sorted(out)
def norm(I): # isolated points may be duplicated by clipping; merge
 out=[]
 for l,u in sorted(I):
  if out and out[-1][1]>=l:out[-1]=(out[-1][0],max(u,out[-1][1]))
  else:out.append((l,u))
 return out
R=Random(178);count=0
for m in range(2,31):
 lo=F(1,2*m+1);hi=F(2,3*m+1)
 rates={F(1,2*m),hi,hi+F(1,100*m*m)}
 rates.update(lo+(hi-lo)*F(R.randrange(1,100),100) for _ in range(8))
 for v in range(1,m):
  if gcd(v,m)==1:rates.add(F(2,4*m-v))
 for r in rates:
  assert r>lo
  I=norm(calc(m,r));J=norm(predicted(m,r))
  assert I==J,(m,r,I,J)
  assert sum(b-a for a,b in I)==formula(m,r)
  count+=1
print('exact interval and measure checks',count)
m=7;r=F(1,14);I=calc(m,r);L=formula(m,r)
print('m7',L,float(L),'corr',L/F(6,7)**13-1,float(L/F(6,7)**13-1))
print('m7 intervals',I)

```

## Three historical roots and live bridges

- [Collapse-rate harmonic unit sum S87](https://github.com/eliottcassidy2000/math/commit/3c8823c0e08baf9f2a1609bb84fb106d9e863bbf) now has another exact family with a reciprocal denominator law; here all unit slopes and activation thresholds are explicit.
- [Möbius pseudoprobability integrality S16](https://github.com/eliottcassidy2000/math/commit/c7d85cfdb34d1c2d10c266e813d1471b1f93cce7): rather than asserting positivity from aggregated moments, a direct physical interval union computes it; Möbius inversion later supplies the coprime count, not an independence assumption.
- [Platonic/Bravais angle-defect spine S65](https://github.com/eliottcassidy2000/math/commit/0ff8cc2e092fad8aa11009db0707fed7619e29cc): the same 3-parameter angle arithmetic inspires the tripled phase cluster; no geometric genus argument is used. At m=7 the six unit directions simply give six physical half-phase components.
- [Opposed crest bank](https://github.com/eliottcassidy2000/abstract-structures/blob/main/lonely-runner/heraclitus-opposed-crest-denominator-bank.md), [primitive Farey tents](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-AP-to-primitive-Farey-tents.md), and [14 cycle budget](https://github.com/eliottcassidy2000/numerology/blob/main/14/cycle-budget-lonely-runner.md) compare the interval geometry and named denominator rather than pretending equal numerical slopes establish a common theorem.
- Peer [named sector moment ladder](https://github.com/eliottcassidy2000/each-problem/commit/4285256b3f0128f177e50d8fe479a6c0470c3039) distinguishes actual marked moments from their anonymous average; our actual intersection intervals give an exact joint resummation in a family where the deficit alone would not select the phase.

Unrestricted covering LRC remains open; no numerical margin monotonicity or uniform all-order floor is claimed.
