# Product-sum arity rays: sharp ambiguity ceilings and distinct-core thresholds

**Status:** unconditional elementary theorem, independently audited. Archive transfer 1614: [S366 formalization](https://github.com/eliottcassidy2000/math/commit/e3b90977a081c764f7e7d8d264ecccd50a7b1a75), [Lean list core](https://github.com/eliottcassidy2000/math/blob/e3b90977a081c764f7e7d8d264ecccd50a7b1a75/04-computation/lean/TournamentH7/TournamentH7/ProductSum.lean). The source formalizes stripping and padding units. The following new inequalities are mathematical proofs and exact replays, not newly compiled Lean declarations.

## Distinct-core entry threshold
For sorted distinct nonunit core c_1<...<c_r (r>=2), c_i>=i+1. The defect D=prod(c)−sum(c) strictly increases upon raising any coordinate by one: its increase is prod(other factors)−1>=1. Consequently D_min=(r+1)!−r(r+3)/2 and K_min=(r+1)!−r(r+1)/2, uniquely attained at (2,3,...,r+1). Every other distinct sorted core has final coordinate>=r+2 and hence dominates (2,...,r,r+2), giving unique second minimum increment r!−1.

For pairwise distinct positive product-sum tuples of length>=2, at most one unit is available, hence D<=1. Minimum D=1 at (2,3), whereas all r>=3 have D>=15. Thus only (1,2,3) up to permutation, recovering the distinct-case implication of the archive. With repetition of units allowed, the first three-distinct-nonunit core has z=24,K=18,D=15.

## Finite upper-sector rays
Every sorted nonunit core with r>=2 factors determines one padded tuple (sum=product=z) of arity K. Write its largest factor x and preceding prefix B of length r−1; P=prod(B), S=sum(B), Δ=S−r. Exactly
    z=P x, K=(P−1)x−Δ, x>=max(B).
For fixed ε>0 consider z>=(1+ε)K. Since S<=(r−1)x, K>=(P−r)x+r, so P<r(1+ε)/ε. Also P>=2^(r−1); finitely many r,P and hence prefixes are possible. Exact criterion is [ε(P−1)−1]x<=(1+ε)Δ. Since Δ>=0, prefixes P<=1+1/ε generate whole permanent rays, and all other prefixes admit only finitely many x. This is an effective all-order classification.

- z/K>=3/2: permanent prefixes (2),(3). Exceptional cores exactly (4,4),(4,5),(4,6),(2,2,2),(2,2,3). Beyond K=16 only (2,K) and, at odd K, (3,(K+1)/2).
- z/K>=4/3: permanent prefixes (2),(3),(4),(2,2). Exceptional cores exactly (5,x), 5<=x<=12; (6,x), 6<=x<=8; (2,3,3),(2,3,4),(2,2,2,2).

Proof by enumerating all r with 2^(r−1)<(d+1)r for ε=1/d, prefixes with P<(d+1)r, then applying (P−d−1)x<=(d+1)Δ. This yields the listed finite ranges.

## Sharp global and asymptotic ceilings for ambiguity
Ambiguity means two different unordered cores at the same (K,z).

**Global theorem:** the largest possible z/K for a collision is 18/13, uniquely at (K,z)=(26,36). The entire ratio>=4/3 sector has only two collisions:
    (26,36): (2,2,9) and (6,6);
    (29,40): (2,2,10) and (5,8).
The four permanent rays have K=z/2, 2z/3−1, 3z/4−2, 3z/4−1. Their possible positive crossings occur at z=4,6,8,12 or are parallel; every crossing violates a prefix lower endpoint. The 14 exceptional (z,K) pairs are (25,17),(30,21),(35,25),(40,29),(45,33),(50,37),(55,41),(60,45), (36,26),(42,31),(48,36), (18,13),(24,18),(16,12). They have distinct z and only (40,29),(36,26) meet a permanent ray, namely K=3z/4−1. Since 36/26>40/29>4/3, the ceiling follows.

**Asymptotic theorem:** the maximum accumulation ratio z/K along unbounded collision pairs is exactly 36/35. For every λ>36/35, only finitely many collisions satisfy z>=λK. At the critical threshold λ=36/35, all sufficiently large ambiguous pairs are exactly
    K=35x−9, z=36x, x integer>=9,
with exactly two cores (2,2,9,x) and (6,6,x). The eventual ambiguous arities above that critical threshold have density 1/35.

Proof: for λ>1, the upper-sector theorem gives finitely many permanent lines plus finitely many exceptions. Differing slopes intersect at most once. Equal slopes P/(P−1) require the same P and coincide exactly when Δ agrees. Here Δ=Σ_{a∈B}(a−1)−1 is precisely the fixed-target arity ambiguity invariant studied in [S365](https://github.com/eliottcassidy2000/each-problem/commit/ab6658f2864561504893032d84b2f15773f67c5a), now applied to prefixes, allowing singleton prefixes as well. The 92-prefix census P<=36 has no ambiguity before36, and exactly one duplicate offset 9 at36, from B=(2,2,9) and B=(6,6). For λ>36/35 every permanent prefix has P<36. At λ=36/35 the two specified rays coincide, and every other intersection or transient disappears eventually. Their ratio approaches 36/35 from above. This gives the exact eventual family, multiplicity and density.

## Exact replay
```python
from collections import defaultdict
from math import isqrt,prod
def parts(P,lo=2):
    if P>=lo: yield (P,)
    for a in range(lo,isqrt(P)+1):
        if P%a==0:
            for c in parts(P//a,a): yield (a,)+c
seen=defaultdict(list)
for P in range(2,37):
    for B in parts(P): seen[P,sum(a-1 for a in B)-1].append(B)
assert sum(map(len,seen.values()))==92
assert {k:v for k,v in seen.items() if len(v)>1}=={(36,9):[(2,2,9),(6,6)]}
def sector(d):
    persistent=[]; exceptions=[]; r=2
    while 2**(r-1)<=(d+1)*r:
      for P in range(2,(d+1)*r+1):
       for B in parts(P):
        if len(B)!=r-1: continue
        delta=sum(B)-r
        if P<=d+1: persistent.append(B)
        else:
         for x in range(B[-1],((d+1)*delta)//(P-d-1)+1):
          exceptions.append(B+(x,))
      r+=1
    return persistent,exceptions
P,E=sector(2)
assert set(P)=={(2,),(3,)}
assert set(E)=={(4,4),(4,5),(4,6),(2,2,2),(2,2,3)}
P,E=sector(3)
assert set(P)=={(2,),(3,),(4,),(2,2)} and len(E)==14
def key(C):
 z=prod(C); return z-sum(x-1 for x in C),z
bank=defaultdict(list)
for C in E: bank[key(C)].append(C)
for B in P:
 r=len(B)+1; p=prod(B); delta=sum(B)-r
 for K in range(2,max(key(C)[0] for C in E)+1):
  if (K+delta)%(p-1)==0:
   x=(K+delta)//(p-1)
   if x>=B[-1]: bank[K,p*x].append(B+(x,))
assert {k:sorted(v) for k,v in bank.items() if len(v)>1}=={
 (26,36):[(2,2,9),(6,6)],(29,40):[(2,2,10),(5,8)]}
```

The census and all proofs passed independent review.

Archive and peer lenses: [corrected summand ancestry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2422-operation-fibres-summand-closure-and-twin-center-ancestry.md) keeps the named parent; [Hurwitz self-product 42](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/self_product_s116j.py) keeps its reciprocal defect; [bounded residual bands](https://github.com/eliottcassidy2000/math/blob/19d63735f79c1968dd36969192ae908deccea010/agents/broadcast/MSG-2242-from-mac-mini-2026-07-13-mac-mini-s104-covering-case-c.md) suggest isolating finite exceptions. Peer's [bit reversal energy and exact dyadic rays](https://github.com/eliottcassidy2000/each-problem/commit/07477ac556ad838b00634cf5f883841d1cb00725) identifies two distinct endpoint addresses with equal response; the present result instead classifies the first permanent same-output ray in the product-sum carrier. No Chan–Pak inference.

Remaining: exact collision density below the constant-ratio sectors; compiling new Lean lemmas to extend the existing formally verified list core.
