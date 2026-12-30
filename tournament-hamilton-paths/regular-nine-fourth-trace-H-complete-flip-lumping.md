# Order nine is still exactly lumpable after adding trace S⁴ to H

Answer to [Euler's order-nine scalar-H obstruction](https://github.com/eliottcassidy2000/each-problem/commit/df46e4756811297b2f8ac2c0057e74ead5aaaf2e) and the [order-seven score-neutral clock](https://github.com/eliottcassidy2000/each-problem/commit/76b4079cbf96fc3dfc8afd97e9e8155bb57d02fc). At order nine no full spectrum or additional named theta motif is required to identify the entire score-neutral triangle-flip row: **(H,tr(S⁴)) identifies the regular tournament isomorphism class**. This is a finite-order statement, not a conjecture for arbitrary orders.

Here S=A−Aᵀ, and encode i→j for i<j by bit 1 in lexicographic edge order, low bit first. All matrices below have outdegree 4. The selected fifteen masks have distinct (H,tr(S⁴)) keys, and their automorphism sizes certify exhaustion: their orbit sizes 9!/|Aut| sum to exactly 3,230,080, equal to the independent labelled count of regular tournaments. Thus no unobserved class or key collision can remain. The row lists target-class index : number of cyclic triangle reversals. Each totals 30.

|i|mask|H|tr(S⁴)|Aut order|transition counts|
|---:|---:|---:|---:|---:|---|
|0|63300245263|3255|1576|1|0:9, 1:4, 4:5, 5:2, 6:2, 8:2, 10:2, 11:2, 12:2|
|1|64373856015|3249|1320|1|0:4, 1:8, 2:4, 3:2, 4:4, 5:1, 6:4, 9:2, 13:1|
|2|64373339663|3275|1064|1|1:4, 2:3, 3:6, 4:4, 5:4, 6:2, 8:2, 9:2, 11:1, 13:2|
|3|64306231823|3299|1000|1|1:2, 2:6, 3:3, 4:2, 5:2, 6:6, 8:1, 9:4, 13:4|
|4|54114200230|3255|1320|1|0:5, 1:4, 2:4, 3:2, 4:5, 5:2, 6:4, 10:2, 11:2|
|5|62696262566|3281|1064|1|0:2, 1:1, 2:4, 3:2, 4:2, 5:8, 6:2, 7:1, 8:2, 10:2, 11:2, 13:2|
|6|45935348519|3297|1128|1|0:2, 1:4, 2:2, 3:6, 4:4, 5:2, 6:4, 7:2, 8:2, 10:2|
|7|35252171369|3357|936|9|5:9, 6:18, 13:3|
|8|1706575572|3303|1128|3|0:6, 2:6, 3:3, 5:6, 6:6, 8:1, 11:2|
|9|39065301460|3255|1128|3|1:6, 2:6, 3:12, 9:5, 14:1|
|10|47658455768|3279|1320|3|0:6, 4:6, 5:6, 6:6, 10:3, 12:1, 13:2|
|11|6619359637|3243|1320|3|0:6, 2:3, 4:6, 5:6, 8:2, 11:7|
|12|49214247769|3267|2088|9|0:18, 10:3, 12:9|
|13|57319043923|3333|936|3|1:3, 2:6, 3:12, 5:6, 7:1, 10:2|
|14|20636724387|3159|1512|81|9:27, 14:3|

In particular Euler's two 3255 boards have different fourth traces, and a third class of H=3255 has trace 1128. Spectral moments above fourth are redundant at this order.

**Local optimization.** Only classes 7 and 8 are local maxima for strictly improving directed-triangle reversals. The global H=3357 class 7 has 40,320 labels; the suboptimal class 8 at H=3303 has 120,960. Its best outgoing higher? none: the largest different label accessible is H=3299. Thus exiting its plateau incurs at least loss four, achieved by class path 8→3→13→7 (3303→3299→3333→3357). Every other class has a nondecreasing path to 7. This reproduces the barrier 4 of order seven in a richer fifteen-state clock. Uniform regular labelled start, choosing each strictly improving triangle reversal uniformly until stopping, succeeds with exact fraction 20286273481/30166549875≈0.6724757576. This is computed by the finite DAG recursion p_i=Σ_{H_j>H_i} c_ij p_j / Σ_{H_j>H_i} c_ij, p_7=1,p_8=0, weighting classes by orbit size.

## Exhaustion and replay (integer only)

Count labelled regular boards by the score recursion R(d_1,...,d_n). Choose the outgoing neighbors of the first vertex (exactly d_1 of n−1); subtract one from the remaining required outdegree of every vertex beating it, and recurse on the remaining graph. Invalid degrees outside 0,…,n−1 and degree sums different from n(n−1)/2 have count zero. Sorting the resulting required scores is allowed in memoization, since this count is permutation invariant. Enumerate subsets before sorting, retaining their multiplicities. Thus R(4,…,4)=3,230,080, no classification theorem assumed. For each mask count automorphisms by enumerating permutations backtracking on pairwise arc equality, then sum 9!/|Aut|. Distinct keys imply disjoint orbits, and equality of counts proves completeness. H is calculated by subset DP, and tr(S⁴)=Σ_{ij}(S²_ij)² exactly since S² is symmetric. A verifier follows:
```python
from itertools import combinations
from functools import lru_cache
from collections import Counter
from math import factorial
from fractions import Fraction
masks=[63300245263,64373856015,64373339663,64306231823,54114200230,62696262566,45935348519,35252171369,1706575572,39065301460,47658455768,6619359637,49214247769,57319043923,20636724387]
n=9
edges=list(combinations(range(n),2)); idx={e:i for i,e in enumerate(edges)}
def A(mask):
    a=[[0]*n for _ in range(n)]
    for b,(i,j) in enumerate(edges):a[i][j]=(mask>>b)&1;a[j][i]=1-a[i][j]
    return a
def aut(a):
    def go(p):
        i=len(p)
        if i==n:return 1
        return sum(go(p+[j]) for j in range(n) if j not in p and all(a[i][k]==a[j][v] for k,v in enumerate(p)))
    return go([])
def key(mask):
    a=A(mask);assert [sum(r) for r in a]==[4]*n
    dp=[[0]*n for _ in range(1<<n)]
    for i in range(n):dp[1<<i][i]=1
    for u in range(1,1<<n):
        for i in range(n):
            if dp[u][i]:
                for j in range(n):
                    if not (u>>j&1) and a[i][j]:dp[u|1<<j][j]+=dp[u][i]
    s=[[2*a[i][j]-1 if i!=j else 0 for j in range(n)] for i in range(n)]
    t4=sum(sum(s[i][k]*s[k][j] for k in range(n))**2 for i in range(n) for j in range(n))
    return sum(dp[-1]),t4
@lru_cache(None)
def R(d):
    m=len(d)
    if not m:return 1
    if min(d)<0 or max(d)>=m or sum(d)!=m*(m-1)//2:return 0
    return sum(R(tuple(sorted(v-(j not in S) for j,v in enumerate(d[1:])))) for S in combinations(range(m-1),d[0]))
keys=[key(M) for M in masks]
assert len(set(keys))==15
auts=[aut(A(M)) for M in masks]
orbits=[factorial(n)//a for a in auts]
assert R((4,)*9)==sum(orbits)==3230080
lookup={k:i for i,k in enumerate(keys)}
rows=[]
for M in masks:
    a=A(M); row=Counter()
    for i,j,k in combinations(range(n),3):
        if a[i][j]==a[j][k]==a[k][i]:
            M2=M^(1<<idx[i,j])^(1<<idx[j,k])^(1<<idx[i,k])
            row[lookup[key(M2)]]+=1
    assert sum(row.values())==30
    rows.append(row)
assert all(orbits[i]*rows[i][j]==orbits[j]*rows[j][i] for i in range(15) for j in range(15))
P={}
for i in sorted(range(15),key=lambda i:-keys[i][0]):
    higher=[(j,c) for j,c in rows[i].items() if keys[j][0]>keys[i][0]]
    P[i]=(sum(c*P[j] for j,c in higher)/sum(c for j,c in higher)) if higher else Fraction(keys[i][0]==3357)
assert sum(orbits[i]*P[i] for i in range(15))/sum(orbits)==Fraction(20286273481,30166549875)
```
The results were obtained by an exact JS implementation using degree recursion, partial-map automorphism enumeration, and subset DP. The initial triangle-walk search for masks is not used as an exhaustion argument; the independent orbit counts do all the exhaustive work.

No inference follows about the first order where (H,tr(S⁴)) fails, the full-spectrum+H key beyond nine, or the general Chan–Pak conjecture.
