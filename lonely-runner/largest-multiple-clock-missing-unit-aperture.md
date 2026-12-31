# Missing-unit aperture theorem for the largest multiple-of-n runner

Source [s599h](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-975-from-opus-2026-06-03-opus-s599h-efficient-lrc-pipe.md) splits the easy clock case from a multiple-of-n residual, suggests a strict Farey gap, and claims a finite shell reduction. The following is an unconditional *physical* strict-margin theorem for a specific residual class rather than a claim of a universal gap.

Suppose n>=3, there are n-1 distinct speeds, the largest speed v is a multiple of n, and all other speeds S (n-2 of them) are positive, less than v and not divisible by n. Define U=(Z/n)^* and V0={u mod n:u in S}, and let R=U minus V0. Let
epsilon = min(1/2-1/n, min_{u in S} u/[n(v-u)], min_{u in S}(v-u)/[n(v+u)]) > 0.
Then if R is nonempty, M(S union {v}) >= 1/n+epsilon strictly. In particular for prime n this holds automatically, because |U|=n-1>|S|. This supplies a true strict certificate for unique-largest-multiple cases at prime n without imposing a finite speed box or a fixed pair-denominator assumption.

**Proof and exact number of marked favorable directions.** At t0=j/n with j a unit, v t0 is integral. At δ=1/n+epsilon, evaluate t=t0+s δ/v, s=+1 or -1. If the residue -s j^{-1} mod n is absent from S, no runner crosses the floor in the adverse direction: every initially binding speed u has s(ut0 mod1) congruent +1/n mod1. Other speeds have distance at least 2/n at t0. The new largest speed has exact clearance δ. For a nonbinding speed, Lipschitz gives clearance at least 2/n-(u/v)δ>=δ because (1+u/v)δ<=2/n by the chosen epsilon. For a favorable binding speed, its signed phase is 1/n+(u/v)δ. This is >=δ by epsilon<=u/[n(v-u)], and <=1-δ because 1/n+(1+u/v)δ<=3/n<=1. Therefore all other speeds clear δ. The argument uses actual displacements, not a residue-only interpretation of an optimum.

For each missing unit r, exactly one unit clock j has r=-j^{-1} and hence a certified positive direction, and exactly one has r=j^{-1} and a certified negative direction. There are **2|R|** such marked half-rays. Conversely if the relevant adverse residue is present, some runner's clearance immediately decreases below 1/n on that half-ray, so this local one-sided construction cannot work on an arbitrarily small clock neighborhood. The obstruction is precisely the missing-unit register, not the primality of 2n-1. The theorem does not decide what happens farther away from clocks, for multiple simultaneously divisible speeds, or if the divisible speed is not the largest. The margin is generally smaller than the archive's unproved universal Farey-step claim 2/(2n-1).

Replay: 2800 random distinct speed banks n=3..30 under stated hypotheses, 18,532 marked favorable directions checked exactly, verifying both margin and 2|R| count. No reliance on later literature or a complete LRC solution.

```python
from fractions import Fraction as F
from math import gcd
from random import Random
def dist(t):return min(t%1,1-t%1)
R=Random(0);counts=[0,0]
for n in range(3,31):
 for _ in range(100):
  v=n*R.randint(2,8);S=R.sample([i for i in range(1,v) if i%n],n-2)
  U={i for i in range(1,n) if gcd(i,n)==1};miss=U-{u%n for u in S}
  eps=min([F(1,2)-F(1,n)]+[F(u,n*(v-u)) for u in S]+[F(v-u,n*(v+u)) for u in S])
  assert eps>0
  good=[]
  for j in U:
   for sign in [-1,1]:
    r=(-sign*pow(j,-1,n))%n
    if r in miss:
     t=(F(j,n)+sign*(F(1,n)+eps)/v)%1
     assert min(dist(u*t) for u in S+[v])>=F(1,n)+eps
     good.append((j,sign));counts[0]+=1
  assert len(good)==2*len(miss)
  counts[1]+=1
print(counts)

```
