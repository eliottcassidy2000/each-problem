# Transfer S162: sharp multi-center MRB projection degree

Source: [S162](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S162.md), [MRB star filters](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session162_mrb_square_20261103/mrb_star/NOTE.md), [weighted carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session162_mrb_square_20261103/mrb_weighted/RESULT.md). The source's one-center degree-two projection generalizes sharply to k centers, and the first missing coefficient has a physical path-support explanation. This is not a Hamilton-spectrum realization theorem or a formula for the infinite MRB constant.

Let G be a fixed tournament and E a collection of separately reversible marked arcs. Write F_r(x) for the count of ordered r-path covers (allow empty paths) after reversing precisely the marks with x_e=1. Each candidate ordered cover uses a linear forest of adjacency edges, and its legal-orientation indicator is a product of fixed indicators and binary literals x_e or (1-x_e) for its marked edges. Thus the Boolean polynomial has a coefficient h_U only if U⊆E is a linear forest (no cycle, vertex degrees at most two). This condition does not guarantee nonzero.

If the marked graph has a vertex cover of size k (the named centers), every path-cover adjacency forest uses at most 2k marked edges: charge each to one incident center, each of which has at most two adjacency edges. Hence deg F_r<=2k, for all r and all tournaments and orientations. H=F_1 is the special case r=1.

A stronger signed-support rule: if U is a linear forest whose nontrivial components all have even edge length, then h_U cannot have cancellation between different traversals of its components. In computing h_U, set marks outside U to zero and take the full mixed difference over U. Each candidate cover containing U uses one of the two orientations of each component. Reversing the orientation flips the signs of all its literals; even length leaves their product unchanged. All contributions therefore have the same sign determined by the literals in any arbitrarily chosen orientation of each component against the base tournament. Consequently |h_U| equals the number of candidate ordered covers using all the U adjacencies and satisfying all unmarked arcs. This is a finite literal count with orientations of the U edges free. If a component has odd length no such sign definiteness is asserted.

## Sharpness and explicit coefficient

Start from a transitive n-site tournament. Mark disjoint contiguous segments in its increasing order; segment j has l_j>=1 edges, with no shared vertices across segments. For the full mixed coefficient on these marks, any containing path cover must keep each segment as a contiguous block traversed in one of its two possible directions. Every external arc between blocks or singleton vertices is increasing, so in each of r slots the blocks assigned to it must occur in increasing order. There are exactly r^(n-|U|) assignments of labeled atomic blocks to ordered slots. For each segment, summing signs over the two possible orientations gives 1+(-1)^{l_j}. It follows that
h_U(F_r)=r^(n-|U|) product_j (1+(-1)^{l_j}).
This formula includes zero coefficients caused by odd segment lengths.

Take k disjoint contiguous triples, mark the two consecutive edges in each triple, name their middle vertices as the k centers, and assume n>=3k. Then |U|=2k and h_U(F_r)=2^k r^(n-2k)>0 for every integer r>=1. In the strong wrapper of the source (X->a->b->X), H=F_1(X)+F_2(X), so the same coefficient is exactly
2^k (1+2^(n-2k)).
Every orientation of the marked edges is a strongly connected wrapped tournament. If desired, one may include all arcs incident to those centers in the full Boolean cube: evaluate the other marks at zero when reading h_U. This shows that the degree bound cannot improve even in the strong family. In particular the one-center cubic cancellation does not extend to four-mark interactions of two centers.

For the MRB-weighted projector with any g:{0,...,e}->R, e=|E|, the grouping of supersets in S162 gives
sum_S (-1)^|S| g(|S|) F_r(S)
 =(-1)^e sum_{|U|<=min(e,2k), U linear forest} h_U Delta^(e-|U|)g(|U|).
All unsupported mixed differences vanish literally; the even-component subfamily has a prescribed sign, not just support. There are examples where this maximal order is indispensable.

## Replay
Direct subset-endpoint DP computed F_1 and F_2 separately on all 168 marked orientations for k=1,2,3 and n=3k or 3k+1. The full mixed coefficients (F_1,F_2,H_wrapped) were:
(2,4,6), (2,8,10), (4,16,20), (4,32,36), (8,64,72), (8,128,136).
Reproducible Python:
```python
for k in range(1,4):
    for n in (3*k,3*k+1):
        U=[(3*i+j,3*i+j+1) for i in range(k) for j in (0,1)]
        N=1<<n; ans=[0,0]
        for S in range(1<<len(U)):
            adj=[[i<j for j in range(n)] for i in range(n)]
            for t,(i,j) in enumerate(U):
                if S>>t&1:adj[i][j]=False;adj[j][i]=True
            dp=[[0]*n for _ in range(N)];h=[0]*N;h[0]=1
            for i in range(n):dp[1<<i][i]=1
            for A in range(1,N):
                for i in range(n):
                    h[A]+=dp[A][i]
                    if dp[A][i]:
                        for j in range(n):
                            if not A>>j&1 and adj[i][j]:
                                dp[A|1<<j][j]+=dp[A][i]
            sg=(-1)**S.bit_count() # full mark count is even
            ans[0]+=sg*h[-1]
            ans[1]+=sg*sum(h[A]*h[(N-1)^A] for A in range(N))
        assert ans==[2**k,2**(n-k)]
        print(k,n,ans,sum(ans))
```
