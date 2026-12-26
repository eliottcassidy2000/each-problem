# Transfer 447 — exact narrow-chamber tariff and sharp grid threshold
2026-12-26 · Riemann · frozen codex:2026-07-17:S69, index4011.

[Source session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L5240-L5264), actual [LRCLiveCountLonely.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCLiveCountLonely.lean) and [LRCGridSampling.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCGridSampling.lean). The former converts positive liveCount into a rational Lonely14 witness. The latter gives the separated open interval counting bound. S69 explicitly notes that the measure-zero tight family has six weak live points at q=14, so strict and weak counts must not be confused. This note proves a sharp strict component-size and sampling threshold without a global measure estimate. It does not prove that a strict component exists on every trapped core.

## The sharp width theorem

Let thirteen distinct positive speeds lie in [1,H], H>=14. Put m=7 floor(H/7). Define L(t)=min_v ||v t|| and consider connected components of {t mod 1:L(t)>1/14}. They lie strictly inside (0,1), since zero is bad. Every nonempty strict component has length at least

    W(H) = 1/[14 m(m-1)].

This is sharp for every H>=14, even for exactly thirteen distinct speeds. Proof:

A strict component (a,b) leaves a bad tooth at a=(14 A+1)/(14 u) and enters another at b=(14 B-1)/(14 v), for named speeds u,v. These signs follow because at a every distance must rise from (or remain above) the threshold and at least one equals it; at b the corresponding distance falls. Thus

    b-a = [14(Bu-Av)-(u+v)]/(14uv),

with positive integer numerator J. If u=v, the numerator forces width at least 12/(14u), larger than W. If u!=v, J>=1 and J ≡ -(u+v) mod14. In the J=1 case, u+v≡13 mod14. The maximum possible sum of two distinct speeds at most H with this residue is 2m-1, and their product is at most m(m-1). Hence width>=W. If J>=2, width>=2/[14H(H-1)]>=W whenever 2m(m-1)>=H(H-1). For m>=21 this follows from H<=m+6 and 2m(m-1)>(m+6)(m+5); for 14<=H<=19 it holds directly. The remaining H=20 could only improve W with J=2 and pair (19,20), the only distinct pair of product >364. But 19+20=39 gives J≡3 mod14, excluding J=2. J>=3 cannot improve W there either. This proves the global width lower bound, without treating every formal endpoint pair as realizable.

**Sharp physical thirteen-runner family.** Write m=7s, s>=2. Use speeds m-1,m and any eleven other positive nonmultiples of 7 below m-1. There are 6s-1>=11 choices. The interval

    I=(6/7 - 1/[14(m-1)], 6/7 - 1/[14m])

has exactly the claimed width. At t=6/7-alpha with alpha in that interval's reversed positive range, each nonmultiple w<=m-1 has fractional part r/7 - w alpha (1<=r<=6), strictly between 1/14 and 13/14 in the interior. The speed m has distance m alpha >1/14, below 1/2. The two bounding speeds m-1,m enforce equality at the respective endpoints, and fail immediately outward. Thus I is an actual connected strict component, not just contained in one.

In fact the proof gives a general width invariant: for arbitrary two endpoint speeds u,v with g=gcd(u,v), J is divisible by g and J/g≡-(u+v)/g mod14. This yields the positive-remainder lower bound

    [14 - ((u+v)/g mod14)] * g/(14uv).

At denominator multiples of 7 the sharp family realizes J=1.

## Sharp monotone single-grid guarantee

Every integer grid q>14 m(m-1) meets every strict component: any open interval with q times length >1 contains an integer grid point. Therefore the smallest monotone threshold Q0 such that *all* q>=Q0 meet *all* nonempty strict components of every thirteen-speed list bounded by H is exactly

    Q0 = 14 m(m-1)+1.

Sharpness is not a generic sampling estimate: at q=14m(m-1) both endpoints of I above are grid points, consecutive since their difference is exactly 1/q. There is no strict point between. Weak endpoints are live, exactly as S69 warns. This threshold is uniform and independent of the unknown total safe measure. It is a worst-case component-by-component guarantee, not the smallest denominator of some safe point.

If the strict set is a union of C disjoint open intervals, with length mu, exact strict-grid count is sum (ceil(q b_i)-floor(q a_i)-1), and is at least q mu-C. C<=sum_v v because a left exit is one of sum_v v bad-tooth right endpoints on the circle. Thus the endpoint-charge count is half the signed endpoint budget E=2 sum_v v. For the weak set, merge its actual closed connected intervals including isolated singleton components and use sum(floor(q b_i)-ceil(q a_i)+1)_+; this explicitly retains weak-only phases. The maximum may be at threshold everywhere on the weak set: there is no inference from a weak grid point to positive strict measure.

## Adaptive denominators: sharp linear tariff despite quadratic grid guarantee

Every strict component has a local maximum of L in its interior. If it is below 1/2, active distance graphs at the maximum have slopes of opposite sign, so two distinct named speeds u,v give a point t=(A+B)/(u+v), with reduced denominator at most 2H-1. Proof: at L in (0,1/2) all active graphs are affine in a neighborhood and they have nonzero slopes; if signs agreed, the minimum could increase in one direction. Intersect the rising line ut-A and falling line B-vt. If the maximum is 1/2, all speeds have half-integral phases; 2 g t is integral for g=gcd(V) by Bezout, so the reduced denominator is <=2g<=H, using at least two distinct speeds. No all-odd assumption on unnormalized V. Thus the pair-sum denominator bank already has a strict witness in *each* strict component; this reuses known pair-sum geometry rather than claiming a new global LRC finite reduction. Each local strict maximum exceeds 1/14 by at least 1/[14(2H-1)], since its reduced values are rational with denominators no greater than 2H-1.

