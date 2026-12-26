# S161 transfer: arbitrary shared-center ports

Source: [S161](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S161.md), especially the [prescribed ordered fan](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session161_source_matching_20261103/matched_sources/FAN.md) and [all-slot profile](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/apex_wedge_constructor_20261103/PROFILE.md). This extends the no-third-jump result from one prescribed order to all sequences of flips incident to the original center, starting at the named transitive board. It is not a restriction on other edges or other source boards.

Use vertices 0,...,n-1, with all noncenter arcs increasing, and bit s_i=1 iff i->0 (1<=i<n). Let F_r count ordered r-path covers with empty slots allowed. Every simple directed odd cycle uses 0, starts at u>0 with s_u=0, ends at v>u with s_v=1, and has an even number k of intermediate vertices selected between u and v. Every two cycles intersect at 0. The source's odd-cycle packing formula therefore gives exactly
[
F_r(s)=r^n+sum_{1\le u<v<n}(1-s_u)s_v W_{v-u}(r),\quad
W_d(r)= r^{n-d-1}[(r+1)^{d-1}+(r-1)^{d-1}].
]
Indeed the sum over even k contributes 2 binom(d-1,k) r^(n-2-k). This is a quadratic polynomial in the actual named bits, not a fit to scalar path counts.

A fresh flip at i has response
[
 D_i(s)=\sum_{u<i}(1-s_u)W_{i-u}-\sum_{v>i}s_vW_{v-i}.
]
Consequently any two initially zero marked ports i,j have mixed finite difference -W_|i-j|(r), independent of all other bits. Every third distinct mixed difference vanishes. This exact submodularity survives any positive evaluation combination. In particular the mixed response at r=1 is -2 for distance 1 or 2, and -2^(d-1) for d>=3. It detects the named distance except precisely the adjacent/next-adjacent ambiguity, which even the entire polynomial cannot resolve (W_1=W_2).

Now wrap the board by two singleton vertices in the directed triangle substitution G. The source proves H(G(X))=F_1(X)+F_2(X). Write w_d=W_d(1)+W_d(2) and M_i=sum_{d=1}^{i-1}w_d. The weights are positive and nondecreasing; w_1=w_2=2+2^(n-2), and w_d grows strictly thereafter, as is immediate from the even-binomial expansion.

Starting with all bits zero, a first positive jump at i has size M_i, so i>=2. A reversal of that same bit next is negative. A distinct second positive equal jump at j requires M_j-M_i=w_|j-i|, hence j>i. If j-i>=2, the left sum contains w_(j-1)>=w_(j-i) and another positive term, impossible. If j=i+1 it requires w_i=w_1, hence i=2, j=3; this is possible exactly for n>=4.

After these two flips, reverting 3 has jump -w1 and reverting 2 has jump zero. Flipping 1 has negative jump. Any fresh k>=4 has jump M_k-w_(k-2)-w_(k-3), which contains w_(k-1)>w1. Thus no third equal positive jump is possible, **even choosing the next shared-center arc adaptively, and even allowing reversals of previously chosen arcs**. There is exactly one labeled ordered two-step equal positive chain relative to the specified center and increasing order. Its jump is 2+2^(n-2), as in the archived fan. This does not exclude chains that change the center or include edges between noncenter vertices.

## Replay
An independent subset-endpoint path-count DP checked all 252 center-bit masks across n=3,...,8, all three slot counts r=1,2,3 (756 exact comparisons); all ordered two-flip and third-flip possibilities were checked with the directly computed F_1+F_2. For reproduction:

```python
for n in range(3,9):
    N=1<<n
    values=[]
    for mask in range(1<<(n-1)):
        s=[0]+[(mask>>(i-1))&1 for i in range(1,n)]
        adj=[[False]*n for _ in range(n)]
        for u in range(n):
            for v in range(u+1,n):
                rev=u==0 and s[v]
                adj[v if rev else u][u if rev else v]=True
        dp=[[0]*n for _ in range(N)]
        h=[0]*N;h[0]=1
        for i in range(n):dp[1<<i][i]=1
        for S in range(1,N):
            for i in range(n):
                h[S]+=dp[S][i]
                for j in range(n):
                    if not (S>>j&1) and adj[i][j]:
                        dp[S|1<<j][j]+=dp[S][i]
        f=[1]+[0]*(N-1); counts=[]
        for r in range(1,4):
            g=[0]*N
            for S in range(N):
                T=S
                while True:
                    g[S]+=h[T]*f[S^T]
                    if T==0:break
                    T=(T-1)&S
            f=g
            want=r**n+sum((1-s[u])*s[v]*r**(n-(v-u)-1)*((r+1)**(v-u-1)+(r-1)**(v-u-1)) for u in range(1,n) for v in range(u+1,n))
            assert f[-1]==want
            counts.append(want)
        values.append(sum(counts[:2]))
    pairs=[]
    for i in range(n-1):
        x=1<<i; J=values[x]-values[0]
        if J<=0:continue
        for j in range(n-1):
            y=x^(1<<j)
            if values[y]-values[x]!=J:continue
            pairs.append((i+1,j+1,J))
            assert all(values[y^(1<<k)]-values[y]!=J for k in range(n-1))
    assert pairs==([] if n==3 else [(2,3,2+2**(n-2))])
```
The inherited profile identity is the only source theorem used; the arbitrary bit expansion and the adaptive obstruction follow directly.
