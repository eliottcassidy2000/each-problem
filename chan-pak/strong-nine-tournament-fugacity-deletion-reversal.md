# A strongly connected nine-site pointwise fugacity reversal

For a tournament T use [the covered-site polynomial](https://github.com/eliottcassidy2000/proven-conjectures/commit/3ef7b746ab61d4c879ee8977ac048f11457b93ad),
Z_T(t)=Σ_S H(T[S])t^|S|(1−t)^(n−|S|), with H(empty)=1. Write D=Σ_v H(T−v) and R=D/H(T). The nine-site pair below has the same named scores and is strongly connected on both sides. The larger H and strictly larger fugacity at every positive t accompany a *larger* R, hence a *smaller* logarithmic fugacity slope at t=1.

Start with the order-seven Paley and carousel boards, with respective outneighbor bitmasks

    [50,28,41,81,100,74,7]
    [14,28,56,112,97,67,7].

In both boards add vertices 7 and 8 with 7→8. Vertex 7 beats just vertex 0 on the seven-site shore, and vertex 8 beats just vertex 1 there. Both have incoming and outgoing edges into the strongly connected shore, so the whole boards are strong. The common named scores are (4,4,5,5,5,5,5,2,1).

The exact polynomials are

    Z_P = 1+42t³+192t⁵+176t⁶+364t⁷+300t⁸+140t⁹,
    Z_C = 1+42t³+166t⁵+200t⁶+328t⁷+304t⁸+136t⁹.

The difference is t⁵[4t²(t²−t+1)+(32t²−24t+26)]>0 for t>0: the first quadratic is positive and the second has negative discriminant. At t=1 the two path counts are 1215 and 1177, with deletion totals 2585 and 2485. Cross multiplication gives R_P>R_C; since R=n−Z'(1)/Z(1), the normalized slopes are reversed.

## Exact replay

```python
from math import comb

def check(base):
    m = [v | (0 if j == 0 else 128) | (0 if j == 1 else 256)
         for j,v in enumerate(base)] + [257,2]
    n = len(m)
    N = 1 << n
    q = [0]*(n+1)
    H = [0]*N
    H[0] = 1
    dp = [[0]*n for _ in H]
    for S in range(1,N):
        for v in range(n):
            if (S >> v) & 1:
                T = S ^ (1 << v)
                dp[S][v] = (sum(dp[T][u] for u in range(n)
                                if (m[u] >> v) & 1) if T else 1)
        H[S] = sum(dp[S])
    for S in range(N):
        k = S.bit_count()
        for i in range(k,n+1):
            q[i] += H[S]*(-1)**(i-k)*comb(n-k,i-k)
    return H[-1], sum(H[(N-1) ^ (1 << v)] for v in range(n)), q

P = check([50,28,41,81,100,74,7])
C = check([14,28,56,112,97,67,7])
assert P == (1215,2585,[1,0,0,42,0,192,176,364,300,140])
assert C == (1177,2485,[1,0,0,42,0,166,200,328,304,136])
assert P[1]*C[0] > C[1]*P[0]
```

This removes the ordinal-cut mechanism for a single paired witness. It does not establish an infinite family beyond the original ordinal construction, optimality of either nine-site board inside its score shell, or Chan–Pak.
