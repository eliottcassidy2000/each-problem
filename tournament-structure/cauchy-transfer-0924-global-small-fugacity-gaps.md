# Transfer 924: complete global low-fugacity gap bank for every integer alphabet q>=2

Source [S18d, tournament alphabet](https://github.com/eliottcassidy2000/math/commit/445ed1ecc26be02acd64a7c3e5e53a1d009704e7). Its old code records each cycle support once even if multiple distinct cycles occur on that support. Use the literal directed odd-cycle packing polynomial P_T(z) instead, with distinct named directed cycles as conflict-graph vertices. Then H(T)=P_T(2) by the odd-cycle packing identity. Since P_T(0)=1, every P_T(q) is 1 modulo q; all are odd exactly when q is even (the triangle refutes universal oddness for odd q).

## Complete theorem
For any integer q>=2, call m attainable if P_T(q)=1+qm for some tournament of arbitrary order. Among 0<=m<=20 the only gaps are in the following table:
| q | forbidden m |
|---:|---|
|2,3|3,10|
|4|3,14|
|5|3,10|
|6,7|3,10,14|
|8|3|
|9|3,10,14,17|
|10|3,10,14,17,20|
|11|3,10,14|
|12|3,10,17,20|
|13|3,10,14,17,20|
|14|3,10,14,17|
|15|3,10,14,20|
|16,17|3,10,14,17,20|
|18|3,10,14,17|
|>=19|3,10,14,17,20|

In particular the first global gap is 1+3q for every q>=2; at q=4 the first two are 13,57, while 41 is attained. The 21-type normalized index m=10 is attainable exactly at q=4 or 8. The q=1 small-order gap 4 is not global: two disjoint triangle SCCs give (1+1)^2=4.

## Why a finite bank decides all n and q
For P=1+sum_{j>=1} a_j z^j with a_j>=0 and q>=2,
```
(P(2)−1)/2 = sum a_j 2^(j−1) <= sum a_j q^(j−1) = m.
```
Any potential witness in this window must therefore have P(2)<=41. By [Busch's strong-tournament theorem](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3), a strong component with at least eight sites has H>=45. Singleton SCCs do not affect P; all cycles are inside SCCs, so P multiplies across them. Thus it suffices to enumerate strong cores of orders 3–7 and form products with H<=41; any nontrivial factors are >=3, so only finitely many.

For each strong core, there is a labeled representative with canonical path 0,...,n−1. Pin those arcs; enumerate the remaining binom(n−1,2) free arcs. Strong connectivity iff the final vertex reaches the initial one. Compute exact H by subset DP. Through seven vertices there can be at most two disjoint odd cycles; the two-cycle coefficient is exactly the number b of unordered disjoint directed triangle pairs. The first coefficient is then a=(H−1−4b)/2, no missing five- or seven-cycle multiplicities. The normalized path search takes 2+8+64+1024+32768=33,866 masks. Products generate exactly these 37 distinct polynomials in the H<=41 bank (coefficient lists):
```
[[1],[1,1],[1,2],[1,2,1],[1,4],[1,5],[1,6],[1,3,2],[1,7],[1,6,1],[1,8],[1,9],[1,9,1],[1,11],[1,4,4],[1,12],[1,3,3,1],[1,5,4],[1,11,1],[1,13],[1,10,2],[1,12,1],[1,9,3],[1,13,1],[1,15],[1,6,5],[1,12,2],[1,14,1],[1,16],[1,13,2],[1,14,2],[1,16,1],[1,18],[1,7,6],[1,19],[1,14,3],[1,16,2]]
```
Evaluate m=sum a_j q^(j−1). For q>=19 every nonlinear polynomial has m>=2+q>20, since a_2>0 implies at least two named odd cycles. Higher degree likewise entails a_2>0. Therefore all q>=19 share the linear bank. This proves the table for unbounded tournament size and all indicated q, without mistaking a sampled or fixed-order gap for a global one.

## Exact replay
```python
from itertools import combinations
def cores(n):
    E=[(i,j) for i,j in combinations(range(n),2) if j>i+1]
    P=set()
    for mask in range(1<<len(E)):
        A=[0]*n
        for i in range(n-1): A[i]|=1<<(i+1)
        for q,(i,j) in enumerate(E):
            if not mask>>q&1: i,j=j,i
            A[i]|=1<<j
        R=1<<(n-1)
        for _ in range(n):
            for i in range(n):
                if R>>i&1: R|=A[i]
        if not R&1: continue
        D=[[0]*n for _ in range(1<<n)]
        for i in range(n): D[1<<i][i]=1
        for M in range(1,1<<n):
            for i in range(n):
                if D[M][i]:
                    for j in range(n):
                        if A[i]>>j&1 and not M>>j&1:
                            D[M|1<<j][j]+=D[M][i]
        H=sum(D[-1])
        if H>41: continue
        ts=[(1<<i)|(1<<j)|(1<<k) for i,j,k in combinations(range(n),3)
            if A[i]>>j&1 and A[j]>>k&1 and A[k]>>i&1
            or A[i]>>k&1 and A[k]>>j&1 and A[j]>>i&1]
        b=sum(not x&y for x,y in combinations(ts,2))
        a=(H-1-4*b)//2
        P.add((1,a,b) if b else (1,a))
    return P
def mult(A,B):
    C=[0]*(len(A)+len(B)-1)
    for i,a in enumerate(A):
        for j,b in enumerate(B): C[i+j]+=a*b
    return tuple(C)
def H(A): return sum(a*2**j for j,a in enumerate(A))
C=set.union(*(cores(n) for n in range(3,8))); P={(1,)}; todo=[(1,)]
while todo:
    p=todo.pop()
    for c in C:
        u=mult(p,c)
        if H(u)<=41 and u not in P: P.add(u); todo.append(u)
assert len(P)==37
for q in range(2,21):
    vals={sum(a*q**j for j,a in enumerate(p[1:])) for p in P}
    print(q,sorted(set(range(21))-vals))
```
This is an all-order finite-window theorem for every integer q>=2. Neither its q=2 row nor its even-alphabet parity proves the unrestricted Chan-Pak spectrum.
