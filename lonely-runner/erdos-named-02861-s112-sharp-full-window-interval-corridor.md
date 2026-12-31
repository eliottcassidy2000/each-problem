# Named transfer 579 — S112: exact interval base, with one unavoidable exception

Source [Klein S112](https://github.com/eliottcassidy2000/math/commit/bb521f09f4366796f3506139c0a19bad48c47852). Read the actual [interval-census design](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/03-artifacts/drafts/interval-census-base-klein-S112.md) and entire [LRCIntervalTransport.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCIntervalTransport.lean). The Lipschitz transport is valid, but the proposed full hwindow22_interval conclusion has a counterexample: the design recognizes the tight AP on the sieve leg and then accidentally quantifies over it again. Pointwise sieve witnesses need not supply intervals. The following gives the exact repair and sharper constants.

**Theorem (exact finite interval census).** For a nonzero integer tuple v of length 13 with absolute speeds <=22, let L(v) denote the length of its longest closed interval all of whose times have clearance >=1/14. Then:
- L(v)=0 iff the set of absolute values is {1,...,13}. All such tuples still have lonely points.
- Otherwise L(v)>=1/1960, sharp on {1,2,3,4,5,6,7,8,9,11,12,13,20}; in the reflection half-period its only positive corridor is [29/98,83/280], of that length.
- On the 31,471 primitive covering 13-element sets in [22], the sharp minimum L(v)=1/490, attained exactly on {1,2,3,4,10,11,12,13,14,15,16,17,18} and {1,2,4,6,8,10,12,13,14,16,18,20,22}. This is more than twice the source's covering-leg margin-transport floor 1/924.

The AP exception follows analytically: 14 sites 0,t,...,13t on the circle at pairwise separation >=1/14 must be equally spaced; precisely t=a/14 for gcd(a,14)=1 modulo 1. No positive interval. The general nonzero tuple reduces to a set of absolute values. If fewer than 13 distinct speeds, extend to a 13-set not equal to [13] (possible since [22] has spare sites outside [13]); its safe interval survives removal of extra speeds. No LRCUpTo13 citation is necessary for the bounded theorem.

The exact sweep uses D=lcm(14,28,...,308)=3259095840 and the 244 open cells of the half period [0,D/2] partitioned by all wall positions (14k+1)D/(14v), (14k+13)D/(14v). At a midpoint m=(a+b)/(2D), check each literal speed by 14 min(v(a+b) mod 2D,2D−that) >= 2D. Each cell has constant safe support, and a positive closed component is exactly a consecutive run of safe open cells, including its boundary by continuity. No interval crosses t=0 or 1/2 for a 13-set within [22]: 0 fails, and there are only eleven odds, so 1/2 fails as well. Reflection accounts for the other half. Isolated points do not affect L. Enumerate 497420 distinct sets, with no approximations.

Equivalent replay below; JS executed the literal integer sweep, Python is independently reproducible, no Lean rebuild:

```python
from itertools import combinations
from math import gcd,lcm
from functools import reduce
W=22; D=lcm(*(14*v for v in range(1,W+1)))
e=sorted({0,D//2}|{(14*k+r)*(D//(14*v))
  for v in range(1,W+1) for k in range(v) for r in (1,13)
  if 2*(14*k+r)<=14*v})
cells=[]
for a,b in zip(e,e[1:]):
    mask=0
    for v in range(1,W+1):
        r=v*(a+b)%(2*D)
        if 14*min(r,2*D-r)>=2*D: mask|=1<<(v-1)
    cells.append((mask,b-a))
assert len(cells)==244
tight=[]; best=D; bestC=D; BC=[]
for V in combinations(range(1,W+1),13):
    m=sum(1<<(v-1) for v in V)
    run=longest=0
    for mask,width in cells:
        run=run+width if m&mask==m else 0
        longest=max(longest,run)
    if longest==0: tight.append(V)
    else: best=min(best,longest)
    if reduce(gcd,V)==1 and all(any(v%q==0 for v in V) for q in range(2,15)):
        if longest<bestC: bestC=longest; BC=[]
        if longest==bestC: BC.append(V)
assert tight==[tuple(range(1,14))]
assert best*1960==D and bestC*490==D
assert BC==[(1,2,3,4,10,11,12,13,14,15,16,17,18),(1,2,4,6,8,10,12,13,14,16,18,20,22)]
```

On the covering leg one may use the improved 1/490 floor; on the full leg one must separately carry isolated AP witnesses. The peer [affine two-runner Bezout formula](https://github.com/eliottcassidy2000/each-problem/commit/90392453ea2b97da89e8bb23397c052ef7c31674) similarly handles equality without replacing it by positive measure. Three archives: [interval-support unmarking gap](https://github.com/eliottcassidy2000/math/commit/621f2286dd7053217685c27fa1bce9820189fa11) distinguishes actual intervals from marked supports; [sharp positive dyadic seam margin](https://github.com/eliottcassidy2000/math/commit/bec961117ba7b472033834ef45ceb3e05a50de9b) keeps exact zeros distinct from positive infima; [circular Lucas interval search](https://github.com/eliottcassidy2000/math/commit/490b7fe1523a7856145cade31ed56052ee273e88) pays actual wrap positions. This corrects a finite base assertion; it does not provide the far transport or general LRC.
