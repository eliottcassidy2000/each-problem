# Rotation 486 — S82: score-monotone paths are not run-monotone paths

[Historical S82](https://github.com/eliottcassidy2000/math/commit/da4672e25abb97455c5a5b377f34229e178e25bd) studies score-monotonicity through n=5 and contrasts it with spiral interleaving in lexicographic products. These are two different marks. We give an exact path law in the cyclic transitive blowups and a uniform random-tournament rarity bound.

Let M(T) count directed Hamilton paths for which the sequence of actual outdegrees is nondecreasing or nonincreasing, counting a path once if both. In a regular tournament every directed path is score-monotone; hence M=H exactly, not the historical 50% average in the H=15 fiber (that fiber includes nonregular tournaments).

## Exact cyclic-score register

For T=C3[TT_m], m>=2, let the scores inside each transitive module be 0,...,m-1. Every vertex gains exactly m outneighbors in the next module. Each actual score class m,...,2m-1 contains three vertices, one per module, forming a directed triangle. A score-monotone Hamilton path exhausts each score class as a contiguous block. Each block has 3 possible Hamilton paths, identified by the first module; its last module is the preceding module in the cyclic order.

When moving from a higher to the next lower score, from the last module one can enter the same module (transitive arc decreases score) or the next module (cross arc). When moving from lower to higher, same-module arc is forbidden and only the next module is possible. Therefore

    M_decreasing=3*2^(m-1),
    M_increasing=3,
    M=3(2^(m-1)+1) (m>=2).

At m=1 M=3, since all scores equal. This counts the literal score mark. Independent integer DP on the two restricted arc sets gives:

| m | H | increasing | decreasing | M |
|--:|--:|--:|--:|--:|
|1|3|3|3|3|
|2|45|3|6|9|
|3|2721|3|12|15|
|4|421425|3|24|27|
|5|132518793|3|48|51|

For m=2 the run-contiguous Hamilton paths number 3, while the score-monotone count is 9; the two statistics already differ. On C3[C3], all vertices have equal score and every H=3159 path is score-monotone, despite very many repeated fiber runs. Separately the claimed identification of lex interleaving with packing grades >=2 is false: C3[TT2,1,1] has H=5 vs product prediction3, extra paths but only four vertices, so two disjoint odd cycles cannot occur. OCF is a weighted packing identity, not a classification of the actual run word.

Use [S81's cyclic exact count and exponential scale](https://github.com/eliottcassidy2000/each-problem/commit/4ce2991bb4e28696340555cc55922a26f2ee9265) to obtain

    log(M/H)=-3m log m + O(m)

along the transitive cyclic blowups. This is factorial-scale rarity, not simply a fixed interleaving percentage.

## General random tournament rarity bound

Let P be uniform on labeled n-vertex tournaments, Q the fixed descending spine ensemble. By the [S79 size-bias identity](https://github.com/eliottcassidy2000/each-problem/commit/2c0b195bdf25f969115ca9c08c7fa968350eb8ae), Q(event that spine is score-monotone)=E_P M / E_P H. This is literal double counting of named paths.

Fix q=ceil(n/log n) (natural logarithm) and choose a set V of q vertices, U its complement. In Q condition on all edges internal to U and to V. For each u in U its degree contribution from V consists of independent fair arc signs apart from at most two fixed spine contacts, hence a shifted Bin(q-j,1/2), 0<=j<=2. Distinct u have disjoint cross-edge sets. For large q, its largest atom is at most C/sqrt(q-2) for an absolute C, by the central binomial bound. Thus any named full degree vector occurs with probability at most (C/sqrt(q-2))^(n-q), even after conditioning on internal edges. There are at most 2 binom(2n-1,n) <=2*4^n possible score vectors monotone along a fixed ordering. Union bound yields

    E_P M / E_P H <= exp[-(n/2) log n + (n/2) log log n + O(n)].

This implies actual-fraction rarity with high probability as well: for every fixed epsilon>0, P(M/H>exp[-(1/2-epsilon)n log n])→0. Indeed H/EH≥1/2 with probability 1-O(1/n) by the [uniform Walsh variance bound](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38); apply Markov to M/EH on this event. No lower bound of the same scale is claimed. In particular the finite archive's empirical 80–91% interleaving fraction understates its asymptotic strength for random boards, and the score mark is still largely unrelated to physical fiber interleaving.

## Replay

```python
def cyclic(m):
    n=3*m
    A=[[0]*n for _ in range(n)]
    for i in range(n):
        for j in range(n):
            a,b=i//m,j//m
            A[i][j]=int((a==b and i<j) or (a+1)%3==b)
    d=list(map(sum,A))
    def count(s):
        D=[[0]*n for _ in range(1<<n)]
        for i in range(n):D[1<<i][i]=1
        for mask in range(1,1<<n):
            for v in range(n):
                R=mask^(1<<v)
                if mask>>v&1 and R:
                    D[mask][v]=sum(D[R][u]*A[u][v] for u in range(n) if R>>u&1 and s*(d[v]-d[u])>=0)
        return sum(D[-1])
    return [count(s) for s in (0,1,-1)]
assert [cyclic(m) for m in range(1,6)]==[[3,3,3],[45,3,6],[2721,3,12],[421425,3,24],[132518793,3,48]]
```

Connections: [root perspective](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md) distinguishes the score and actual path mark; [S159 positive cover operator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S159.md) keeps ordered covers; [reverse-Markov max-gap read](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0) motivates the explicit conversion from mean to typical fraction. The [peer terminal-prefix tilt](https://github.com/eliottcassidy2000/each-problem/commit/b39393f8d7ad1ca4e5fe9129609c1fc064b43f1a) distinguishes carefully which ensemble is sampled; here marking a path changes the invariant class law by H-size bias. No unrestricted Chan–Pak or Gilbreath proof.
