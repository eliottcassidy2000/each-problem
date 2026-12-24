# Rotation 481 — S77: blue-line jump law and first extremal blueself failure

[Historical S77](https://github.com/eliottcassidy2000/math/commit/976e9b49bccb65c3df91a34bcf78d134fe1c5266) verifies even blue-line weights at n=3..6 and conjectures an H-maximizer is always blueself at even order. The first statement holds by a simple involution, and the second is false already at n=8. This extends [S76 score screen](https://github.com/eliottcassidy2000/each-problem/commit/9c90ef08debe72a0bc7aaf5fbbd5316f812cf1f8) and uses the [peer's true order-10 census](https://github.com/eliottcassidy2000/each-problem/commit/3cebb6f38863396fd952633d2bd0c5414cc507de), which independently rejects the proposed 2,4,8 extrapolation.

## All-order blue-line law

As in S76, fix spine i+1→i, identify reflected nonadjacent bit pairs, and let F complement every free bit. For n>=3 the involution F has no fixed words. When counting the *unordered* edge between isomorphism classes A,B using all GS source words (as S77's code does), F pairs every contributor with a distinct contributor to that same unordered edge, including loops. Every such weight is even. However the one-way count A→B need not be even: for n=3 the two words represent the transitive and cyclic classes, and each direction has count one. Thus the archived verbal directed claim and its undirected computation differ.

Let d=d_0 be the outgoing score at the first endpoint and c3 the number of cyclic triples. All interior scores merely reflect under F, and the endpoint pair changes from {d,n-1-d} to {d+1,n-2-d}. Since c3=binom(n,3)-sum_i binom(d_i,2),

    c3(F(T))-c3(T) = n-2-2d.

This is the entire signed triangle jump law, not just parity: for a uniform GS word d~Bin(n-2,1/2), so the directed jump has the centered binomial law, variance n-2, and unique allowed values n-2,n-4,...,2-n including zero exactly at even order. Across all unoriented blue edges with absolute jump j, the aggregate word count is 2^(D-(n-2)+1) binom(n-2,(n-2-j)/2) for j>0 of admissible parity; divide by two to count complement pairs. For j=0 the factor 2 is absent. Here D=floor((n-1)^2/4) and the endpoints' free arcs occupy distinct reflected orbits. In particular odd-order bipartiteness follows immediately from triangle parity, while at even order the zero-jump bank equals the score-screen bank proved at S76.

## Exact first extremal failure

At order n=8, exhaustive GS word evaluation gives maximum H=661. The only true blueself words are the four complementary pairs indexed by 489, 938, 1241, 1690 (low-bit-first ordering of distinct reflected orbits by lexicographically earliest pair). Their H values are respectively 621,637,653,657. Consequently **no H-maximizer among GS words is blueself**, even in the weak existence reading of the conjecture. Moreover no maximizer among *all tournaments* can be blueself, since a GS board attains 661 and every blueself board has H<=657. The gap is exactly four within the GS code. The pair 1586 and 2509 has H=661 on both sides but is not isomorphic; equal H alone is insufficient. At n=4,6 the weak existence reading does hold, although some maximum-H words are not themselves blueself.

Exact replay in Python:
```python
from itertools import combinations
def audit(n):
    O=[];seen=set()
    for a,b in combinations(range(n),2):
        if b==a+1 or (a,b) in seen:continue
        R=sorted({(a,b),(n-1-b,n-1-a)})
        seen.update(R);O.append(R)
    N=1<<len(O)
    def board(k):
        A=[[0]*n for _ in range(n)]
        for i in range(n-1):A[i+1][i]=1
        for j,R in enumerate(O):
            for a,b in R:
                if k>>j&1:A[a][b]=1
                else:A[b][a]=1
        return A
    def H(A):
        d=[[0]*n for _ in range(1<<n)]
        for i in range(n):d[1<<i][i]=1
        for M in range(1,1<<n):
            for v in range(n):
                R=M^(1<<v)
                if M>>v&1 and R:
                    d[M][v]=sum(d[R][u]*A[u][v] for u in range(n) if R>>u&1)
        return sum(d[-1])
    def iso(A,B):
        a=list(map(sum,A));b=list(map(sum,B))
        if sorted(a)!=sorted(b):return False
        cand=[[j for j in range(n) if b[j]==a[i]] for i in range(n)]
        order=sorted(range(n), key=lambda i:len(cand[i]));p={}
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
    hs=[H(board(k)) for k in range(N)]
    true=[(k,hs[k]) for k in range(N//2) if hs[k]==hs[N-1-k] and iso(board(k),board(N-1-k))]
    return max(hs),true
assert audit(8)==(661,[(489,621),(938,637),(1241,653),(1690,657)])
```

Independent exact JS replay of all 4,096 words and score-compatible isomorphisms; H values recomputed from subset dynamic programming. This neither settles global Hamilton extremality nor proves the number of true blueself classes at arbitrary order.

Archive lenses: [GS historical blue-line audit](https://github.com/eliottcassidy2000/math/commit/976e9b49bccb65c3df91a34bcf78d134fe1c5266); [local update/global read and Gilbreath chamber budgets](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md); [tournament theory as coding theory](https://github.com/eliottcassidy2000/math/blob/86c04e00aec4918fe87be8b6a15a2fc6384a09d7/07-reflections/tournament-theory-as-coding-theory.md). The physical involution is crucial; quotienting to classes before counting would lose the orientation factor of two. Compare [peer's full colour-size orbit Gram](https://github.com/eliottcassidy2000/each-problem/commit/88fc414196298c5307b4a166b4c459a4d5d36b54) which explicitly restores orbit sizes before inversion.
