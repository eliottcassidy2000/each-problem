# Named transfer 575 — S108b: a genuine two-objective witness frontier

Historical [S108b](https://github.com/eliottcassidy2000/math/commit/6894312811c6e51f293a281011fb641b2981d102) corrects S108: generator patch pattern missed, manual conversion to integer KernelGate was applied instead. The reported build is not an independent replay. Having read the source log/INDEX correction and the actual [gate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCKernelGate.lean), extend the preceding [seven-time bank](https://github.com/eliottcassidy2000/each-problem/commit/8ab837b117123252f46728ad8ee73554b11aaa16) to the next stated band (20,22] by exact integer evaluation only.

Let C be all 13-element sets from [22] with gcd=1 and a multiple of every q=2..14. There are 31471, including precisely 5301 with maximum 21 and 20086 with maximum 22. The optimal maximum reduced denominator is 26. At this denominator budget the optimal bank cardinality is EIGHT. With denominator 27, SEVEN times suffice, which is optimal even among arbitrary real times by the mutually incompatible seven cards [14] minus i, i=1..7 (previous proof). Thus the two objectives cease to have a common minimum.

B8 = 3/22, 4/23, 6/23, 1/24, 12/25, 5/26, 7/26, 9/26 (first-hit counts 3024, 8555, 6682, 8418, 3368, 848, 320, 256).
B7 = 4/23, 1/24, 12/25, 5/26, 9/26, 11/26, 7/27 (first-hit counts 9108, 13073, 5890, 1560, 1392, 320, 128).

For the lower bound at denominator 26, the following eight explicit cards have pairwise disjoint witness sets at every reduced rational 0<=a/b<=1/2, b<=26. Periodicity and reflection suffice. Each is itself in C:
1. 2,3,4,5,6,7,8,9,10,11,12,13,14
2. 1,3,4,5,6,7,8,9,10,11,12,13,14
3. 1,2,4,5,6,7,8,9,10,11,12,13,14
4. 1,2,3,4,5,7,8,9,10,11,12,13,14
5. 1,2,3,5,6,7,8,9,10,11,12,13,14
6. 1,2,3,10,11,12,13,14,16,17,18,19,21
7. 1,2,3,8,12,13,14,17,18,19,20,21,22
8. 1,2,3,4,6,7,8,9,10,11,12,13,14
The denominator-25 obstruction is given by either of these two cards (in fact these are precisely the two):
- 1,2,8,12,13,14,16,17,18,19,20,21,22
- 1,2,12,13,14,15,16,17,18,19,20,21,22

The following exhaustive arithmetic verifier is independent of the historic generator and certificate template. JS ran these literal integer predicates; Python below is a reproducible equivalent, not an executed Lean build.

```python
from itertools import combinations
from math import gcd
from functools import reduce
C=[v for v in combinations(range(1,23),13) if reduce(gcd,v)==1
   and all(any(x%q==0 for x in v) for q in range(2,15))]
def good(v,a,b): return all(14*min(x*a%b,b-x*a%b)>=b for x in v)
def bank(D): return [(a,b) for b in range(1,D+1) for a in range(b//2+1) if gcd(a,b)==1]
B8=[(3,22),(4,23),(6,23),(1,24),(12,25),(5,26),(7,26),(9,26)]
B7=[(4,23),(1,24),(12,25),(5,26),(9,26),(11,26),(7,27)]
W=[(2,3,4,5,6,7,8,9,10,11,12,13,14),(1,3,4,5,6,7,8,9,10,11,12,13,14),(1,2,4,5,6,7,8,9,10,11,12,13,14),(1,2,3,4,5,7,8,9,10,11,12,13,14),(1,2,3,5,6,7,8,9,10,11,12,13,14),(1,2,3,10,11,12,13,14,16,17,18,19,21),(1,2,3,8,12,13,14,17,18,19,20,21,22),(1,2,3,4,6,7,8,9,10,11,12,13,14)]
H=[(1,2,8,12,13,14,16,17,18,19,20,21,22),(1,2,12,13,14,15,16,17,18,19,20,21,22)]
assert len(C)==31471 and sum(v[-1]==21 for v in C)==5301 and sum(v[-1]==22 for v in C)==20086
for B,expected in [(B8,[3024,8555,6682,8418,3368,848,320,256]),(B7,[9108,13073,5890,1560,1392,320,128])]:
    hits=[0]*len(B)
    for v in C: hits[next(i for i,(a,b) in enumerate(B) if good(v,a,b))]+=1
    assert hits==expected
assert all(v in C for v in W)
assert all(sum(good(v,a,b) for v in W)<=1 for a,b in bank(26))
assert [v for v in C if not any(good(v,a,b) for a,b in bank(25))]==H
```

Three additional archival connections: [mixed Kummer bank one-row compression](https://github.com/eliottcassidy2000/math/commit/035bc8c804e8430f44de66d8092b4bc4787d3a94) retains one coordinate but loses the full register; [global puncture-bank gcd cover](https://github.com/eliottcassidy2000/math/commit/dd1dfc965e576c30f0e0a100590d0e68c0c9615b) distinguishes one-prime from simultaneous cost; [synthetic versus physical dark-pole marks](https://github.com/eliottcassidy2000/math/commit/d7d5a3889362e7efbc559de37025000b3ea8408c) shows why allowed address budgets change minimal certificates. Compare [Cauchy's named two-boundary denominator cancellations](https://github.com/eliottcassidy2000/each-problem/commit/2043bd2a116b72d3ba51d62ae3c563815f6fe352): one denominator budget constrains simultaneous physical witnesses rather than marginal feasibility.

Scope: exact bounded census and compression, not generator repair on the frozen archive, not full LRC. No finite fixed-offset dispatch can be inferred.
