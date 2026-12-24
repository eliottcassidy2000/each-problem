# Transfer 212/5047 — simultaneous midpoint wall divisor census and sharp gap

Source: [THM-778, S7](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-778-centered-christoffel-endpoint-skew-product.md), including the post-pull equal-valuation double-wall obstruction; [THM-779](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-779-r8-token-walk-blocking-criterion.md) provides the exact collision-hop rule and explicitly withdraws universal raw wall counts. The present theorem counts simultaneous walls exactly at every owner count and isolates their entire metric contribution.

## 1. Divisor ledger instead of time sorting

For each named positive integer speed w, define midpoint clock E_w={(2i+1)/(2w):0<=i<w}. Let h(x) count owners with x in E_w. Write w=2^t m (m odd). Reduce any event to a/(2d) with gcd(a,2d)=1 and 0<a<2d. Its denominator part d satisfies d|w and w/d odd; conversely every such reduced fraction is an event, since wx=(w/d)a/2 is a half-integer. Therefore all events with denominator part d share the same named owner set
    O_d={w:d|w, w/d odd}, N_d=|O_d|.
One can tabulate N_d by visiting only the divisors of each odd m at fixed t: d=2^t e with e|m. There is no need to sort all sum(w) events. The exact histogram is
    # distinct walls of multiplicity k = sum_(d:N_d=k) phi(2d).
In particular sum_d N_d phi(2d)=sum_w w. The actual chronological order is not retained by this histogram; owner sets plus reduced fractions are the enriched read.

## 2. All multiplicity thresholds have an exact circular gap

Let B_k be the walls where at least k owners switch, with D_k={d:N_d>=k}. If D_k is empty, so is B_k. Otherwise let d*=max D_k. The largest circular gap in B_k is exactly 1/d*. Indeed B_k contains the entire E_d* midpoint grid: all N_d* named owners are odd multiples of d*, so they wall together at every midpoint of that grid. This bounds the gaps above by 1/d*. But all reduced denominators in B_k are at most 2d*, and therefore the first event lies no closer to zero than 1/(2d*), achieved by 1/(2d*); likewise the last is 1-1/(2d*). This gap across zero attains the bound.

Equivalently d* is the largest gcd of a k-subset with all owner 2-adic valuations equal. A k-subset with a common midpoint must have those valuations equal, and its common grid is E_g with g its gcd. Conversely the N_d owner set supplies a k-subset of odd multiples, whose gcd is at least d. This proves the equivalence. It includes THM-778's k=2 rule but covers all higher coincidences. Crucially aggregating multiple midpoint grids cannot improve the **worst translated interval** threshold beyond the densest qualifying grid. The result does allow substantial improvements on actual marked core windows away from zero.

## 3. Prime-sheet pierce at arbitrary excess

At prime sheet scale p and threshold 1/(2p), assume all exceptional w are coprime to p; each is a singleton strict-bad token off its wall and contributes nothing at its wall (THM-773). If r=p+s active owners are present off walls, then every simultaneous wall of multiplicity >=s+1 leaves at most p-1 tokens and pierces the deck. If r<p, the deck is never blocked and this test is unnecessary. Let P be the quotient core, with b=max(P), M(P)>1/(2p). The b-Lipschitz margin gives a closed core-safe interval of length at least 2(M(P)-1/(2p))/b. Consequently the midpoint-count obstruction suffices whenever
    d* >= b/[2(M(P)-1/(2p))],
using k=s+1 in Section 2. This is sharp only as a schedule-only, arbitrary-translation criterion, NOT an optimum for actual core incidence. Outside the high-multiplicity wall set, collisions can also pierce the deck; no converse for LRC is claimed.

A more informative finite test counts the actual window. For closed [L,R] subset [0,1], set a0=ceil(2dL), a1=floor(2dR). The number of units a/(2d) inside it is exactly
    sum_(q|2d) mu(q) (floor(a1/q)-floor((a0-1)/q)).
Sum over D_k. Fractions across different reduced denominators are disjoint, so no inclusion-exclusion across d is needed. Positive count certifies a witness on a known closed core-safe window. The formula also supports locating an actual piercing point by enumerating or binary searching units within a positive bin. It does not by itself find a sharp safe core window.

Example p=7, r=8, W={3,9,5,25,2,4,8,16}, P={1,2,3,4,5}. Here D_2={1,3,5}, d*=5, and the generic gap is 1/5. At x=1/6 the core margin is 1/6; a closed safe interval is [31/210,13/70], length 4/105, too short for the generic cutoff. It misses E_5 entirely, but the d=3 reduced bin contributes exactly one point (1/6); d=1 contributes none. At the corresponding lifted physical deck, the two free sheets give t=1/6 (clearance 1/6) and t=19/42 (clearance 1/14). This is a genuinely shorter marked-window certificate, not a new bound for the unrestricted conjecture.

