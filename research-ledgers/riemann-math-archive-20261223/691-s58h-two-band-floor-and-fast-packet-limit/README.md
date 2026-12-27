# Transfer 691 — the sharp interval floor and a two-band escape compiler

Source: [death-star S58h](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L1928-L1938), [full handoff HYP-7748](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/agents/broadcast/MSG-2513-from-death-star-2026-07-19-death-star-s58h-clustered-flo.md). It establishes M>=1/(2rho) for rho=max/min, and proposes a coarse-scale competitor for spread far cores. That bound is not sharp as stated; we can improve it, solve the first-lobe two-band problem exactly, and give an independent discrete fast-packet limit. These do not prove unrestricted LRC.

## 1. A factor-12 rather than factor-6.5 threshold

Let a=min V>0, b=max V. At t=1/(a+b) every vt lies in [a/(a+b),b/(a+b)]. Hence
```
M(V) >= a/(a+b) = 1/(1+rho).
```
This beats the archived 1/(2rho) whenever rho>1. M<1/13 implies b>12a, and M<=1/13 implies b>=12a. The previous confined ratio threshold 13/2 is therefore replaced by 12.

This floor is the exact optimum when all **real** speeds in [a,b] are required to be good, not a claim about equality for a finite set of 13 integer speeds. If the whole interval avoids integers at time t>0, its dilate [at,bt] must lie in one cell (j,j+1), j>=0. The optimal common height in that cell is at most (a−j(b−a))/(a+b), maximized at j=0. The same guarantee applies to any discrete subset of the interval.

## 2. Exact two-band first-lobe maximum, with only two cells to check

Let the slow speeds lie in [a,b], and the fast ones in [c,d], 0<a<=b<c<=d, e=d−c. Requiring the slow **entire** real interval to be in its first cell and the fast entire interval in cell j>=0 gives the optimization
```
H_j = max_t min(at, 1-bt, ct-j, j+1-dt)
    = min(a/(a+b), a(j+1)/(a+d), (c-bj)/(b+c),
          (c-e j)/(c+d)).
```
We clip H_j below at zero for the certificate. To verify the formula, height H is feasible precisely when
max(H/a,(j+H)/c) <= min((1−H)/b,(j+1−H)/d).
The four pairwise comparisons give the four quoted fractions. Feasible H>0 ensures the literal cell conditions, so any finite V within the two bands has M(V)>=H_j.

Allow j to be real temporarily. At a fixed t the best j is (c+d)t/2−1/2, making the fast-band height (1−e t)/2. The optimal continuous time and height are
```
t* = 1/max(a+b,2a+e)
L  = a/max(a+b,2a+e)
j* = (c+d)t*/2 - 1/2.
```
Indeed at t* the increasing at meets the first of the two decreasing bounds 1−bt and (1−e t)/2. Also j*>0 since c>b>=a and c+d>2a+e. The un-clipped H_j is a minimum of affine functions, hence concave. It has a maximum at j* and is nondecreasing before it and nonincreasing after it. The optimal integer certificate therefore requires only floor(j*) and ceil(j*), not a sweep to order c/a.

There is an asymmetric exact rounding guarantee. Put A=a/(a+d), B=max(b/(b+c),e/(c+d)) and delta=j*−floor(j*). Rounding down can lose at most A delta since only one affine term is increasing; rounding up loses at most B(1−delta). Therefore
```
L - A B/(A+B) <= max_j H_j <= L,
```
with clipping understood. In particular as c→∞ with a,b,e fixed the exact guaranteed floor tends to L, with O(1/c) certified loss.

## 3. Strict height 1/13: exact phase inequality and all-height width cutoff

The two-band certificate lies strictly above h=1/13 iff b<12a and the integer j0=max(0,floor(d/(13a)−12/13)+1) satisfies
```
j0 < 12c/(13b) - 1/13,
j0 < (12c-d)/(13e)            if e>0.
```
This is just the four inequalities H_j>h solved for j (the e=0 term is 1/2). In particular b<12a and e<11a are necessary for a strict first-lobe certificate. They are sufficient for all sufficiently large c, with these explicit inequalities sufficient:
```
c(12a-b) > b(e+2a),
d(11a-e) > 13a e               if e>0.
```
Indeed each relevant upper limit then exceeds the strict lower limit by >1, so its next integer works. The lower limit is >−1 and the upper limits positive under the assumptions. Thus a widely separated high cluster of bounded width can be certified even when d/a is arbitrarily large. This replaces a mere spread cutoff with a two-band width and height fence.

