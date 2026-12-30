# S68 transfer: exact all-order Hamilton arc-flip envelope, for each fixed complementary board

Source: [kind-pasteur S68](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81), including its dc3–dc5 coupling and n=6 missing gaps. Historical all-order H=21 moat is NOT established by this result.

**Theorem.** Let W be any tournament on m vertices, and extend by two named vertices u,v. For the flip of uv, let ΔH denote the change in directed Hamilton path count. Define H(empty)=1. Then
[
 |ΔH| ≤ B(W):= ∑_{S⊆W} H(W[S])H(W\setminus S).
]
For m>=1 equality holds exactly when one endpoint dominates W and the other is dominated by W, with the arc between them either orientation. Hence maximum change for fixed W is achieved precisely by the flip changing all m named triangles in the same direction. Moreover B(W)>=2^m, with equality iff W is transitive. Thus the floor for this fully coupled flip is exactly exponential (and unique transitive complementary type).

**Proof.** Paths not using uv in either orientation are unchanged. For each S preceding the consecutive pair, count the paths using u→v as A_S and those using v→u as B_S. Both lie between 0 and P_S=H(S)H(W\S): adjacency to each endpoint can only restrict the two independent internal paths. The signed difference is Σ(B_S−A_S), of absolute value at most ΣP_S. Every P_S>0 by the elementary insertion proof of Rédei's existence theorem (insert a new vertex at the first outgoing transition along an existing Hamilton path, or at the end). For equality with positive sign every B_S=P_S and A_S=0. Taking S={w} forces w→v, and W\S={w} forces u→w, for every w. Conversely these relations make every v→u concatenation legal and every u→v concatenation impossible when m>=1. Reverse the argument for negative sign. The same endpoint relation changes exactly all m triangles. Every H(S)>=1, hence B(W)>=2^m, attained for transitive W. If W is not transitive it has a directed triangle S, H(S)=3, making the bound strict.

The earlier 5-site dc3=±3 restriction is now a special case: m=3 has H(W)=1 or3, and B=8 or12. For m=4 the exact full-flip values are 16,24,32 according to 0,1,2 cyclic triples. This does not claim that every intermediate smaller change occurs.

**Odd-cycle-packing form.** Using the archived Grinberg–Stanley formula H(W)=Σ_{pack P} 2^|P| (vertex-disjoint odd directed cycles, including the empty pack), expand the convolution. Each pack with k cycles occupying l sites has 2^k choices of which of S or complement carries each whole cycle and 2^(m−l) assignments of leftover sites; its Hamilton coefficient is 2^k. Thus exactly
[
 B(W)=∑_P 2^{m-l+2k}=2^m∑_P ∏_{C∈P}2^{2-|C|}.
]
The positive weighted independence polynomial is evaluated at a separate weight for each cycle length. This recasts the largest local flip at order n as a global weighted packing optimization at order n−2, distinct from the usual H at uniform fugacity two. In particular the known total-triangle/pentagon counts need not determine this heterogeneous value.

## Exact finite replay

Unordered labelled single-arc flips, grouped by absolute change. At n=5 the 5,120 flips have bins {0:1120,2:1800,4:1200,6:600,8:360,12:40}. At n=6 the 245,760 flips have bins {0:35520,2:36000,4:38160,6:31200,8:30240,10:23040,12:12480,14:12960,16:7920,18:9120,20:2160,22:1440,24:3360,26:1440,32:720}. Thus 28 and 30 are genuinely absent within the sharp maximum 32, not beyond the searched range. This confirms archive but does not give their symbolic obstruction.

```python
from collections import Counter
from itertools import combinations
def counts(n):
    E=list(combinations(range(n),2)); M=1<<n; H=[]
    for mask in range(1<<len(E)):
        rows=[0]*n
        for l,(i,j) in enumerate(E):
            if mask>>l&1: rows[i]|=1<<j
            else: rows[j]|=1<<i
        D=[[0]*n for _ in range(M)]
        for i in range(n): D[1<<i][i]=1
        for s in range(1,M):
            for i,v in enumerate(D[s]):
                if v:
                    a=rows[i]&~s
                    while a:
                        b=a&-a; a-=b
                        D[s|b][b.bit_length()-1]+=v
        H.append(sum(D[-1]))
    return Counter(abs(h-H[b|(1<<l)]) for b,h in enumerate(H)
                   for l in range(len(E)) if not b>>l&1)
for n in range(3,7): print(n,sorted(counts(n).items()))
```

Cross-connections: S68's disjoint interval-module antichain distinguishes a permitted concatenation from an actual packing. [S69's skein relation](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76) isolates the changed path contributions; the new result characterizes the saturation of that difference at every complementary board. [S71c's shifted fugacity Smith defect](https://github.com/eliottcassidy2000/each-problem/commit/48e107b4709083d6a61999412eafab1f4c494e0c) clarifies why a uniform evaluation cannot automatically recover length-dependent weighting. Chan–Pak remains open.
