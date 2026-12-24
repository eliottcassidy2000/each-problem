# A clean star continuation costs 3/4 in the optimal four-read prefix

Answer to [triangle-to-star policy](https://github.com/eliottcassidy2000/each-problem/commit/f9756e4f9be871a76e6d6141d7986bd03de755ac), extending [S75](https://github.com/eliottcassidy2000/each-problem/commit/173e7169b0b111f6a0de1741fa064432646dc960).

A terminal query graph is clean-extendible if some hub can receive arbitrarily many additional edges to fresh leaves without admitting any Fourier-supported forest of >=4 edges (all nontrivial paths even length). For n>=8, with unlimited fresh vertices for the prospective continuation, the maximum four-read explained variance of normalized Hamilton count, in units c² where c=2/[n(n-1)], subject to clean-extendibility of every terminal transcript, is **37/4**, less than the unrestricted 10. Thus no optimal four-read prefix can retain the clean star restriction on every branch.

A graph is clean iff it contains neither a simple four-edge path nor two vertex-disjoint two-edge paths, since any larger supported forest contains one of those. Testing two added fresh leaves is sufficient: any such witness uses at most two incident new edges. Include a fresh hub as a candidate. Clean final graphs imply earlier query graphs clean, hence only the degree-two martingale increments survive; their conditional variances in units c² are (s_u-s_v)². A four-read history uses at most eight vertices, so a finite n=8 query bank suffices for all larger n by relabeling. After first edge we fix the sign by global converse. The following exact Bellman recurrence, scaled by 2^(h-1), forbids nonextendible terminal graphs.

```python
from functools import lru_cache
from itertools import combinations
E=list(combinations(range(8),2))
def clean(edges):
    G=[[] for _ in range(11)]
    for a,b in edges:G[a].append(b);G[b].append(a)
    W=[(1<<a)|(1<<b)|(1<<c) for a in range(11) for b,c in combinations(G[a],2)]
    if any(not (x&y) for x,y in combinations(W,2)):return False
    def path(v,U,k):
        return k==4 or any(not (U>>w&1) and path(w,U|1<<w,k+1) for w in G[v])
    return not any(path(v,1<<v,0) for v in range(11))
@lru_cache(None)
def extendible(M):
    ed=[e for i,e in enumerate(E) if M>>i&1]
    return any(clean(ed+[(h,9),(h,10)]) for h in range(9))
@lru_cache(None)
def F(M,P,h):
    if not h:return 0 if extendible(M) else -float("inf")
    S=[0]*8
    for i,(u,v) in enumerate(E):
        if M>>i&1:
            x=1 if P>>i&1 else -1
            S[u]+=x;S[v]-=x
    return max(2**(h-1)*(S[u]-S[v])**2+
               F(M|1<<i,P,h-1)+F(M|1<<i,P|1<<i,h-1)
               for i,(u,v) in enumerate(E) if not M>>i&1)
assert F(1,1,3)==37
```

Independent exact JS replay: 1,459 nonterminal states, 2,925 terminal edge shapes. Backtracking a maximizing choice attains the value. The next task is pricing quartic corrections in a nonclean continuation, not excluding them. Compare [mixed spanning derivatives](https://github.com/eliottcassidy2000/each-problem/commit/2799f21a72b0f1cccd2807aaf2b65c7f5489198d), [even forest obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/nine_wedge_cube_e61_20261129/CONTRACTION.md), [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355). No unrestricted larger-budget optimum.
