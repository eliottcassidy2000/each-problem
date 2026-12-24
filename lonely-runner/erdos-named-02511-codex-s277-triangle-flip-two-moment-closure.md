# Codex S277: all-order triangle flip moment closure, and exact third-moment failure

Source [S277](https://github.com/eliottcassidy2000/math/commit/470a20f3babf9a234192ca2a0c71a36f35b57f52) derives the K3 one-edge class quotient with eigenvalue -1/3 and minority gate. Extend the actual local flip to all tournament orders. The total triangle count is not generally a Markov quotient, but its first two conditional moments close *exactly* in that scalar. This is a precise replacement for the claimed orientation/Worpitzky transfer to unrelated sector moments.

## The signed gate read is score difference

Let T have n>=3 vertices, m=C(n,2), t=C(n,3), ordinary outdegrees d_i, C=#cyclic directed triples. Every transitive triple has unique source, so C=t-sum_i C(d_i,2). Reversing one arc i→j changes only d_i to d_i-1 and d_j to d_j+1; hence
 Delta=C(new)-C=d_i-d_j-1.
The individual gate is exactly a named endpoint score difference. Alternatively each cyclic triple has three killing flips; each transitive triple has precisely one closing flip. Uniform choice of an arc gives
 E[Delta|T]=(t-4C)/m.
This does not imply that the jump histogram depends only on C.

For the second moment put S2=sum_i d_i²=2(t-C)+m, since sum d_i=m. Then
```
sum_(i→j) (d_i-d_j)^2 = n*S2-m²,
sum_(i→j) (d_i-d_j) = 2*S2-(n-1)m,
sum_(i→j) (d_i-d_j-1)^2 = (n-4)*S2-m²+(2n-1)m.
```
The first is the complete pair difference identity; the second collects indegree and outdegree at each vertex. Substitution yields a closed two-moment dynamic.

## Exact two eigenobservables and finite-time recursion

Center Y=C-t/4. Under one edge flip chosen uniformly,
```
E[Y'|T]=(1-4/m)Y,
E[Delta²|T]=(n-2)/2 - 2(n-4)Y/m,
E[Y'²|T]=(1-8/m)Y² -2(n-4)Y/m + (n-2)/2.
```
Therefore the operator has genuine scalar eigenfunctions Y and
```
Z=Y²+(n-4)Y/2 - m(n-2)/16,
E[Z'|T]=(1-8/m)Z.
```
Z is identically zero at n=3 (only two values of Y), but nonzero at every n>=4 (at least three distinct cyclic counts). At n=3 the first eigenvalue is exactly the archived -1/3; at n=4 the second is -1/3. Define lambda1=1-4/m, lambda2=1-8/m. Starting from deterministic tournament T0,
 E[Y_k]=lambda1^k Y0,
 E[Y_k²]=lambda2^k Z0 -(n-4)lambda1^k Y0/2 + m(n-2)/16.
Subtract E[Y_k]^2 for exact conditional finite-time variance. These identities are all n and all integer k>=0. Even when the full labeled edge-flip chain is periodic, these scalar moments converge for n>=4. At n=3 Z=0, the formula still holds. The stationary variance equals 3t/16 (triangle indicators pairwise independent under a uniform labeled tournament, including when they share one edge). No assertion of convergence of the full chain to the uniform law from one initial state is needed.

This is the correct large-order extension of the local three-edge gate, with a degree-two separate eigenmode. In particular there is no uniform -1/3 oscillation for the global triangle count.

## Sharp failure of third-moment scalar and score closure

n=3 and n=4: all iso types with equal C have identical full jump histogram (n=4 only the converse pair at C=1). At n=5, mask 8 and mask 10 have identical score sequence (1,1,2,3,3) and C=3, but the jump histograms respectively are
```
8 : -3,-1,-1,0,0,0,0,1,1,1
10: -2,-2,-1,-1,0,0,1,1,1,1.
```
Mask convention: lexicographic pairs i<j, bit1 denotes i→j. Both have raw first and second jump sums -2,14; third sums -26,-14. Thus their transition laws differ despite equal score histogram, whereas first two conditional moments agree. Adding a transitive source chain to both tournaments preserves this example at every n>=5: old degrees unchanged, new degrees and their cross-edge jump multisets determined by equal old score sequences; new old-independent contributions cancel. This gives an all-order obstruction, no claim of a strong all-order family.

The named sidecar required at cubic order is sum over directed arcs of (d_i-d_j)^3, after subtracting lower terms. It retains association between endpoints; the unordered score histogram alone cannot recover it. More generally the full jump law is the histogram of signed score differences over actual oriented arcs.

## Exact finite replay

```python
from itertools import combinations,permutations
from collections import defaultdict
for n in range(3,7):
    E=list(combinations(range(n),2)); m=len(E); t=n*(n-1)*(n-2)//6
    P=list(permutations(range(n))); seen=set(); groups=defaultdict(list)
    for z in range(1<<m):
        if z in seen:continue
        A=[[0]*n for _ in range(n)]
        for k,(i,j) in enumerate(E):A[i][j]=(z>>k)&1;A[j][i]=1-A[i][j]
        seen.update(sum(A[p[i]][p[j]]<<k for k,(i,j) in enumerate(E)) for p in P)
        d=[sum(r) for r in A]; C=t-sum(x*(x-1)//2 for x in d)
        delta=[d[i]-d[j]-1 if A[i][j] else d[j]-d[i]-1 for i,j in E]
        assert sum(delta)==t-4*C
        assert sum(x*x for x in delta)==(n-4)*sum(v*v for v in d)-m*m+(2*n-1)*m
        groups[C].append((z,tuple(sorted(d)),sum(x**3 for x in delta),tuple(sorted(delta))))
    fails=[(a,b) for v in groups.values() for a,b in combinations(v,2) if a[2]!=b[2]]
    print(n,sum(map(len,groups.values())),len(fails),sum(a[1]==b[1] for a,b in fails))
```
Counts by n=3,4,5,6: iso types 2,4,12,56; equal-C pairs with differing third moment 0,0,5,127; of those equal scores too 0,0,3,66. All labeled cubes covered by exact relabel orbits (33,864 labeled boards total). The two-moment theorem is direct algebra, not dependent on enumeration. No LRC conclusion.
