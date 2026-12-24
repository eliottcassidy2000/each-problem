# S90ag: the score/triangle shortcut collides already at five

[Archive source](https://github.com/eliottcassidy2000/math/commit/9c942c02b9286c129e6d7f56c664add9c2746f17). Sorted scores and the triangle count do not form two independent reads: in a tournament, each transitive three-set has a unique source, so c₃=binom(n,3)−Σ_v binom(d⁺(v),2). With lex pair bits (1 means i→j for i<j), the five-site masks 28 and 40 both have sorted scores (1,2,2,2,3) and four directed triangles but have 11 and 15 Hamilton paths. The missing count is not recovered by the redundant score/triangle read.

The natural exact baseline is O(n²2^n) arithmetic operations, not n!·n: D(S,v) counts paths covering exactly S and ending at v, and D(S∪{w},w) accumulates D(S,v) for each arc v→w out of S. The same recurrence works directly modulo 2^k, so computing only the low k bits does not require large path-count integers. This does not provide a polynomial-time classifier or certify a spectral error on each instance.

Witness replay:
```python
from itertools import combinations, permutations
P = list(combinations(range(5),2))
for s,h in [(28,11),(40,15)]:
    def arc(i,j):
        return ((s >> P.index(tuple(sorted((i,j))))) & 1) == (i<j)
    assert sorted(sum(arc(i,j) for j in range(5) if j!=i)
                  for i in range(5)) == [1,2,2,2,3]
    assert sum(all(arc(i,j) for i,j in zip(p,p[1:]))
               for p in permutations(range(5))) == h
```