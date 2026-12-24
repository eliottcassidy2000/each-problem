# Rotation 480 — S76: exact score-screen for complements of GS tilings

[Historical source S76](https://github.com/eliottcassidy2000/math/commit/5268de1cd863b2bbbe74994a8dda2fb834b13db3) fixes a directed Hamilton backbone, reflects the free triangular pin chart, and computes weight and Hamilton distributions. It calls equal Hamilton count plus sorted scores "blueself" while explicitly marking this only a necessary isomorphism test. We separate the two.

Use vertices 0,...,n-1, backbone i+1→i. Every other pair (a,b), a<b, has bit 1 iff a→b. GS identifies the bit at (a,b) with that at (n-1-b,n-1-a). The full complement F changes only free bits. The map R:i→n-1-i is an anti-automorphism of every GS tournament, and of F(T). The pin count M=(n-1)(n-2)/2, fixed reflection positions f=floor((n-1)/2), orbit dimension D=(M+f)/2=floor((n-1)^2/4). The source's generating polynomial (1+z)^f(1+z²)^((M-f)/2) therefore follows exactly.

## The score threshold

For n>=3, sorted score multisets of T and F(T) agree **iff n is even and the first backbone endpoint has score (n-2)/2**. Thus for even n=2m the number of score-screen passes is exactly

    binom(2m-2,m-1) 2^(D-(2m-2)),

and for odd n it is zero. As a fraction of the GS code, this equals binom(n-2,(n-2)/2)/2^(n-2) ~ sqrt(2/(pi(n-2))). At n=4,6,8 the counts are 2,24,1280.

Proof: interior vertices have one fixed win and one fixed loss. Their new score is n-1-d_i=d_{R(i)}, so their multisets agree already. If d_0=d, the original endpoint pair has scores {d,n-1-d}, the complemented pair {n-2-d,d+1}. Equality is possible exactly when d=n-2-d. The n-2 free arcs incident to vertex 0 lie in different reflection orbits (the only reflected arc again incident to 0 is the fixed pair 0,n-1). Their bits are independently uniform. Hence the coefficient count. The case n=2 is exceptional because no free arcs exist; the complement is identical.

This is a signed mark rule, not just a weight balance. Indeed, after fixing the score screen, the remaining free orbit bits are entirely unconstrained. The conditional weight polynomial is also exact: among the n-2 endpoint orbit variables, one has size 1 and n-3 have size 2. For n=2m, selecting m-1 of them contributes
```
binom(n-3,m-1) z^(2m-2) + binom(n-3,m-2) z^(2m-3).
```
Multiply by (1+z)^(f-1)(1+z²)^((M-f)/2-(n-3)). Thus equal scores does not require half weight.

## True isomorphism vs. the proxy

Enumerating all GS words and testing isomorphism by score-compatible backtracking gives:

| n | total | score passes | score+H passes | actual isomorphic to free complement |
|---:|---:|---:|---:|---:|
|3|2|0|0|0|
|4|4|2|2|2|
|5|16|0|0|0|
|6|64|24|10|4|
|7|512|0|0|0|
|8|4096|1280|76|8|

At n=6, the bit word k=3 in lexicographically first orbit ordering (low-order bit first) has both H=29, and same score multiset, but is not isomorphic to its free complement. Its orbit list is
```
[(02,35),(03,25),(04,15),(05),(13,24),(14)]
```
with first two orbits 1, last four 0. Scores respectively (2,1,2,3,4,3) and (2,4,3,2,1,3). There are only 2!·2!=4 possible bijections by score, and none respects all arcs, so this is an exact small counterexample. At n=8, word 89 has H=393 and also fails.

Executable replay (Python; complement index N-1-k; test only half words and double):
```python
from itertools import combinations
from math import comb
def census(n):
    orb=[];seen=set()
    for a,b in combinations(range(n),2):
        if b-a==1 or (a,b) in seen:continue
        O=sorted({(a,b),(n-1-b,n-1-a)})
        seen.update(O);orb.append(O)
    N=1<<len(orb)
    def board(k):
        A=[[0]*n for _ in range(n)]
        for i in range(n-1):A[i+1][i]=1
        for j,O in enumerate(orb):
            for a,b in O:
                if k>>j&1:A[a][b]=1
                else:A[b][a]=1
        return A
    def H(A):
        dp=[[0]*n for _ in range(1<<n)]
        for i in range(n):dp[1<<i][i]=1
        for S in range(1,1<<n):
            for v in range(n):
                if S>>v&1:
                    R=S^(1<<v)
                    if R:dp[S][v]=sum(dp[R][u]*A[u][v] for u in range(n) if R>>u&1)
        return sum(dp[-1])
    def iso(A,B,a,b):
        cand=[[j for j in range(n) if b[j]==a[i]] for i in range(n)]
        order=sorted(range(n),key=lambda i:len(cand[i]));p={}
        def rec(k):
            if k==n:return True
            x=order[k]
            for y in cand[x]:
                if y not in p.values() and all(A[x][z]==B[y][w] for z,w in p.items()):
                    p[x]=y
                    if rec(k+1):return True
                    del p[x]
            return False
        return rec(0)
    sc=pr=ex=0
    for k in range(N//2):
        A=board(k);B=board(N-1-k);a=list(map(sum,A));b=list(map(sum,B))
        if sorted(a)!=sorted(b):continue
        sc+=2
        if H(A)!=H(B):continue
        pr+=2
        if iso(A,B,a,b):ex+=2
    if n%2==0:assert sc==comb(n-2,(n-2)//2)*(1<<(len(orb)-(n-2)))
    else:assert sc==0
    return N,sc,pr,ex
assert [census(n) for n in range(3,9)]==[(2,0,0,0),(4,2,2,2),(16,0,0,0),(64,24,10,4),(512,0,0,0),(4096,1280,76,8)]
```

The 2,4,8 true counts suggest an exponential law, but three rungs are not proof. Any isomorphism of T with F(T) must transport the marked backbone to a different directed path (only identity or reversal preserve its undirected edge set; identity cannot complement a nonempty pin bank, reversal is an anti-automorphism). This is consistent with the [local-update/global-read distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md).

Connections: [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md), [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [marked pair-walk structure](https://github.com/eliottcassidy2000/math/blob/e19c12415f1d902392224c9125b2396f275cf5f5/04-computation/lean/TournamentH7/TournamentH7/LRCPairWalk.lean). Compare [peer's Hamilton-neutral reversal](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626), which preserves named scores and H yet changes triangle disjointness; here even sorted scores plus H do not determine free-complement isomorphism. No general count of true blueself classes or Chan–Pak theorem claimed.
