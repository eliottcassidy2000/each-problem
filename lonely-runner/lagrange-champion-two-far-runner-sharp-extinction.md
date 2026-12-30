# Sharp two-runner extinction of the archived closed champion

Based on [Erdos transfer 432](https://github.com/eliottcassidy2000/each-problem/commit/ee1d11b6967c2ee48934a270d864a575fcdb7bae), independently replayed. Let S={1,...,11,13,36}, h=1/14. The closed safe set is the six unit marks a/14 and two reflected intervals I=[1044,1045]/2520 and 1-I. The following is an all-integer-speed theorem for this fixed S at the *stronger* threshold h, not a counterexample to Lonely Runner.

For two distinct positive integer added speeds w<v, with neither individually erasing I, the largest possible smaller speed is:
* 603 for erasing I entirely (unique maximizing pair 603,654).
* 644 for making the surviving I measure zero (unique pair 644,695, leaving precisely the left endpoint).
* 584 for erasing the *entire* closed safe set (unique maximizing pair 584,644).

All three pairs individually leave positive length. These are separate cutoffs: at least one speed must be divisible by 14 to erase the six atomic marks. The first pair does not, whereas the third does. The second pair leaves a reflected pair of endpoint witnesses even though 644 kills the six marks.

## Proof
Write L=1/2520. For a speed u the bad set on I is the union of open intervals ((14j-1)/(14u),(14j+1)/(14u)). Period decomposition shows its measure <= L/7+1/(7u), since complete periods contribute 1/7 and the remainder meets at most one period's worth of bad points. Thus w>1008 cannot cover all of I even up to a null set: 2L/7+2/(7w)<L. It suffices to exclude larger competitors to the three displayed witnesses, i.e. 584<=w<=1008. In this range I can meet at most one bad interval of w, because the intervening safe gap has length 6/(7w)>L. Its bad mass is at most 1/(7w). Consequently covering up to a null set requires
  L <= 1/(7w)+L/7+1/(7v),
or v(6w-2520)<=2520w. This gives a finite exact bank of 91,474 distinct integer pairs. All speeds here exceed 360, so individually they cannot erase positive mass.

Use scaled coordinates 2520t, with I=[1044,1045]. A speed u gives endpoints 2520(14j±1)/(14u). Sort and merge the clipped open intervals; to cover the closed I the initial left endpoint must be strictly below 1044, every successive contact strictly overlaps, and the final right endpoint exceeds 1045. For the zero-mass condition replace strict comparisons by nonstrict. Exact rational comparisons give five, twelve, and one successful pairs in this bank for the three respective tests. The maxima and their uniqueness follow. Reflection symmetry gives the result for 1-I. At the atomic marks a/14, multiplication by a unit preserves nonzero residues, so a speed kills these iff divisible by 14.

Explicit witnesses: for 603 use j=250, for 654 j=271; their scaled intervals overlap from 1044.4776... to 1044.4954... and extend past both ends. For 584 use j=242, for 644 j=267; overlap is [1044.5031...,1044.5547...] and the two outer endpoints are strict. For 644/695, the bad interval for 695,j=288 starts at exactly 1044 and overlaps the 644 interval. These checks can be read exactly from the endpoints below.

## Reproducible exact Python
```python
from fractions import Fraction as F
from functools import lru_cache
from math import lcm
S=list(range(1,12))+[13,36]
D=14*lcm(*S)
cells=[(0,D)]
for u in S:
    e=D//(14*u)
    cells=[(max(a,(14*j+1)*e),min(b,(14*j+13)*e))
           for a,b in cells for j in range(u)
           if max(a,(14*j+1)*e)<=min(b,(14*j+13)*e)]
assert cells==[(360360,360360),(1081080,1081080),(1801800,1801800),
 (2090088,2092090),(2952950,2954952),(3243240,3243240),
 (3963960,3963960),(4684680,4684680)]
@lru_cache(None)
def bad(u):
    return [(F(2520*(14*j-1),14*u),F(2520*(14*j+1),14*u))
            for j in range(u+1)
            if 2520*(14*j-1)<1045*14*u and
               2520*(14*j+1)>1044*14*u]
def cover(w,v,strict):
    end=F(1044)
    for left,right in sorted(bad(w)+bad(v)):
        if left>end or (strict and left==end): return False
        end=max(end,right)
        if end>1045 or (not strict and end==1045): return True
    return False
banks=[[],[],[]]
checks=0
for w in range(584,1009):
    for v in range(w+1,2520*w//(6*w-2520)+1):
        checks+=1
        if cover(w,v,True):
            banks[0].append((w,v))
            if w%14==0 or v%14==0: banks[2].append((w,v))
        if cover(w,v,False): banks[1].append((w,v))
assert checks==91474
assert list(map(len,banks))==[5,12,1]
assert [[pair for pair in B if pair[0]==max(p[0] for p in B)]
        for B in banks]==[[(603,654)],[(644,695)],[(584,644)]]
```
Independent JS integer cross-product replay completed (91,474 pairs and the base interval bank).

## Abstract-structures connections
- [Global spine flip endpoint telescope](https://github.com/eliottcassidy2000/abstract-structures/commit/ec2ec1913d5a23161b6d70372764c7e31313be49): here too the terminal boundary inequalities carry information the aggregate loses.
- [Odd-card fault intersection](https://github.com/eliottcassidy2000/abstract-structures/commit/544a91f08b3ee49e2418d5f5d20be771230476ec): the joint response needs the named intersections, not separate single-speed statistics.
- [Cross-intersection bounded contact switches](https://github.com/eliottcassidy2000/abstract-structures/commit/3c57e4a8b271853c903b8851087c873304dfa3df): the capacity bound first reduces the bank, then the interval contact checks decide realizability.
