# Transfer 210/5047 — ramified joint endpoint pierce and exact count gap

Source: [codex S5 / THM-771](https://github.com/eliottcassidy2000/math/blob/c5d4f4750b5bf73af2237952a3f562b2d312fa20/01-canon/theorems/THM-771-sheet-endpoint-defect-and-reduced-winding-pierce.md), which corrects THM-767's raw winding and KCL. Here the all-unramified assumption can be removed with a **joint reduced winding** cutoff. No uncontrolled high-height or general LRC claim.

## 1. Critical count deck for any number r of exceptions

Fix r>=2, target delta=1/(2r), integer c>=2, and r exceptional speeds W, none divisible by c. Let P be a core, and K(P) the set of x where min ||p x||>=delta. On sheet j mod c the exceptional owner w is strictly bad iff ||w(x+j)/c||<delta. Write g=gcd(w,c), C=c/g, u=w/g, A=g ceil(C/r). The source's exact identity extends verbatim:

    F(x) = Q(x) + Omega(x) - sigma,
    Q(x) = sum_w (A_w-|B_w(x)|),
    sigma = sum_w A_w-c,
    Omega = sum_j max(0,degree(j)-1).

Here F is the count of free sheets; all equality endpoints are safe.

The owner count is g times the number of integers in the open interval (u*x-C/(2r),u*x+C/(2r)), modulo C with no double count. Let n=floor(C/r), alpha=C/r-n.
- If alpha>0, the count is (n+1)g precisely on the open high interval ||u*x-n/2||<alpha/2, and ng on its closed complement.
- If alpha=0, the count is ng except at u*x=n/2 mod1, when it is (n-1)g.

To see the first formula, center an interval of length n+alpha on an integer when n is even and on a half-integer when n is odd; it includes n+1 consecutive integers exactly while both outer points are strictly interior. Any other center gives n. The integral length is the coincident-endpoint limit. Thus the Q_w contributions are literally g-valued low-window indicators, including point events. Their average is A_w-c/r (because phase averaging each owner gives c/r). Sum over r owners to get mean Q=sigma.

## 2. Joint reduced-winding theorem (all ramification allowed)

Let h=gcd(u_w:w in W). The Q(x) count deficiency has period 1/h, even though the labelled sheet sets may have a longer period. **Every closed x-interval of length 1/h contains a point with Q>sigma**, and hence a free sheet.

Proof: the mean of Q over a period is sigma. If it is not equal to sigma a.e., some open chamber has Q>sigma. Otherwise all open chambers have Q=sigma. At every boundary, each individual Q_w equals at least its values on BOTH adjacent chambers because strict bad arcs exclude their endpoints. There exists a boundary at which at least one owner is strictly more deficient than on at least one adjacent chamber (for a nonintegral grid, choose either end of its open high interval; for an integral grid use the isolated double-endpoint deficit). Accordingly at that point Q>sigma. Periodicity and closed endpoints give the interval claim. This argument is valid with arbitrarily many coincident transitions; it does not assume independent phases. QED.

If K(P) contains an interval of length >=1/h, the theorem gives a closed delta-witness for cP union W. In the seven-exception split of 13 speeds, the six-speed core has M(P)>=1/7 by lower-dimensional LRC, hence a closed safe interval of length at least 1/(7 max P). Therefore **gcd(w/gcd(w,c):w in W)>=7 max P** suffices even in mixed ramification. This is complementary to THM-771 (all-unramified max rather than gcd); it is not a stronger theorem in every stratum.

## 3. Subset sharp count-pierce gap, not just a common-period bound

For any named nonempty S subset W put h_S=gcd(u_w:w in S), Q_S=sum of selected deficiencies. On the normalized unit period z=h_S*x, the exact endpoint bank consists of the points
    z=(j +/- C_w/(2r))/(u_w/h_S) mod1,
    j=0,...,u_w/h_S-1.
Check endpoints and one interior point per chamber. This exactly computes the closed set L_S={z:Q_S(z/h_S)>sigma}, because Q_S at every endpoint is at least both neighboring values. If L_S is nonempty, let gamma be the longest gap (open component of its complement), taking gamma=0 for the whole circle. Every closed core-safe interval of length >=gamma/h_S meets the count-pierce set, a sharp threshold for this particular count-only subcertificate. The maximum of Q_S occurs at an endpoint. At any point of L_S, F>=Q_S-sigma>0 regardless of unselected owners. If L_S empty no conclusion. This is a deterministic endpoint compiler with O(sum_w u_w/h_S) distinct events before sorting, and can sweep the status of the affected named owners only.

For one owner, g>sigma suffices. Its largest high run has width alpha/u when alpha>0, or 1/u in the integral isolated-event case. But subset blocks can pay the surplus *jointly* when no one owner has enough capacity.

## 4. Sharp two-owner ramified family

Take r=7, c=21, W={1,2,4,5,8,7d,14d} with d>=2, 3 not dividing d. The five small owners have C=21, g=1, and zero surplus; the two large owners have C=3, g=7, surplus 4 each. Thus sigma=8, and every single-owner g<=7, so the singleton count-pierce rule cannot work anywhere. The two large owners have reduced frequencies d,2d. The normalized joint low set (>8) is exactly
    z in [3/14,11/28] union [17/28,11/14].
Its largest gap is 3/7, so any closed safe interval of length 3/(7d) suffices; in particular for any six-core P with b=max P, d>=3b suffices using the lower-dimensional bound. The gcd of ALL reduced frequencies is 1, so neither the unramified theorem nor the new all-owner common-period criterion covers this family at this scale. This is exactly a joint-gap proof.

Literal example d=19, P={1,...,6}, x=1/7: two low owners pay Q>=14, yielding F>=6; direct sheet evaluation gives 12 free sheets, including t=50/147 of clearance 1/7. The interval bound is sharp only for this selected count test, not the actual full deck or M.

Replay: 52,976 individual count checks including both event and chamber phases; 250 randomized mixed-gcd joint periods with exact rational mean and maximum tests. The proof does not depend on random sampling.

```python
from fractions import Fraction as F
from math import gcd,ceil
from itertools import combinations
from random import Random

def dist(a): return min(a%1,(-a)%1)
def owner(w,c,x):
 g=gcd(w,c); D=c//g; u=w//g
 cap=g*ceil(F(D,7))
 den=c*x.denominator; count=sum(14*min((w*(x.numerator+k*x.denominator))%den,(-w*(x.numerator+k*x.denominator))%den)<den for k in range(c))
 low=(dist(u*x-F(D//7%2,2))>=F(D%7,14)) if D%7 else (u*x-F(D,14))%1==0
 # For ramified low = outside high open centered interval. Endpoints excluded.
 assert cap-count==g*low
 return cap-count

checks=0
for c in range(2,45):
 for w in range(1,2*c):
  if w%c==0:continue
  g=gcd(w,c);D=c//g;u=w//g
  for ph in [F(j,28) for j in range(28)]:
   owner(w,c,ph/u);checks+=1
print('individual count checks',checks)
# Exact endpoints plus chamber midpoints on one normalized common period.
def event_bank(c,W):
 h=0
 for w in W:h=gcd(h,w//gcd(w,c))
 E={F(0),F(1)}
 for w in W:
  g=gcd(w,c);D=c//g;v=w//g//h
  for j in range(v):
   for a in [-F(D,14),F(D,14)]:
    E.add(((a+j)/v)%1)
 E=sorted(E)
 sigma=sum(gcd(w,c)*ceil(F(c//gcd(w,c),7)) for w in W)-c
 return h,E,sigma

rng=Random(771)
for _ in range(250):
 c=rng.randrange(3,37)
 pool=[w for w in range(1,60) if w%c]
 W=rng.sample(pool,7)
 h,E,sigma=event_bank(c,W)
 vals=[sum(owner(w,c,t/h) for w in W) for t in E]
 assert max(vals)>sigma
 # Means from exact chamber sampling.
 avg=sum((b-a)*sum(owner(w,c,(a+b)/(2*h)) for w in W) for a,b in zip(E,E[1:]))
 assert avg==sigma
print('joint period checks',250)
c=21;P=range(1,7);d=19;W=[1,2,4,5,8,7*d,14*d]
sigma=sum(gcd(w,c)*ceil(F(c//gcd(w,c),7)) for w in W)-c
assert sigma==8 and max(gcd(w,c) for w in W)==7
x=F(1,7)
assert owner(7*d,c,x)+owner(14*d,c,x)==14
T=[(x+k)/c for k in range(c)]
good=[(t,min(dist(v*t) for v in [c*p for p in P]+W)) for t in T if min(dist(v*t) for v in [c*p for p in P]+W)>=F(1,14)]
print('ramified joint witness',good)
```

## Independently sourced lenses

- [Endpoint-cover circuit positivity](https://github.com/eliottcassidy2000/math/commit/8cdeff61b56049e1a676d1ff0f6ff4a71d6e321e): endpoint ownership controls entire connected components; here the high-set open boundary matters at both ends.
- [Below-mean PoA obstruction](https://github.com/eliottcassidy2000/math/commit/b7d5242686668312a65dfe78ef264bdfbf292bae): unsigned discrepancy cannot generally give low-congestion mass. Here the exactly critical mean and strict endpoint spike guarantee existence, not positive mass.
- [Switching forest VC](https://github.com/eliottcassidy2000/math/commit/a71f5277b2bd7e1090b998e70cd3833fcd1096aa): a named subset can preserve more than a scalar number; ours is a weighted cover deficit, not a matroid rank or VC theorem.
- [Peer tooth forest](https://github.com/eliottcassidy2000/each-problem/commit/5c9a52063ce13513a16001e0d874be7f43a51e77) prices mass and fragmentation together for a cluster. Here the gap of the simultaneous count-defect set controls a core interval without assuming independent low windows.

Next: classify subsets that can pay a given ramification surplus with short gaps, particularly nearly coprime reduced winds. Full cover might already fail through Omega even where Q alone cannot detect it.
