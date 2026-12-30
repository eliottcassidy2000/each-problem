# S67j transfer: seven-vertex regular tournament landscape has exact score-neutral barrier and hitting clock

The [S67j archive](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec) found rough Hamilton-height landscapes and the three regular seven-site classes. The new calculation keeps the literal score-preserving move: reverse all three arcs of a directed triangle. This gives a closed three-state stochastic quotient and an exact local optimization obstruction. It is not a claim about the unrestricted one-arc landscape or all n.

For every regular labelled tournament on seven vertices, outdegree 3, there are 14 directed triangles. Counting their reversals gives the following exact table, constant on every board with the specified H (Hamilton paths):
| H | labelled boards | to 189 | to 175 | to 171 |
|---:|---:|---:|---:|---:|
| 189 | 240 | 0 | 0 | 14 |
| 175 | 720 | 0 | 7 | 7 |
| 171 | 1680 | 2 | 3 | 9 |

This is directly enumerated on all 2^21 labelled tournaments, not inferred from assuming the archived class count. Reversal preserves every named outdegree, and the table is independently checked board by board. It follows that 175 is a genuine trapped score-neutral plateau: every route from that height to 189 must pay a fall to 171. The smallest possible loss is **4**, and two triangle switches suffice (175→171→189). Allowing neutral moves does not help; every strictly increasing move from 171 selects either 175 or189.

Select a regular labelled board uniformly and at each step choose uniformly among strictly improving directed triangle reversals, ending when none available. H=171 has five improving directions of which two go to189 and three go to175; H=175 is trapped and H=189 is already global. Thus the exact success fraction is
    240/2640 + (1680/2640)(2/5) = 19/55.
This is a specified algorithm/start distribution, different from the archive's random one-arc climb.

If instead every triangle reversal is chosen uniformly (downhill allowed), H is a three-state Markov chain with rows of the table divided by 14. Its stationary probabilities at (189,175,171) are (1,3,7)/11 by detailed balance; the other two eigenvalues are (1±√15)/14 by trace/determinant. The absorption time at 189 has mean 12 from 175 and 10 from 171: equations e_B=1+(e_B+e_C)/2, e_C=1+(3e_B+9e_C)/14. The killed B,C transition has eigenvalues (8±√22)/14, so the survival tail has the exact two-mode exponential form. Thus the roughness is not parity here: regularity fixes a score slice, the named triangle move changes the next invariants, and the resulting three-level landscape has a definite energy barrier plus an exact escape time. It does not give unrestricted Chan–Pak.

## Runnable independent exact census

```python
from itertools import combinations
from collections import Counter, defaultdict
n=7
edges=list(combinations(range(n),2))
idx={e:i for i,e in enumerate(edges)}
def arc(M,i,j):
    return (M>>idx[i,j])&1 if i<j else 1-((M>>idx[j,i])&1)
def H(M):
    dp=[[0]*n for _ in range(1<<n)]
    for i in range(n):dp[1<<i][i]=1
    for S in range(1,1<<n):
        for i in range(n):
            if dp[S][i]:
                for j in range(n):
                    if not S>>j&1 and arc(M,i,j):
                        dp[S|1<<j][j]+=dp[S][i]
    return sum(dp[-1])
heights={}
for M in range(1<<len(edges)):
    score=[0]*n
    for e,(i,j) in enumerate(edges):
        score[i if M>>e&1 else j]+=1
    if score==[3]*n: heights[M]=H(M)
assert Counter(heights.values())=={189:240,175:720,171:1680}
expected={189:{171:14},175:{171:7,175:7},171:{171:9,175:3,189:2}}
for M,h in heights.items():
    out=Counter()
    for i,j,k in combinations(range(n),3):
        if arc(M,i,j)==arc(M,j,k)==arc(M,k,i):
            target=M^(1<<idx[i,j])^(1<<idx[j,k])^(1<<idx[i,k])
            out[heights[target]]+=1
    assert out==expected[h]
```

The same algorithm was independently executed in exact integer JS: all 2640 boards and all 36,960 named triangle reversals verified. This establishes strong lumpability for the stated move and objective, not adjacency-isomorphism reconstruction from H alone at other orders.
