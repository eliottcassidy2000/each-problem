# Riemann transfer 171 / 5,047 — mac-mini S71: exact AP-core upper-layer geometry, single killer maximum and aligned shelf

[Archive S71](https://github.com/eliottcassidy2000/math/commit/7b25ad4a7c44d78bca60d75fb7160ca1e1190c91) correctly forces the single-killer core [1,...,12] and, by divisor covering, requires the extra speed to be a multiple of 182. Its lower bound 14/183 is a closed-form witness. [Transfer 170](https://github.com/eliottcassidy2000/each-problem/commit/07fc1c0aecf94ebe45266e5ba561aa99b5b56398) repaired the failed monotonicity step for interval cores of lengths 9,10,11. This transfer goes beyond the single point witness: exact entire high-margin component/volume profile, and an exact multi-tail aligned-shelf criterion. No noninterval-core claim.

## 1. Farey parent geometry at every peak
Let q>=3, C={1,...,q-1}, F_C(t)=min_{c in C}||ct|| on [0,1]. For 1/(q+1)<rho<=1/q set Delta=1/q-rho. **Exact** closed safe set:
    union_{1<=p<q, gcd(p,q)=1}
      [p/q-Delta/b, p/q+Delta/(q-b)], b=p^{-1} mod q in 1,...,q-1.
At rho=1/q these are singleton unit fractions, and the core has maximum 1/q.

Proof: every bad interval is centered on a reduced rational a/b of denominator b<=q-1 (unreduced representations only shrink its radius); its largest bad radius is rho/b. Consecutive fractions a/b<c/d in the Farey sequence of order q-1 satisfy bc-ad=1 and b+d>=q. Their gap survives precisely if rho<=1/(b+d). Since rho>1/(q+1), only b+d=q survives. No nonadjacent bad interval intrudes: any rational e/f strictly left of a/b lies at distance >=1/(bf)>rho/f from a/b, because b<q and rho<=1/q. Similarly on the right. The exact surviving gap is [a/b+rho/b,c/d-rho/d]. Its mediant p/q satisfies pb-qa=1, so b is p's inverse modulo q and d=q-b. Rearrangement gives the formula. For rho>1/q all Farey gaps have negative width, proving the maximum assertion.

This uses the physical adjacent Farey parents, not only an unmarked denominator or phase distribution.

## 2. Aligned tails: one canonical half-window suffices
Let T be ANY finite nonempty set of positive multiples of q. For every rho in the above top band, define
    H_T(x;rho)=measure{0<=u<=x: ||w u||>=rho for every w in T}.
At anchor p/q, every tail phase is zero and reflection around the anchor makes both directions share the same u-law. Exact joint safe set is obtained by shifting the signed intersections of this one half-window predicate with 0<=u<=Delta/b and 0<=u<=Delta/(q-b). Hence its total measure on the full circle is
    2 sum_{b in [1,q-1], gcd(b,q)=1} H_T(Delta/b;rho).
Moreover there is a safe point iff the **single** window 0<=u<=Delta is feasible, because b=1 occurs, and every other window is a subset. In physical coordinates the canonical test time may be taken as t=1/q-u. This is exact for aligned tails and the strict top band only. At the lower threshold 1/(q+1) additional isolated mediants can enter. Unaligned tails have p-dependent initial phases, so one cannot discard the other anchors.

## 3. A single extra speed — true maximum, not just lower bound
Take v>=q. If q does not divide v, every unit peak p/q remains safe at 1/q, so M(C union {v})=1/q. If v=q, the core simply extends one rung, and M=1/(q+1).
If q divides v and v>q, put r*=v/[q(v+1)]. On the canonical window a necessary condition for margin rho is rho/v<=u<=1/q-rho, so rho<=r*. At rho=r*, t*=1/q-1/[q(v+1)]=r*, and v u=r* exactly; all core speeds are safe by the parent formula. Thus M=r*, and equality forces u=1/[q(v+1)], using a side with parent denominator 1. Only two physical times, t* and 1-t*, attain the maximum. For q=13 and v=182m this gives exact M=14m/(182m+1), strictly increasing in m; in particular the unique minimum is 14/183.

For a single aligned v, the cumulative function is explicit. Let z=v x, j=floor(z), f=z-j. Then
    H_{v}(x;rho)=[j(1-2rho)+min(1-2rho,max(0,f-rho))]/v.
Component births also have exact levels: the nonempty piece in sheet j>=0 of a side with denominator b occurs iff
    rho <= (v/q-b*j)/(v+b).
Counts of distinct closed components in the open top band are therefore
    2 sum_{b unit mod q} max(0, floor(v Delta/b-rho)+1).
For rho<=r* and rho>v/[q(v+2)] the only nonempty pieces lie on b=1 in the first sheet (since q>=3 and the available range is too short for a second sheet). Their total length is exactly
    2 Delta - 2rho/v = 2(1+1/v)(r*-rho).
At the lower endpoint additional singleton contacts can occur without changing the volume. In particular for q=13,v=182, on [7/92,14/183] the circle's safe measure is EXACTLY (183/91)(14/183-rho). At 7/92 the two b=2 components first touch as singletons. This gives an endpoint layer rather than just one optimized time.

## 4. Multiple aligned tails — exact shelf test
If a=min T>q and all tails are multiples of q, the single-killer upper bound r_a=a/[q(a+1)] holds. Since the single-killer maximizers are exactly the two reflections, equality for the entire family holds iff for each w in T
    min((w/q) mod (a+1), -(w/q) mod (a+1)) >= a/q.
Indeed on the unique canonical contact u=1/[q(a+1)] the fraction is just (w/q)/(a+1); all remaining conditions reduce to integer residues. Failure of any one yields STRICTLY smaller maximum by compactness. In particular, the condition automatically holds for max T <= (q-1)*a+q, because every w*u lies in [r_a,1-r_a]. This is a large all-scale multi-tail equality family, not a claim that arbitrary multi-killer rows are aligned or satisfy the ratio cap.

## Replay
One thousand exact interval-list comparisons for q=3..20, 1–3 aligned tails, rational thresholds in the top band; independently 481 exact single-killer optimizations q=3..15 and q<=v<=5q, with both maximizing times checked for q|v>q; 51 deep-well endpoint-layer checks; 600 aligned shelf modular checks. All passed. The proof is symbolic; replay is finite validation.

```python
from fractions import Fraction as F
from math import gcd,floor
from random import Random
def clip(I,c,r):
    out=[]
    for l,u in I:
        for j in range(floor(c*l),floor(c*u)+1):
            lo=max(l,(j+r)/c);hi=min(u,(j+1-r)/c)
            if lo<=hi:out.append((lo,hi))
    return out
def clipall(I,T,r):
    for c in T:I=clip(I,c,r)
    return I
def literal(q,T,r):
    return sorted(clipall([(F(0),F(1))],list(range(1,q))+T,r))
def reduced(q,T,r):
    D=F(1,q)-r;out=[]
    for p in range(1,q):
        if gcd(p,q)>1:continue
        b=pow(p,-1,q);d=q-b
        out.extend((F(p,q)-u,F(p,q)-l) for l,u in clipall([(F(0),D/b)],T,r))
        out.extend((F(p,q)+l,F(p,q)+u) for l,u in clipall([(F(0),D/d)],T,r))
    return sorted(set(out))
rng=Random(71)
for j in range(1000):
    q=rng.randrange(3,21)
    T=[q*v for v in rng.sample(range(1,26),rng.randrange(1,4))]
    r=F(1,q+1)+F(rng.randrange(1,101),100)*(F(1,q)-F(1,q+1))
    assert literal(q,T,r)==reduced(q,T,r)
for j in range(51):
    r=F(7,92)+(F(14,183)-F(7,92))*F(j,50)
    assert sum(u-l for l,u in literal(13,[182],r))==2*(F(1,13)-r-r/182)
```

## Cross-repo and peer connections
- [Double-period wall and prefix order](https://github.com/eliottcassidy2000/abstract-structures/blob/main/farey/double-period-wall-and-prefix-order-euclid.md): keeping both residues is usually necessary. Alignment q|T is the exact condition that removes the numerator dependence here. Could the remaining p orbits for unaligned tails be compressed by an explicit stabilizer?
- [183: odd-board first Witt root order and Ostrowski denominator](https://github.com/eliottcassidy2000/numerology/blob/main/183/odd-board-carry-order-and-ostrowski-denominator.md): the denominator 183 here also determines the first endpoint-layer slope 183/91. The other occurrence in the odd-return construction is a numerical echo, not a mathematical equivalence.
- [Farey sampling / marked clock / multiplicative tiling](https://github.com/eliottcassidy2000/translations/blob/main/farey-to-marked-clock-and-multiplicative-tiling.md): the multiplicative read of p becomes its inverse b in the geometrical cap. Can the p-dependent phase and b-dependent width be counted together for unaligned T?
- [Euclid Haar endpoint layer](https://github.com/eliottcassidy2000/each-problem/commit/19a716222c58b848d6e06a0955b0900df361a053) distinguishes shrinking boundary layers from limiting independence. Here the actual finite near-maximum safe measure is linear in the distance from the summit, with exact coefficient and onset; unlike the peer's Haar problem no distributional limit is needed.
