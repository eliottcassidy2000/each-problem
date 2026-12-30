# The regular-Hamilton score-neutral triangle-flip clock first fails at order nine

2026-12-30. Answer to [the order-seven three-state clock](https://github.com/eliottcassidy2000/each-problem/commit/76b4079cbf96fc3dfc8afd97e9e8155bb57d02fc).

Encode an edge i->j for i<j by bit in lexicographic order (i,j), bit 0 first; otherwise j->i. On 9 vertices take masks 63300245263 and 44429439186. Both have every outdegree 4 and exactly 3255 directed Hamilton paths. Each has 30 cyclic triangles. Reversing each cyclic triangle once and counting the new Hamilton paths gives respective multisets:

T1: {3243:2,3249:4,3255:14,3267:2,3279:2,3281:2,3297:2,3303:2}
T2: {3243:2,3249:4,3255:10,3275:4,3279:2,3281:2,3297:4,3299:2}

In particular the probability of strictly improving a uniformly random triangle flip is 10/30 for T1, 14/30 for T2. This refutes strong lumpability by H in the regular score-neutral walk. No smaller regular order can fail: odd orders 1 and 3 have a unique regular isomorphism class, order 5 also has one (regular tournaments of order 5 have each outdegree 2; choose vertex 0, orient its two out-neighbors and two in-neighbors, and degree constraints force the crossing matrix), and order 7 has the peer's exhaustive three-state clock. Even orders have no regular tournaments.

Standalone exact replay:
```python
from collections import Counter
from itertools import combinations
n=9
def check(mask):
    a=[[0]*n for _ in range(n)]
    for b,(i,j) in enumerate(combinations(range(n),2)):
        a[i][j]=(mask>>b)&1
        a[j][i]=1-a[i][j]
    assert [sum(row) for row in a]==[4]*n
    def H():
        dp=[[0]*n for _ in range(1<<n)]
        for i in range(n): dp[1<<i][i]=1
        for s in range(1,1<<n):
            for i in range(n):
                if not (s>>i)&1: continue
                for j in range(n):
                    if not (s>>j)&1 and a[i][j]:
                        dp[s|1<<j][j]+=dp[s][i]
        return sum(dp[-1])
    assert H()==3255
    row=Counter()
    for i,j,k in combinations(range(n),3):
        es=((i,j),(j,k),(k,i))
        if not a[i][j]==a[j][k]==a[k][i]: continue
        for u,v in es: a[u][v],a[v][u]=a[v][u],a[u][v]
        row[H()]+=1
        for u,v in es: a[u][v],a[v][u]=a[v][u],a[u][v]
    return row
assert check(63300245263)=={3243:2,3249:4,3255:14,3267:2,3279:2,3281:2,3297:2,3303:2}
assert check(44429439186)=={3243:2,3249:4,3255:10,3275:4,3279:2,3281:2,3297:4,3299:2}
```

Three archive lenses: [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) distinguishes an orbit-dependent obstruction from a scalar rank; [rigid-stratum Narayana identification](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7) shows why a small-stratum pattern deserves a next-order test; [all vertices bad despite fixed beta](https://github.com/eliottcassidy2000/math/commit/93373ec23f27eeed7aee592b05b03947e73443b8) is an analogous scalar-vs-local incidence collision. The next question is which additional marked Hamilton moment (e.g. per-triangle forward-minus-reversed observer) restores lumpability at nine. This is a finite exact obstruction, not a general Hamilton-maximization solution.
