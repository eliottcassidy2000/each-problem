# Transfer 919: integer hull and affine lattice still miss an infinite family of score-fiber gaps

Source: [kind-pasteur S17b](https://github.com/eliottcassidy2000/math/commit/223a79e08677127a0e9d774a9fa4b520699a5a88). The archive calls the set of achievable odd-cycle packing vectors a polytope. Distinguish the finite set S, its convex hull, and its affine integer lattice. Width is not variance; retain the physical multiplicities.

## Six-site starting fiber
Fix sorted scores (1,2,2,3,3,4). On 6 vertices let (a,b) count single directed odd cycles and disjoint pairs of directed triangles. With the odd-cycle packing polynomial 1+at+bt², its evaluation at t=2 is H by the standard odd-cycle packing identity. Complete enumeration gives:

| a | b | labeled multiplicity | H |
|---:|---:|---:|---:|
| 10 |2|720|29|
|11|0|1440|23|
|12|0|1440|25|
|12|1|2160|29|
|12|2|720|33|
|13|1|1440|31|
|14|2|720|37|

Here (11,1) and (13,2) belong to both the convex hull and affine lattice of S, but their H-values 27 and 35 are both absent from the score fiber. Indeed
```
(11,1) = [(10,2)+(12,0)]/2 = (12,1)−(12,0)+(11,0)
(13,2) = [(12,2)+(14,2)]/2 = (12,2)+(12,0)−(11,0).
```
Their coefficients are nonnegative integers. Thus even integer-hull-plus-lattice relaxation does not detect all gaps. This is stronger than the archived observation that H=21 lies inside a continuous score-fiber range: there the missing value can already be explained by a parity/lattice obstruction.

## Arbitrarily many exact holes at growing order
For k>=1 take the ordinal sum of k such six-site score blocks, pointing all cross arcs from later to earlier blocks. The sorted score list is the concatenation of the base six scores shifted by 0,6,...,6(k−1). Conversely this score list forces that block structure: at each cut 6j the sum of the lowest scores is binom(6j,2), exactly the internal edge count; hence no out-arc leaves that prefix. All blocks have exactly the starting score multiset. Any tail of additional singleton score blocks can be added without changing the cycle polynomial or H.

Let P=1+11t, U=1+11t+t², V=1+13t+2t². P is realized; U,V are the two missing convex-hull lattice points. On this fiber the complete set of polynomials is all k-fold products of actual base polynomials. For every i,j>=0 with i+j<=k and i+j>0, the candidate
```
U^i V^j P^(k−i−j)
```
has integral nonnegative coefficients and lies in the convex hull AND affine integer lattice of those products. Expand each U or V by its displayed convex combination to prove the first membership. Expand instead by its integral affine combination (coefficients sum to one) to prove the second. These arguments use the literal coefficient vectors, not just the scalar image.

But its value 27^i 35^j 23^(k−i−j) cannot occur in the fiber. Any actual product has factors from {23,25,29,31,33,37}. If j>0 the target has factor 7 and none of the allowable factors does. If j=0,i>0 the target has factor 3 without a factor 11, whereas only 33 supplies 3. Distinct pairs (i,j) give distinct outputs by unique factorization, using the 3- and 7-valuations. This yields at least binom(k+2,2)−1 distinct scalar holes for every order n>=6k, in a specific sorted-score fiber. It does not imply these values are globally absent from other scores.

## Weighted width is not OCR
The above labeled counts give E[H]=86/3 and E[H²]=2513/3, hence relative variance 143/7396. In the uniform labeled enlarged score fiber, the ordered blocks are independently uniform once their label sets are fixed; their H-values multiply. The exact squared coefficient of variation is (1+143/7396)^k−1, while the support extremes are 23^k and 37^k. This is one precise link between the gap and observer questions without treating the hull's width as a quantitative variance.

## Independent replay
```python
from itertools import combinations, permutations
from collections import Counter
n=6; E=list(combinations(range(n),2)); counted=Counter(); hc=Counter()
for m in range(1<<len(E)):
    A=[[0]*n for _ in range(n)]
    for q,(u,v) in enumerate(E):
        if not m>>q&1: u,v=v,u
        A[u][v]=1
    if sorted(map(sum,A))!=[1,2,2,3,3,4]: continue
    tris=[sum(1<<v for v in t) for t in combinations(range(n),3)
          if A[t[0]][t[1]]*A[t[1]][t[2]]*A[t[2]][t[0]] or
             A[t[0]][t[2]]*A[t[2]][t[1]]*A[t[1]][t[0]]]
    c5=sum(all(A[p[q]][p[(q+1)%5]] for q in range(5))
           for S in combinations(range(n),5)
           for tail in permutations(S[1:]) for p in [(S[0],)+tail])
    a=len(tris)+c5
    b=sum(not x&y for x,y in combinations(tris,2))
    dp=[[0]*n for _ in range(1<<n)]
    for v in range(n): dp[1<<v][v]=1
    for s in range(1,1<<n):
        for v in range(n):
            if dp[s][v]:
                for u in range(n):
                    if not s>>u&1 and A[v][u]:
                        dp[s|1<<u][u]+=dp[s][v]
    H=sum(dp[-1]); assert H==1+2*a+4*b
    counted[a,b]+=1; hc[H]+=1
assert counted==Counter({(10,2):720,(11,0):1440,(12,0):1440,
    (12,1):2160,(12,2):720,(13,1):1440,(14,2):720})
assert hc==Counter({23:1440,25:1440,29:2880,31:1440,33:720,37:720})
```
32,768 labeled masks checked for the score filter; 8,640 exact Hamilton DP comparisons in the target fiber. The next substantive question is how to exclude these holes under arbitrary score changes or construct a controlled universal extension; the result is not an unrestricted Chan–Pak theorem.