The width threshold is sharp for this **interval-based first-lobe** method, not necessarily for the actual discrete problem. At e=11a and b<=12a, the continuous upper bound is exactly h and t*=1/(13a). Attaining h forces the fast pair to straddle its cell symmetrically, so j*=(c−a)/(13a) must be integral. Conversely that integer attains h. For integer endpoints the critical width therefore has an exact mod-13a phase condition; outside that residue the first-lobe certificate is strictly below h. At e>11a the limiting bound is already below h. This does not imply that discrete speeds fail to attain h.

## 4. Arbitrary discrete high packets: exact large-carrier limit

The interval width is not the sole option. Fix a finite nonempty positive integer slow set A and finite distinct nonnegative integer offsets E, min E=0. Write b=max A, e=max E, and V_c=A∪{c+x:x∈E}, c>b. Define G_E(t) as the largest circular gap of the points {x t mod 1:x∈E}, with G=1 when all points coincide. Then
```
L(A,E) = max_(0<=t<=1) min(min_(a∈A)||a t||, G_E(t)/2)
L(A,E) - max(b,e)/(2c) <= M(V_c) <= L(A,E).
```
Proof: for every t the optimal free rotation of the E-points achieves distance G_E(t)/2, by centering a largest gap at zero; any prescribed rotation, including c t, can do no better. This gives the upper bound. At a maximum t0 in the auxiliary problem, choose ideal rotation phi. There exists t' within 1/(2c) of t0 such that c t'≡phi mod 1. Then each slow phase loses at most b|t'-t0| and each shifted fast point loses at most e|t'-t0|, since the common carrier phase is now exact. This gives the lower bound. Compactness of the circle (or maximum over t and free phi jointly) ensures the maximizing pair exists. The result involves actual offsets, with no averaging or independence assumption.

A concrete 13-speed sector: if |E|<=6 and M(A)>1/13, then L>=min(M(A),1/(2|E|))>1/13. For A={1,...,7} and any six distinct offsets E, L>=1/12, so c>78 max(7,e) guarantees M(V_c)>1/13, regardless of their relative spacing, their gcd, or Cover14. We need not constrain the cluster width to 11a. More generally c>max(b,e)/(2(L−h)) is sufficient when L>h.

There is an exact finite evaluator of L(A,E). Cut [0,1] at all slow half-period points k/(2a) and pairwise offset collisions k/(x−y). On every open chamber the slow distances are affine, the cyclic order of the offset points is fixed, and every circular gap is affine. For each named gap maximize the minimum of those slow lines and half its gap; endpoints and pair crossings suffice. Take the maximum over chambers and gaps. This gives a rational witness, not an approximate limit based on empirical minima.

## 5. Checks, lenses, and honest residual

