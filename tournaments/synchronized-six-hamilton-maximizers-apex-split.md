# The synchronized six-site patterns are exactly the Hamilton maximizers

The [rare-symmetry calculation](https://github.com/eliottcassidy2000/each-problem/commit/3663279a4ae735e8224f1e553c54713cc32557a7) has 480 possible labeled internal boards. The [order-six census](https://github.com/eliottcassidy2000/math/blob/faf8aed29e8de51b354d1103d62f477d9edffea6/05-knowledge/results/pi_maxH_89c.out#L31-L41) has 480 maximizers of the number $H$ of directed Hamilton paths. They are the **same boards**. Only half of them remain maximizers on passing to the unique regular seven-site completion.

Precisely, the following conditions on six vertices are equivalent:

1. $H=45$, the maximum.
2. There is a simultaneous rotation of two triples, neither a module.
3. The low and high outdegree shores $L,R$ each have size three, outdegrees 2 and 3 respectively, and both induce directed triangles.

Indeed, a simultaneous three-cycle on each triple forces both internal triangles, and every row and column sum in the cross block is the same. The non-module condition excludes sums zero and three. Name the shore of cross sum one $L$. This proves (2) implies (3). Conversely in (3) the arcs from $L$ to $R$ form a perfect matching $f$. Rotate $L$ and conjugate the rotation by $f$ on $R$. This is a simultaneous automorphism, and neither shore is a module. There are $\binom63\cdot 2^2\cdot 3!=480$ labeled boards, with no duplication since the low shore and matching can be recovered.

After identifying by $f$ only two types remain: the cyclic orders agree or disagree. There are 240 of each. Let $S$ be the skew sign matrix. Add a vertex losing to all of $L$ and beating all of $R$; this is forced by regularity. The following exact finite proof verifies (1) iff (3) and computes the remaining statistics. The last column counts Hamilton paths after each possible single deletion from the seven-site board.

|Matching between cyclic orders|$H_6$|$\lvert\operatorname{Pf} S\rvert$|$H_7$|Sorted deletion counts|
|---|---:|---:|---:|---|
|preserves|45|1|171|43 six times, 45 once|
|reverses|45|7|189|45 seven times|

Thus on this class $H_7=168+3|\operatorname{Pf}S|$. Both have full skew rank, hence [the same exact three-pair measurement cost](https://github.com/eliottcassidy2000/each-problem/commit/cc2c225ddc870e91ebc1078db46758ed66699457); the Pfaffian magnitude, not rank, separates them. The order-seven maximum 189 is the separate archived census. There is no extrapolation of either identity to higher orders.

## Exhaustion certificate (Python 3)

Bits choose all 15 unordered pairs independently. The subset recursion extends a path by each unused outneighbor and counts each path once by its unique last extension. The Pfaffian recursion expands along the first remaining index. A bijection between directed triangles preserves every arc or reverses every arc, so one edge tests the matching orientation.

```python
from itertools import combinations
from collections import Counter
def H(A):
    n=len(A)
    D=[[0]*n for _ in range(1<<n)]
    for j in range(n): D[1<<j][j]=1
    for S in range(1,1<<n):
        for i in range(n):
            if S>>i&1:
                for j in range(n):
                    if A[i][j] and not S>>j&1:D[S|1<<j][j]+=D[S][i]
    return sum(D[-1])
def pf(A,U):
    if not U:return 1
    return sum((-1)**(k-1)*(2*A[U[0]][v]-1)*pf(A,U[1:k]+U[k+1:]) for k,v in enumerate(U) if k)
T=Counter()
for mask in range(1<<15):
    A=[[0]*6 for i in range(6)]
    for k,(i,j) in enumerate(combinations(range(6),2)):
        A[i][j]=mask>>k&1
        A[j][i]=1-A[i][j]
    h=H(A)
    L=[i for i in range(6) if sum(A[i])==2]
    R=[i for i in range(6) if sum(A[i])==3]
    good= len(L)==len(R)==3 and all(sum(A[i][j] for j in B)==1 for B in (L,R) for i in B)
    assert (h==45)==good and h<=45
    if good:
        f={i:next(v for v in R if A[i][v]) for i in L}
        preserve=A[L[0]][L[1]]==A[f[L[0]]][f[L[1]]]
        B=[row+[int(i in L)] for i,row in enumerate(A)]+[[int(i in R) for i in range(6)]+[0]]
        deck=tuple(sorted(H([row[:i]+row[i+1:] for j,row in enumerate(B) if j!=i]) for i in range(7)))
        T[preserve,abs(pf(A,list(range(6)))),H(B),deck]+=1
print(T)
```
