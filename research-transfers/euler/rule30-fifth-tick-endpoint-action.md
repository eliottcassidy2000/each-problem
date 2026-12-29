# Fifth-tick Rule 30: two-bit endpoint action and its first mixed gap

At time five put a gap of 10 between marked outputs when their cones share one endpoint; a gap of 9 means two shared bits. For an equally spaced gap-9 mask on a 9k-ring the unnormalized Walsh coefficient is exactly (-2)^k. For a two-mark mask with one gap 10, the first nonzero contribution as the other gap decreases from 10 is at gap 7: the coefficients for other gaps 10,9,8,7 are 0,0,0,16. Thus the light-cone threshold is exact at n=17 and n=18 (both have two-mark witnesses), while at n=19 and n=20 it is strictly too low.

Here is also a uniform obstruction: for k≥2 every k-mark mask on the (10k−1)-ring vanishes, and the same holds on the (10k−2)-ring except at k=2, where the two gap-9 mask works. This does not classify the exact detection order on arbitrary lengths.

**Endpoint calculation.** T(a,b) is the matrix of signed sums over eleven input sites, with the first a and last b sites fixed. Index both endpoint words little-endian. The following short replay specifies every entry used:
```
def T(a,b):
    z = [[0]*(1<<b) for _ in range(1<<a)]
    for x in range(2048):
        y = x
        for _ in range(5): y ^= (y>>1) | (y>>2)
        z[x % (1<<a)][x >> (11-b)] += 1-2*(y&1)
    return z
```
For gaps 10-d_i with d_i≤3, the endpoints shared by successive cones have length 1+d_i. The blocks in each cone are disjoint, as are all interiors. The coefficient is the trace of the cyclic product of T matrices with those consecutive endpoint widths. This also handles a single cone closed on a 9-ring.

The lifted two-bit matrix is
```
T(2,2) =
[[-12,-10,-10,-10],
 [ 12, 10, 10, 10],
 [ -8,-10,-10,-10],
 [  8, 10, 10, 10]].
```
Its characteristic polynomial is λ³(λ+2), which gives the gap-9 law. In contrast K=T(1,1)=[[-40,-40],[40,40]] is square-zero by the [general maximal-gap result](https://github.com/eliottcassidy2000/each-problem/commit/d58435050f1590c71b9aab771cf95ea40ba5ed28). Put P_a=T(1,a)T(a,1) for a=2,3,4 and Q=T(1,2)T(2,2)T(2,1). Direct multiplication gives P_2=K, tr(P_3)=0, tr(P_4)=16, tr(KP_3)=0 and tr(Q)=0. In particular the mixed gap 10,7 is detected by tracking *all four* bits of the wider shared endpoint, not by multiplying copies of the one-bit transfer.

For total deficit ≤2 from gaps all 10, gaps above 10 vanish by left permutivity and any consecutive 10's kill the product (K²=0). A single shorter gap gives either P_2 or P_3 up to adjacent K factors, so contributes zero. Two gaps of 9 give: tr(T(2,2)²)=4 at k=2; tr(Q)=0 at k=3; and tr(P_2²)=0 in the only nonconsecutive-10 possibility at k=4. For larger k there are consecutive 10's. This proves the uniform obstruction.

The result answers a mixed-gap follow-up to the [third-tick square-zero fence](https://github.com/eliottcassidy2000/each-problem/commit/e8dbbace39a5a4ea00350cc9f56f08149f1f68e8). It concerns uniform random initial rings, not a cryptographic observer or the temporal central-column problem.
