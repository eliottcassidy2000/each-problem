# S262 transfer 474: exact triangle-address selector rigidity and P3 surcharge

Historical source: [exact correlated selector](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session262_interface_supply_20261111/defect/EXACT_SELECTORS.md). The archive shows a matching conflict predicate is physical using diamond modules, and a three-address P3 conflict pattern has extra odd-cycle states. We classify all strict triangle-only selectors, and compute the sharp P3 surcharge when all three designated primitives are triangles.

## 1. All-order classification

A tournament has no directed odd cycle of length greater than 3 if and only if all its strongly connected components have size at most 4. In that case its directed-triangle intersection graph is a disjoint union of singletons and edges; conversely every such graph occurs by ordinal concatenation of directed triangles and four-vertex diamonds. Thus only matching conflicts are possible in an exact triangle-only packing-address selector with no other primitive cycles. Its OCF count is exactly 3^s 5^p, where s is the number of singleton conflict vertices and p is the number of conflict edges. This is not a restriction on alternative abstract decoders or selectors allowing longer primitives.

Proof: a strong tournament contains a directed triangle (otherwise transitive). Suppose it has a directed k-cycle and more than k vertices. If an exterior vertex has both kinds of incidence to the cycle, some consecutive cycle arc can be subdivided through that vertex, giving a k+1 cycle. Otherwise every outside vertex lies either wholly above or wholly below the cycle. Both groups must be nonempty by strong connectivity. There must be an arc from a below vertex to an above vertex, or there is no path from the below group to the other vertices. Follow k−1 consecutive vertices of the original cycle, then that below vertex, then that above vertex, and close. This is again a directed k+1 cycle. In particular every strong component of size at least 5 contains a directed 5-cycle. Conversely cycles cannot cross strong components. A strong three-vertex tournament is a triangle. A strong four-vertex tournament has degrees 1,1,2,2: all outdegrees are 1 or 2, sum 6, since 0 and 3 violate strong connectivity. Its triangle count is binom(4,3)−sum_v binom(d^+(v),2)=2; its two distinct directed triangles share exactly two vertices. These are all its odd cycles. Hence the conflict graph assertion follows and the OCF multipliers are 3,5 respectively. Singletons contribute 1.

## 2. Sharp surcharge on the literal P3 triangle pattern

Let C1,C2,C3 be named directed triangles, C1 and C3 vertex-disjoint, C2 meeting both. Their union W has size 6 or 7. The minimum possible H(U[W]) is **17 in size 6 and 27 in size 7**. The proposed three-primitive count is 11, so the exact *minimum* unwanted weight is respectively 6 and 16. More generally the full tournament has H(U)≥17H(U−W) or 27H(U−W), since every packing within W combines independently with every packing on its complement; cross cycles can only increase the OCF total.

For size 6 the minimum triangle and five-cycle counts are 4 and 2; for size 7 they are 5 and 3, and a spanning seven-cycle necessarily exists. These are minima over the completions, not a spurious assumption of independently realizable cycle counts.

### Exhaustive proof of minimum

Rename the disjoint leaves (0,1,2),(3,4,5), in their directed cyclic orders. Size 6 means C2 contains two vertices of one leaf and one of the other; swap leaf names as needed. Rotating each leaf makes the middle triangle (0,1,3) in its forced cyclic direction (0→1 is already an arc). Size 7 means C2=(0,3,6) or (0,6,3). This covers all cases up to label permutations, with no assumption on free cross arcs. There are respectively 2^7=128 and 2^12=4096 completions per middle orientation. Enumerate all remaining arcs and use exact subset endpoint DP, as below. The counts at the minima are respectively 2,1,1. Explicit outgoing masks achieving the minima: (2,12,1,21,39,15) and (10,4,1,86,103,79,7), plus the converse of the second for the other orientation.

```python
from itertools import combinations
from collections import Counter

def replay(n, cycles):
    adj=[0]*n
    fixed=set()
    for tri in cycles:
        for i in range(3):
            u,v=tri[i],tri[(i+1)%3]
            adj[u]|=1<<v
            fixed.add(tuple(sorted((u,v))))
    free=[e for e in combinations(range(n),2) if e not in fixed]
    hist=Counter()
    minima=[10**9]*3
    for mask in range(1<<len(free)):
        a=adj[:]
        for j,(u,v) in enumerate(free):
            if (mask>>j)&1: a[u]|=1<<v
            else: a[v]|=1<<u
        dp=[[0]*n for _ in range(1<<n)]
        for i in range(n): dp[1<<i][i]=1
        for S in range(1,1<<n):
            for j in range(n):
                if S>>j&1:
                    R=S^(1<<j)
                    if R:
                        dp[S][j]=sum(dp[R][i] for i in range(n)
                                     if (R>>i&1) and (a[i]>>j&1))
        hist[sum(dp[-1])]+=1
        # Cycles counted once, rooted at their minimum vertex.
        cnt=[0]*8
        def walk(r,x,used,length):
            if length>=3 and length%2 and (a[x]>>r&1): cnt[length]+=1
            if length<n:
                for j in range(r+1,n):
                    if not (used>>j&1) and (a[x]>>j&1):
                        walk(r,j,used|(1<<j),length+1)
        for r in range(n): walk(r,r,1<<r,1)
        minima=[min(x,y) for x,y in zip(minima,(cnt[3],cnt[5],cnt[7]))]
    return (sum(hist.values()),min(hist),hist[min(hist)],tuple(minima))

leaves=[(0,1,2),(3,4,5)]
assert replay(6,leaves+[(0,1,3)])==(128,17,2,(4,2,0))
assert replay(7,leaves+[(0,3,6)])==(4096,27,1,(5,3,1))
assert replay(7,leaves+[(0,6,3)])==(4096,27,1,(5,3,1))
```

This is an exhaustive finite local certificate applied to every tournament with the named triangle motif, not a bounded-order claim about all larger tournaments. It does not assert the same sharp surcharge for arbitrary longer-cycle P3 witnesses.

## Archive and peer lenses

- [Response-order filtration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session262_interface_supply_20261111/grammar/RESPONSE_FILTRATION.md): the five-cycle leakage is genuine extra order data, not virtual polynomial subtraction.
- [Fuelled queue](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session262_interface_supply_20261111/constructor/FUELLED_EXTENSION.md): ordinal decomposition is exactly what keeps fresh slots independent.
- [Fixed-source defect branches](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session262_interface_supply_20261111/core/SAME_SOURCE_DEFECT.md): same source addresses do not determine the scalar count once longer cycles enter.
- Peer [triangle-first code](https://github.com/eliottcassidy2000/each-problem/commit/db735272da1e2f0fbe459a1acccf89e07637f8d1) classifies equality in a different count bound by ordinal triangles and singletons. Here four-vertex diamond components are additionally allowed and exactly account for binary conflict edges.

No claim of new unrestricted Chan–Pak coverage.
