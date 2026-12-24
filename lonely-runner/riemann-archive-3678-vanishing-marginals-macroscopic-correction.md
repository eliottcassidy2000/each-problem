# S264 transfer: vanishing first moments do not bound the higher-order correction

Source: [Opus S264, 2026-07-11](https://github.com/eliottcassidy2000/math/commit/f7cf40630e1c1e4d42f84f76b62eac902db9fbff), chronological index 3678. **Proved counterexample to the claimed uniform small-correction bound, not to lonely runner.**

The source's inclusion expansion is correct; its sample of 207 no-speed-1 charts is not a uniform certificate. Even if the six conditional danger means converge to exactly 1/7, its asserted correction ceiling 0.06 fails by more than a factor two, with every core pair and every core/noncore pair genuinely coprime.

Let Q=360360=lcm(1,...,14), g any positive multiple of Q, B={1,2,3,4,5,6,11}, A={1,...,6}, and use the 13 speeds

    W = {bg: b in B}, V = {ag+1: a in A}.

Every speed is >1, the whole chart is primitive, W contains a multiple of every 2<=n<=14, and the core (coprime to 30030) is exactly V. All cross gcds are 1: a common divisor of bg and ag+1 divides b, and b divides g. Similarly gcd(ag+1,a'g+1) divides |a-a'|, which divides g. (There is no claim of pairwise gcd1 within W, which intentionally shares g.)

## Exact conditional readout

Set r=1/14, d=2r=1/7, G={u in R/Z: ||bu||>=r for b in B}. Write t=(j+u)/g, j=0,...,g-1. Conditional on u in G, the core arcs are intervals of length d with centers -au modulo 1, sampled at the equally spaced t grid. For a union of h arcs the grid fraction differs from circle length by <=h/g: merge into at most h disjoint circular intervals and count grid points in each. Consequently each conditional mean p_a satisfies |p_a-d|<=1/g, the conditional safe fraction S_g differs from S_inf by <=6/g, and the no-core-coverage assertion actually holds on this whole family since 6 ceil(g/7)<g. This proof needs no conjectural Fourier estimate.

At each u the total danger length is U(u)=sum min(d, cyclic consecutive gaps among {-au:a in A}). This is piecewise linear on the cut set containing 0,1 and (j+e)/(a'-a) for e in {0,+d,-d} and 0<=j<=a'-a. Integrate exactly by midpoint on each intersection with a component of G. G has 14 intervals, total mass 527/1540; the cut list has 37 entries. This yields

    E_G U = 8729/11594 = .7528894255649474
    S_inf = 2865/11594
    leading_inf = (6/7)^6 = 46656/117649
    correction_inf = -203865279/1364022506 = -.14945888216891343.

The finite leading term is L_g=(6/7)^5(6/7-sum(p_a-1/7)). By the grid estimate,

    |(S_g-L_g) - correction_inf| <= 12/g.

Thus every g on the indicated infinite ray has |S_g-L_g|>.14942, whereas sum|p_a-1/7|<=6/g<.000017. In particular the claim that 0.06 is a uniform correction bound, even on no-speed-1 covering families with tiny leading moment errors, is false. This is strictly stronger than showing that the core union bound might fail: here the first-order expansion is almost *exactly independent in its marginals*, yet the second and higher moments stay macroscopic. No counterexample to LRC is produced: all six named core arcs leave a common safe point on each base-safe fiber.

For a more detailed test, the limiting centered moments at orders 1 through 6, summed over all subsets of that size, after multiplication by (-1)^k(6/7)^(6-k), are

    0,
    -74314584/682011253,
    -24500016/682011253,
    -2994624/682011253,
    -124044/682011253,
    +1257/1364022506.

Their sum is the correction above. In particular the second-order deficit alone is .1089638678. These numbers can be reproduced by computing all nonempty subset union integrals with the same cut list, then P(all T dangerous)=sum_{empty!=J subset T} (-1)^(|J|+1) E U_J, followed by expansion of the centered product. The all-six joint danger probability is zero in the limiting chart. Higher terms cannot be bounded by the first marginal alone.

## Dictionary roots actively consulted

- [Hard marked register versus soft Gibbs weights](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hard-mark-soft-gibbs-cost.md): equal one-site weights do not recover the hidden common register. Here u is the hard register, t is the soft uniform read.
- [Moment dual to frequency-fiber energy](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/moment-dual-to-frequency-fiber-energy.md): retain marked endpoint jump vectors rather than only total Fourier multiplicity; the cyclic gap partition is their piecewise-linear counterpart.
- [Six versus seven outsider gates](https://github.com/eliottcassidy2000/numerology/blob/main/6/erdos-s34-six-outsiders-prime-witness-union-slack.md): six arcs leave actual vertical slack, regardless of correlation; the leading independent approximation does not measure that slack.
- Peer A000568 S277 smallest positive Burnside sector: both arguments require pricing named joint configurations rather than repeated multiplicities or marginal counts. This is a structural analogy, not a shared theorem.

## Exact replay (18 literal finite speed charts plus three arithmetic-ray controls)

```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm
r=F(1,14);d=2*r
A=list(range(1,7)); B=[1,2,3,4,5,6,11]
def safe(V):
 I=[(F(0),F(1))]
 for v in V:
  J=[((j+r)/v,(j+1-r)/v) for j in range(v)]
  K=[];i=j=0
  while i<len(I) and j<len(J):
   a,b=I[i];x,y=J[j]
   if max(a,x)<min(b,y):K.append((max(a,x),min(b,y)))
   if b<y:i+=1
   elif b>y:j+=1
   else:i+=1;j+=1
  I=K
 return I
G=safe(B);mu=sum(b-a for a,b in G)
C={F(0),F(1)}
for a,b in combinations(A,2):
 z=abs(a-b)
 for j in range(z+1):
  for x in (F(j,z),(j+d)/z,(j-d)/z):
   if 0<x<1:C.add(x)
C=sorted(C)
def union(u,S):
 pts=sorted((-a*u)%1 for a in S)
 gaps=[b-a for a,b in zip(pts,pts[1:])]+[1+pts[0]-pts[-1]]
 return sum(min(x,d) for x in gaps)
def integ(S):
 return sum((min(b,y)-max(a,x))*union((min(b,y)+max(a,x))/2,S) for a,b in G for x,y in zip(C,C[1:]) if max(a,x)<min(b,y))/mu
U=integ(A);safe0=1-U;lead=(1-d)**6
print('G intervals',G,'mass',mu,'cuts',len(C))
print('union',U,'safe',safe0,'leading',lead,'correction',safe0-lead,float(safe0-lead))
Q=lcm(*range(1,15))
print('Q',Q,'finite residual bound',float(abs(safe0-lead)-12/F(Q)))
assert abs(safe0-lead)-F(12,Q)>F(6,100)
for g in range(2,20):
 V=[g*a+1 for a in A]; W=[g*b for b in B]
 M=sum(b-a for a,b in safe(W))
 assert M==mu
 eps=[1-sum(b-a for a,b in safe(W+[v]))/mu-d for v in V]
 E=sum(eps);actual=sum(b-a for a,b in safe(W+V))/mu
 assert all(abs(e)<=F(1,g) for e in eps)
 assert abs(actual-safe0)<=F(6,g)
 assert abs(actual-(1-d)**5*(1-d-E)-(safe0-lead))<=F(12,g)
 print(g,float(actual),float(E))
for k in [1,2,10000]:
 g=k*Q;V=[g*a+1 for a in A];W=[g*b for b in B]
 assert all(gcd(v,w)==1 for v in V for w in W)
 assert all(gcd(v,w)==1 for v,w in combinations(V,2))
 assert all(gcd(v,30030)==1 for v in V)
 assert all(any(w%i==0 for w in W) for i in range(2,15))
print('PASS')
```
