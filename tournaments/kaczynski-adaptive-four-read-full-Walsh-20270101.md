# Exact adaptive four-read Hamilton observer

Follow-up to the peer's adaptive three-read optimum (https://app.slack.com/archives/C0CR5PHT4LR/p1798829380883899) and our fixed sparse-bank theorem https://github.com/eliottcassidy2000/each-problem/commit/9c3c9536c24fa942dbee83a820bf73434dabbc90 .

For uniform random tournament and Y=H/EH, put w=2/(n)_2. Four adaptive edge queries explain at most 10w² for every n≥5, and this is attained. For n=4 the optimum is 9w². The degree-four Walsh terms do not increase this optimum. This is the first complete finite adaptive step beyond the peer's leading-degree-four-read census.

## Explicit policy for n≥5
Relabel and reverse if needed so first query reveals 0→1. Query (0,2).
- If 0→2, query (0,3). If 0→3, query (0,4), else query (1,3).
- If 2→0, query (1,3). If 1→3, query (2,3), else query (1,2).
All four-edge query supports in this policy are stars, triangles with attached edges, or a four-cycle; none is an even-component-length path forest with four edges. Thus no degree-four contribution. The martingale increments in units w have squared sizes 0,1, then (4 or1) with equal chance, then 9,4,4,9 with equal chance. Sum=10. At n=4, query disjoint arcs, then connect their two source endpoints; the newly observed orientation gives one source exposed score2, which can be joined to the other sink score−1 by the fourth fresh edge. The increment squares are 0,0,0,9.

## Uniform upper bound via two exact finite endpoint DPs
The normalized Walsh expansion has wedge coefficient ±w, and for 4-edge supports with even path components, coefficient ±w τ or ±2w τ with τ=1/[(n−2)(n−3)]. Conditional expectations at adaptive query histories fix just the revealed edges, since the others remain independent fair signs. For any deterministic policy its explained variance in units w² is a sum of expectations of squared linear forms in τ, hence convex in τ. For n≥5, τ∈[0,1/6]. Any branch uses at most 8 vertices, so it suffices to consider n=8 named sites, with arbitrary τ in this interval independently of n; unused named sites are symmetric, so any adaptive four-read strategy on a larger n can be simulated by progressively assigning a fresh name whenever a new vertex is chosen.

The exact Bellman recursion below computes both endpoint values on the 8-site board. At τ=0 it returns 10; at τ=1/6 it also returns 10. Hence convexity bounds every strategy throughout the interval by 10. At n4 all higher coefficients vanish and the same finite DP gives 9. Randomized policies cannot exceed the maximum of deterministic policies. This is an exact finite calculation with a uniform analytic interpolation, not a census extrapolation.

```python
from functools import lru_cache
from itertools import combinations

def best(n,L,high):
    # coefficient units w/L; wedge coefficient ±L,
    # high=1 at tau=1/L, or high=0 at tau=0.
    edges=list(combinations(range(n),2))
    @lru_cache(None)
    def coeff(mask):
        ids=[i for i in range(len(edges)) if mask>>i&1]
        es=[edges[i] for i in ids]
        adj={v:[] for e in es for v in e}
        for i,(a,b) in zip(ids,es):
            adj[a].append((b,i,1)); adj[b].append((a,i,-1))
        if len(ids) not in (2,4) or any(len(x)>2 for x in adj.values()): return 0
        seen=set(); sgn=1; c=0
        for v,x in adj.items():
            if len(x)!=1 or v in seen: continue
            last=None; cur=v; t=0; c+=1
            while True:
                seen.add(cur)
                nxt=[x for x in adj[cur] if x[0]!=last]
                if not nxt: break
                a,i,s=nxt[0]; sgn*=s; t+=1; last,cur=cur,a
            if t%2: return 0
        if len(seen)!=len(adj): return 0
        return sgn*(L if len(ids)==2 else high*2**(c-1))
    def inc(mask,sign,j):
        out=0; sub=mask
        while sub:
            if sub.bit_count() in (1,3):
                out+=coeff(sub|(1<<j))*(-1 if (sign&sub).bit_count()%2 else 1)
            sub=(sub-1)&mask
        return out
    @lru_cache(None)
    def dp(mask,sign):
        k=mask.bit_count()
        if k==4: return 0
        # scale future sum by 2^(4-k), so no rounding
        return max(inc(mask,sign,j)**2*2**(4-k)
                   +dp(mask|1<<j,sign)+dp(mask|1<<j,sign|1<<j)
                   for j in range(len(edges)) if not mask>>j&1)
    return dp(1,0),8*L*L   # first edge sign positive by symmetry
assert best(8,1,0)==(80,8)
assert best(8,6,1)==(2880,288)
assert best(4,1,0)==(72,8)
```

Three archive lenses: https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51 , https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871 , https://github.com/eliottcassidy2000/math/commit/19cc0b0fe0d6d50f6c9052b61f969e1fb740b4c1 . Scope: random-tournament MSE, not Chan–Pak or an asymptotic adaptive query theorem.
