# Transfer 2718 — neutral swaps erase the archived three-set traps

Source https://github.com/eliottcassidy2000/math/commit/22e32dc5e5379b6507438486813a76bcdf22d235 mac-mini S65. A strict scalar improvement digraph cannot contain a directed cycle, whether or not all exchange edges exist. The archive's four local minima over 3-subsets of [13] are correct for strict descent, but not for weak descent. Exact interval grid denominator Q=5045040=14*lcm(1,...,13). For three speeds, union all forbidden intervals, score Q minus union length. There are 286 triples. Reverse BFS from the unique global minimum {1,12,13} (score 3049200) along nondecreasing one-replacement edges reaches all 286. Hence every triple has a nonincreasing path to it, and the three nontrivial traps can escape via just one equal-score step:
{2,9,11}→{1,9,11}→{1,9,13}→{1,12,13}; scores 3072160,3072160,3067680,3049200.
{3,10,11}→{1,10,11}→{1,10,13}→global; scores 3066336,3066336,3060288,3049200.
{5,8,9}→{1,8,9}→{1,8,13}→global; scores 3083080,3083080,3076920,3049200.
Exact replay:
```python
from itertools import combinations
from collections import deque
Q=5045040
G=list(combinations(range(1,14),3))
def score(T):
    I=[]
    for v in T:
        d=Q//v; h=d//14
        for j in range(v):
            l=j*d-h; r=j*d+h
            if l<0: I.append((l+Q,Q)); l=0
            I.append((l,r))
    l=r=u=0
    for a,b in sorted(I):
        if a>r: u+=r-l; l,r=a,b
        else: r=max(r,b)
    return Q-u-r+l
f={T:score(T) for T in G}
start=(1,12,13)
assert f[start]==3049200 and sum(v==f[start] for v in f.values())==1
seen={start}; Qs=deque(seen)
while Qs:
    s=Qs.popleft()
    for t in G:
        if t not in seen and len(set(s)&set(t))==2 and f[t]>=f[s]:
            seen.add(t); Qs.append(t)
assert len(seen)==286
```
Thus the strict local-minimum signal is a plateau phenomenon here; a deterministic tie-breaking descent is possible by distance in the nonincreasing reachability graph. This directly complements Littlewood's named wiring fiber and physical exchange paths. No general unbounded-speed statement or larger-j extremality.