## Exact replay

1,200 randomly chosen labeled clock sets (sizes 2..9, speeds <=80) verified the full histogram and every nonempty multiplicity gap against direct exact rational wall enumeration. 10,866 closed rational window counts checked via Mobius inclusion-exclusion. All-scale proofs above are independent of these finite checks.

```python
from fractions import Fraction as F
from math import gcd,lcm
from collections import Counter
from random import Random
def v2(w):return (w&-w).bit_length()-1
def phi(n):return sum(gcd(j,n)==1 for j in range(1,n+1))
def divs(n):return [d for d in range(1,n+1) if n%d==0]
def mobius(n):
 p=2;v=1
 while p*p<=n:
  if n%p==0:
   n//=p;v=-v
   if n%p==0:return 0
  p+=1
 return -v if n>1 else v
def table(W):
 T=Counter()
 for w in W:
  t=v2(w)
  for a in divs(w>>t):T[(1<<t)*a]+=1
 return T
def direct(W):
 C=Counter(F(2*j+1,2*w) for w in W for j in range(w))
 return C
def ceil(x):return -((-x.numerator)//x.denominator)
def count_units(d,L,R):
 n=2*d;lo=ceil(n*L);hi=(n*R).numerator//(n*R).denominator
 return sum(mobius(q)*(hi//q-(lo-1)//q) for q in divs(n))
rng=Random(778);checks=0
for _ in range(1200):
 W=rng.sample(range(1,81),rng.randrange(2,10));T=table(W);C=direct(W)
 H=Counter()
 for d,h in T.items():H[h]+=phi(2*d)
 assert H==Counter(C.values())
 assert sum(h*phi(2*d) for d,h in T.items())==sum(W)
 for k in range(1,len(W)+1):
  D=[d for d,h in T.items() if h>=k]
  E=sorted(x for x,h in C.items() if h>=k)
  assert bool(D)==bool(E)
  if E:
   assert max(b-a for a,b in zip(E,E[1:]+[E[0]+1]))==F(1,max(D))
   for _ in range(3):
    L,R=sorted(F(rng.randrange(101),100) for a in range(2))
    assert sum(count_units(d,L,R) for d in D)==sum(L<=x<=R for x in E)
    checks+=1
print('histograms',1200,'closed window checks',checks)
p=7;W=[3,9,5,25,2,4,8,16];P=[1,2,3,4,5]
L,R=F(1,6)-F(2,105),F(1,6)+F(2,105)
T=table(W);D=[d for d,h in T.items() if h>=2]
print('eligible denominator parts',D,'interval',L,R,'hits',[(d,count_units(d,L,R)) for d in D])
x=F(1,6)
def dist(x):return min(x%1,(-x)%1)
good=[]
for k in range(p):
 t=(x+k)/p;m=min(dist(w*t) for w in W+[p*v for v in P])
 if m>=F(1,14):good.append((t,m))
print('physical witnesses',good)
```

## Three archived lenses and a peer

- [42 totient-divisor identity](https://github.com/eliottcassidy2000/math/commit/15144b712bab52937c4e9f2be8be7ac0574437b7): the 42 in t=19/42 is a literal reduced physical denominator; phi(42)=12 is a separate count, not a proof from a numerical echo.
- [Cluster-gcd ladder](https://github.com/eliottcassidy2000/math/commit/565c62a8be0b6d75d336e312d444700277ef825a): the gcd marks a common clock, but the present maximum over valuation-coherent subsets has a sharp metric interpretation without asserting that the cluster theorem solves other branches.
- [Jordan totient / signed coincidence spectrum](https://github.com/eliottcassidy2000/math/commit/1f58f54a9db21cc7bfb49d42d2d370bc84c70073): here ordinary totients count actual reduced midpoint bins; the Mobius interval read retains the phase otherwise removed by averaging.
- [Opus block-width propagation](https://github.com/eliottcassidy2000/each-problem/commit/4083ca50a27b916ffc65de00d5e5c4bb5a4893b9): the marked input interval strongly improves an independently budgeted gap, whereas our exact circular optimum shows no unlabeled aggregation can improve the generic gap.

Next: combine the exact reduced-bin interval test with core-safe interval decomposition and the collision-hop obstruction at simple walls; the latter may rescue cases with no simultaneous event on the marked interval.