- 71,316 integer two-band cases (a<=8,b<=16,c<=44,e<=20) checked against the complete independent time-cell sweep; all match the two-integer formula, rounding bound and exact strict threshold. 55,608 satisfy the sufficient separation conditions, all strictly clear h. 450 critical-width cases match the congruence exactly.
- 320 exact finite-height comparisons to the chamber-computed discrete limit, on 160 seeded choices of A,E and c=20,55. The limit evaluator also dominates a separate 481-point grid on every case. No claim about all possible E with 7+ speeds.
- [S29 Burnside perturbation phase diagram](https://github.com/eliottcassidy2000/math/commit/60df94cd4130c6106a2b8072ff4113ece75669da): a coarse crossover is replaced by the exact nearest admissible index; no inference about tournament automorphisms from the inequalities here.
- [S288 Petersen path chart](https://github.com/eliottcassidy2000/math/commit/69d94e337b2bae01205780cf181379353ec14129): a named chart can conflate configurations if it preserves only scalar counts; the natural question is which physical circular gap remains open as the fast packet moves.
- [S20cl hypotenuse versus legs and pseudo-doubling](https://github.com/eliottcassidy2000/math/commit/dee3a2b325cd61c390cffa537c2823e6a6f6c8ad): two boundary removals are not independent. Here the exact four cross inequalities, rather than two separate individual-band maxima, determine the certificate.
- [The marked score-cut incidence bound](https://github.com/eliottcassidy2000/each-problem/commit/df761e6c6e1066d7cead74aaa64e1989a1355a46) supplies a peer parallel: charge the missing coverage to a named cut, not an average. The [two-register modular compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798380427549659) similarly first fixes the actual phase coordinate, then adjusts the other register; our rounding changes the actual time by <=1/(2c), with its full error paid.

Searches for two band / 13 / cluster floor across abstract-structures, numerology and translations returned no indexed result; the linked primary archive records and peer result were read. The S58h proposed uniform covering-core gap remains open in unstructured multi-scale cases. The first-lobe width barrier does not rule out free discrete phases, and the two-scale limit does not let us assume that unrelated large clusters share one carrier.

## Exact replay

### r691.py

```python
from fractions import Fraction as F
from math import floor,ceil
from collections import Counter
def H(a,b,c,d,j):
 return max(F(0),min(F(a,a+b),F(a*(j+1),a+d),F(c-b*j,b+c),F(c-(d-c)*j,c+d)))
def formula(a,b,c,d):
 e=d-c
 t=F(1,max(a+b,2*a+e))
 J=F(c+d,2)*t-F(1,2)
 cand={max(0,floor(J)),max(0,ceil(J))}
 return max(H(a,b,c,d,j) for j in cand),J
def direct(a,b,c,d):
 # direct time sweep on raw 4 endpoints in their common cells, including pair slope intersections.
 best=F(0)
 for j in range(ceil(F(c,b))+1):
  lo=max(F(0),F(j,c));hi=min(F(1,b),F(j+1,d))
  if lo>hi:continue
  for t in [lo,hi,F(1,a+b),F(j+1,a+d),F(j+1,b+c),F(2*j+1,c+d)]:
   # c*t-j=1-b*t crossing t=(j+1)/(b+c), as above.
   if lo<=t<=hi:
    best=max(best,min(a*t,1-b*t,c*t-j,j+1-d*t))
 return best
h=F(1,13);C=Counter();examples={}
for a in range(1,9):
 for b in range(a,17):
  for c in range(b+1,45):
   for e in range(0,21):
    d=c+e
    P,J=formula(a,b,c,d);Q=direct(a,b,c,d)
    assert P==Q,(a,b,c,d,P,Q,J)
    L=F(a,max(a+b,2*a+e))
    A=F(a,a+d);B=max(F(b,b+c),F(e,c+d))
    assert L-A*B/(A+B)<=P<=L
    C['formula']+=1
    low=F(d,13*a)-F(12,13)
    top1=F(12*c,13*b)-F(1,13)
    top2=F(12*c-d,13*e) if e else None
    assert ((P>h)==(b<12*a and max(0,floor(low)+1)<top1 and (e==0 or max(0,floor(low)+1)<top2)))
    C['threshold']+=1
    if b<12*a and e<11*a and c*(12*a-b)>b*(e+2*a) and (not e or d*(11*a-e)>13*a*e):
     assert P>h;C['strict sufficient']+=1
    if e==11*a and b<=12*a:
     assert (P==h)==((c-a)%(13*a)==0);C['critical width']+=1
    if b>F(13,2)*a and P>h:C['new beyond old ratio']+=1
    if b<12*a and e<11*a and P<=h:
     examples.setdefault('failed before separation', (a,b,c,d,P))
print(C,examples)
```

### r691limit.py

```python
from fractions import Fraction as F
from itertools import combinations
from random import Random
def dist(x):return min(x%1,(-x)%1)
def gap(E,t):
 v=sorted((e*t)%1 for e in E)
 return max([v[0]+1-v[-1]]+[b-a for a,b in zip(v,v[1:])])
def limit(A,E):
 B={F(0),F(1)}
 for a in A:B.update(F(k,2*a) for k in range(2*a+1))
 for e,f in combinations(E,2):B.update(F(k,f-e) for k in range(f-e+1))
 B=sorted(B)
 best=F(0)
 for t,u in zip(B,B[1:]):
  p=(t+u)/2
  al=[]
  for a in A:
   slope=a if a*p%1<F(1,2) else -a
   al.append((slope,dist(a*p)-slope*p))
  order=sorted(E,key=lambda e:(e*p)%1)
  for i,e in enumerate(order):
   f=order[(i+1)%len(order)]
   slope=F(f-e,2);mid=((f*p)%1-(e*p)%1+(i==len(order)-1))/2
   L=al+[(slope,mid-slope*p)]
   candidates=[t,u]
   for (a,b),(c,d) in combinations(L,2):
    if a!=c:
     q=F(d-b,a-c)
     if t<=q<=u:candidates.append(q)
   for q in candidates:best=max(best,min(a*q+b for a,b in L))
 return best
def M(V):
 return max(F(min(min(v*p%q,-v*p%q) for v in V),q) for a,b in combinations(V,2) for q in [a+b] for p in range(q//2+1))
rng=Random(691);checks=0
for _ in range(160):
 A=tuple(sorted(rng.sample(range(1,10),rng.randrange(1,6))))
 E=(0,)+tuple(sorted(rng.sample(range(1,11),rng.randrange(0,5))))
 L=limit(A,E)
 # dense independent test (lower bound only)
 assert L>=max(min(min(dist(a*F(j,480)) for a in A),gap(E,F(j,480))/2) for j in range(481))
 for c in (20,55):
  Q=M(A+tuple(c+e for e in E))
  assert L-F(max(max(A),max(E)),2*c)<=Q<=L,(A,E,c,Q,L)
  checks+=1
print('random exact limit and finite-height cases',checks)
```