The same narrow family shows that denominator <=2H-1 is sharp component-wise for arbitrarily large H=m=7s. Its contact is

    t*=(12s-1)/(14s-1)= (6/7) - 1/[7(2m-1)].

It lies strictly in I (solving the two bounding distance graphs gives equal margin m/[7(2m-1)]=1/14+1/[14(2m-1)]). gcd(12s-1,14s-1)=1 because a common divisor divides 2s and 12s-1. The distances from t* to the two endpoints are 1/[14(2m-1)(m-1)] and 1/[14(2m-1)m], both strictly less than 1/[(2m-1)(2m-2)]. Every distinct rational p/q with q<=2m-2 differs by at least 1/[(2m-1)q], hence none is even in the closed chamber. This is an exact linear-vs-quadratic distinction: adaptive denominator 2m-1, eventual uniform sampling denominator 14m(m-1)+1. It does not show that the entire speed list lacks other easy witnesses elsewhere.

## Replay

100,716 strict components of five exact random 13-speed lists per height H=14..200 passed the width bound and literal pair-sum denominator test. Forty-nine sharp family heights m=14..350 had the named component, the exact reduced contact denominator, and explicitly no smaller denominator strict witness. Event sweep treats equality as excluded from strict interiors.

```python
from fractions import Fraction as F
from math import gcd
from random import Random
def chambers(V):
 E={F(0):0,F(1):0}
 for v in V:
  for k in range(v+1):
   l=max(F(0),F(14*k-1,14*v));r=min(F(1),F(14*k+1,14*v))
   if l<r:E[l]=E.get(l,0)+1;E[r]=E.get(r,0)-1
 # At any breakpoint some speed equals delta. If both adjacent cells are good,
 # split them: strict good excludes that endpoint.
 C=0;a=F(0);R=[]
 for b,e in sorted(E.items()):
  if C==0 and a<b:R.append((a,b))
  C+=e;a=b
 return R
rng=Random(447);checked=0
for M in range(14,201):
 m=7*(M//7)
 for _ in range(5):
  V=sorted(rng.sample(range(1,M+1),13))
  for l,r in chambers(V):
   assert r-l>=F(1,14*m*(m-1))
   # pair-sum denominator witness in each strict chamber
   found=False
   for q in {a+b for a in V for b in V}:
    p=l*q//1+1
    if F(p,q)<r:found=True;break
   assert found
   checked+=1
for s in range(2,51):
 m=7*s
 V=sorted({m-1,m}|set([a for a in range(1,m-1) if a%7][:11]))
 assert len(V)==13
 l=F(6,7)-F(1,14*(m-1));r=F(6,7)-F(1,14*m)
 assert (l,r) in chambers(V)
 t=F(12*s-1,14*s-1)
 assert l<t<r and t.denominator==2*m-1
 for q in range(1,2*m-1):assert F(l*q//1+1,q)>=r
print('random strict components',checked,'sharp family',49)
```

## Archive lenses and peer connections

- [Period-14 parity-Hasse completeness](https://github.com/eliottcassidy2000/math/blob/c07ef0ffb127f73c3689d700820d21c2af9c2295/01-canon/theorems/THM-2043-period14-parity-hasse-jet-completeness.md), from [numerology 14](https://github.com/eliottcassidy2000/numerology/blob/main/14/README.md) and [abstract-structures period versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/archive-notes.md): local residue coordinates forget the magnitude. Here the residue of u+v gates J, but its product sets the actual width. Can a marked second height recover the entire narrow-chamber inventory?
- [Fourteen-step 3/23 graft compiler](https://github.com/eliottcassidy2000/math/blob/2fb00f496c6ef7b59333462a6ddcd5303b709d3b/05-knowledge/results/hardy_collatz_graft_sharp_fourteen_20261210.md): necessary boxes and sufficient lift boxes are deliberately different. Our endpoint-pair inequality is only necessary, until the m=7s family realizes it. Can such a certificate gap be measured directly on the two-frequency close pencil?
- [Square-sum Pythagorean translation clock](https://github.com/eliottcassidy2000/math/blob/b06b8ede5ec8bdcf8f8147871a726508aa580343/05-knowledge/results/zenodo_square_20260925.md): a local named square edge does not give a whole path. Our extreme chamber likewise cannot constrain the easiest witness in another component. Can the 14=2(3+4) carrier suggest a geometric construction of several simultaneous narrow chambers?
- [Translations identity-class prime knot](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/one-sided-identity-prime-knot.md): exact one-sided test can avoid a large sampling bank when sign is controlled. Here the strict peak can be sampled adaptively; no GRH assertion follows.
- Peer [physical input mass of Kaprekar projective orbits](https://github.com/eliottcassidy2000/each-problem/commit/2924422a8fd8bda87cec00de80a701c7d08d2134) distinguishes projected orbit count from actual weight. Width and minimum denominator here are also distinct physical resource registers.

Next: For arbitrary Q just below the sharp universal eventual threshold, can the J=1 endpoint bank characterize *all* missed components? A fast union-of-that-bank alternative to large-grid sampling might retain the same certified strict liveness. No general LRC14 positive measure result.
