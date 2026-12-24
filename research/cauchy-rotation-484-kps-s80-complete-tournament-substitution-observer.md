# Rotation 484 — S80: complete contextual observer for tournament substitution

Historical [S80 unconventional leads](https://github.com/eliottcassidy2000/math/commit/b70fe974facbb0bf51a7ac12044c124eabf0642f) asks for a Hamilton composition law under vertex substitution. We give the exact sufficient-and-necessary invariant and a small deterministic physical bank; matching H is not enough.

For a tournament A of m vertices, let P_r(A) count ordered covers of all vertices by r nonempty directed Hamilton paths on disjoint supports. Thus P_1=H; P_m=m!. Define W_A(z)=sum over permutations of vertices of product over consecutive pairs (A_ij+z). Then

    W_A(z) = sum_(r=1)^m P_r(A) z^(r-1).

Choosing r-1 artificial z contacts splits the permutation into exactly r ordered nonempty directed paths. Conversely a cover gives one such term. Here A_ij is the ordinary 0/1 directed adjacency.

## Exact substitution law and finite deterministic observer

Let T be any template and A_i its nonempty vertex fibers, with every edge between fibers oriented by T. A Hamilton path compresses its maximal runs in each fiber to a word w over template vertices. Adjacent distinct letters must be directed edges of T. If i appears r_i times in w, the runs in A_i are an ordered path cover, counted by P_(r_i)(A_i). Thus

    H(T[A_i]) = sum_(legal words w) product_i P_(r_i)(A_i),

where every fiber occurs and r_i<=|A_i|. Expansion is bijective; no repetitions of physical vertices are allowed. This handles repeated visits to a fiber, unlike the simple product H(T) product H(A_i).

For a deterministic context use the three-cycle with A→B→C→A, B=C=TT_t (transitive tournament on t vertices). Denote K_t(A)=H(C3[A,TT_t,TT_t]); define K_0=H(A). The compressed word is a contiguous segment of ABCABC..., hence r_A<=t+1. The coefficient of P_(t+1)(A) is exactly (t!)²: the only possible word with that many A-runs is A(BC A)^t, and each TT_t has t ordered singleton runs. In particular

    K_1(A)=3H(A)+P_2(A).

More generally K_t=sum_(r<=t+1) c_(t,r) P_r, with explicitly computable nonnegative integer coefficients from the cyclic words and P_j(TT_t)=j! S(t,j), where S(t,j) is a Stirling number of the second kind. By successive division by (t!)², K_0,...,K_(m-1) recover the complete cover vector.

There is a **half-size bank**. Center z at -1/2: writing S_ij=A_ij-1/2, the polynomial W_A(u-1/2) has parity (-1)^(m-1), by reversing every vertex permutation. Its leading coefficient m! is known. Put d=floor((m-1)/2). I claim the first d ordered cover counts already recover every coefficient for known m. If two cover polynomials agree on these first d coefficients, their centered difference has a root u=1/2 of multiplicity >=d, and by parity a root -1/2 with the same multiplicity. After cancelling the common leading term, degree <=m-3 < 2d. So it vanishes identically. For m=1,2 the polynomial is already fixed by parity and leading coefficient.

Therefore exactly d explicit deterministic contexts K_0,...,K_(d-1) suffice to determine all substitution behavior of a fixed-sized fiber. This is the number of unknown centered coefficients; it is not a lower bound on number of queries for physically realizable discrete tournaments. In particular, for two equal-order A,A', the following are equivalent:
* substituting one for the other preserves H in every tournament context;
* the full ordered-cover vectors agree;
* these floor((m-1)/2) concrete C3-shell counts agree.

The first implication follows by testing the concrete contexts; the reverse follows from the word formula. This also applies to a hierarchical substitution because vertex substitution is associative and the fiber remains a module.

## First strict H-only collision

Under lexicographic unordered edge order, bit one means i→j for i<j. At m=5, words 40 and 76 both have H=15, but P_2=78 and 90 respectively. Adding a C3 shell with two singleton fibers reads **123 and 135**. No smaller orders can have an equal-H context collision: d<=1, so H already determines the vector. Independent integer subset DP over all 33,864 labeled tournaments n=3..6 finds no collision below order five.

Exact compact replay:
```python
from itertools import combinations
def covers(n,k):
    A=[[0]*n for _ in range(n)]
    for j,(u,v) in enumerate(combinations(range(n),2)):
        if k>>j&1:A[u][v]=1
        else:A[v][u]=1
    N=1<<n
    dp=[[0]*n for _ in range(N)]
    for i in range(n):dp[1<<i][i]=1
    for M in range(1,N):
        for v in range(n):
            R=M^(1<<v)
            if M>>v&1 and R:
                dp[M][v]=sum(A[u][v]*dp[R][u] for u in range(n) if R>>u&1)
    H=list(map(sum,dp))
    P=[[0]*(n+1) for _ in range(N)];P[0][0]=1
    for M in range(1,N):
        S=M
        while S:
            for r in range(1,n+1):P[M][r]+=H[S]*P[M^S][r-1]
            S=(S-1)&M
    return P[-1]
assert covers(5,40)[1:3]==[15,78]
assert covers(5,76)[1:3]==[15,90]
```

Connections: [peer odd-block partition hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/56c4d245971767e5c449c3e83c3ab6b90e6c9a67) supplies the signed parity mechanism; [rooted size-change atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) motivates keeping the exact fiber; [marked historical cut/return laws](https://github.com/eliottcassidy2000/math/commit/27582261bddbee11837cb1cb0249f67ad8a4a9cc) separate literal path cuts from scalar extent. The [capacity-two compiler](https://github.com/eliottcassidy2000/each-problem/commit/63579f940cdb2b2c2982001a2c9adfff30be4469) compiles repeated runs for odd cycle packings; our open-word version gives a complete invariant for substitution H. The [random-spine cover observer](https://github.com/eliottcassidy2000/each-problem/commit/40366ad7526efe2dff3f497d49d72ab49c8b10e0) reads similar grades via averaged random contacts. This construction uses deterministic strong three-cycle shells (t>0), and half as many scalar grades by centered polynomial parity. No unrestricted Hamilton-spectrum conjecture claimed.
