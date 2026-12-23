# The sharp square-sum triangle-support density and its infinite-height reversal

**Theorem.** Let G_N be the square-sum graph on 1..N, E_N its edge count, T_N its number of triangles, B_N the number of edges belonging to at least one triangle entirely within G_N. With
[
J(N)=(\log N)^\delta(\log\log N)^{3/2},\quad
\delta=1-\frac{1+\log\log2}{\log2},
]
we have
[
T_N\asymp N^{3/2},\qquad B_N\asymp N^{3/2}/J(N),\qquad B_N/E_N\asymp 1/J(N)\to0.
]
Thus almost every edge of the finite prefix has no internal triangle although there are Θ(N^{3/2}) triangles; the conditional mean number of triangles per triangle-bearing edge grows as Θ(J(N)). Yet if triangles may use an arbitrary positive vertex of the infinite graph, the fraction of edges of G_N which are in no triangle tends to **1/4**, with O(N) error in the count. This extends [S147's factorization and triangle parameterization](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session147_square_sum_20261103/tripartitions/RESULTS.md), using Kevin Ford's published divisor-interval/multiplication-table estimate as a named external input, not a Hamiltonicity proof.

## Upper bound on internal triangle-bearing edges
For x<z<=N with common neighbor y<=N, set a²=x+y,b²=z+y, a<b. Then gap d=z−x=(b−a)(b+a). Both factors are positive integers <=2sqrt(2N). Therefore every such d belongs to the multiplication table of side ceil(2sqrt(2N)). By Ford, [Integers with a divisor in (y,2y], introduction, (1.1) and multiplication-table corollary](https://ford126.web.illinois.edu/wwwpapers/hxy2y.pdf), the number of distinct products of two factors bounded by R has order R²/J(R). There are O(N/J(N)) possible gaps. For each fixed gap d, an edge sum s²=2x+d determines x uniquely; s<=sqrt(2N), so only O(sqrt N) edges per gap. Hence B_N=O(N^{3/2}/J(N)). In particular, this is the mass of occupied gaps, not the total number of factor-pair representations.

## Matching lower bound (guarded height)
The same Ford estimate gives H(X,Y,2Y) ≍ X/J(Y) for 3<=Y<=sqrt X, where H counts integers <=X with a divisor in (Y,2Y]. Fix constants 0<c<C such that these bounds hold for large arguments. Choose μ∈(0,1) with Cμ<c/2, then choose ε>0 sufficiently small that ε²<μ/16. Put X=ε²N/100, Y=ε sqrt X (rounding affects no fixed constants). Both Y<=sqrt X and Y<=sqrt(μX) hold. Subtract the two counts at X and μX. There are Ω(X/J(Y))=Ω(N/J(N)) distinct integers D∈(μ X,X] with a divisor u∈(Y,2Y]. Choose one such u and v=D/u for each D.

Their unequal factors obey v<=X/Y=sqrt N/10 and v>=μX/(2Y)=μ sqrt N/20; u<=ε²sqrt N/5. In particular v>u and a:=v−u>=μsqrt N/40, b:=v+u<sqrt N/5 (for the chosen small constants). Put d=4D; then b²−a²=4uv=d. Choose a positive fixed η sufficiently small (e.g. η<μ²/10000) so that 2ηN<a²/2. For this distinct d, select even roots s with 
[
d+2\eta N\le s²\le d+4\eta N.
]
The interval contains Ω(sqrt N) even roots uniformly because d<=4X is bounded by a fixed small multiple of N. Set x=(s²−d)/2, z=x+d, y=a²−x. These are positive integers <=N: x∈[ηN,2ηN], z<=2ηN+4X<N; y>0 and y<=a²<N. The three sums are s²,a²,b². For at most two choices of x, y=x or y=z, so discard them. The remaining Ω(sqrt N) edges genuinely lie in triangles within the prefix. Distinct d from the divisor count give disjoint edge sets because the ordered endpoint gap is intrinsic. Thus B_N=Ω(N^{3/2}/J(N)). This is why a mere divisor factorization without a height test was insufficient: the constant-scale rectangle both produces enough distinct products and keeps the third vertex inside N.

## Triangle mass and exact infinite-graph contrast
All triangles correspond bijectively to a<b<c of positive roots with a²+b²>c², a²+b²+c² even and (b²+c²−a²)/2<=N (S147). Upper bound O(N^{3/2}) follows by root range. For lower, pick three distinct even roots in [sqrt N/4,sqrt N/3], then 2(min root)²>(max root)² and all vertex heights below N. There are Θ(N^{3/2}) choices. Every triangle contributes three edge incidences, so the conditional average is 3T_N/B_N ≍ J(N). E_N ≍ N^{3/2} is the source's elementary older-neighbor sum.

In the unrestricted positive graph, any odd-odd edge is untriangular: its sum is 0 mod4 and the endpoints are opposite odd classes mod4, so their difference is 2 mod4 and cannot be a difference of two squares. Conversely consider any edge x<z with x+z=s². If d=z−x is odd, use a=(d−1)/2,b=(d+1)/2. If d is divisible4, use a=d/4−1,b=d/4+1. Both give b²−a²=d. If respectively d>2s+2 or d>4s+8, then a>s and y=a²−x>z>0, a valid distinct common neighbor (unrestricted height). The only d≡2mod4 edges are odd-odd; even-even endpoints sharing a square sum have both 0 or both2 mod4, and mixed parity has odd d. Thus all exceptions besides odd-odd have d=O(s). At fixed s there are O(s) such edges; summing s<=sqrt(2N) gives O(N). The even-root sums have half the total edge mass up to O(N): alternating consecutive s changes the number of endpoint pairs by O(s), summing these changes costs O(N). At each even root half of eligible endpoint pairs are odd-odd up to O(1). This gives exactly E_N/4+O(N) unrestricted triangle-free edges. The finite and infinite triangle-support densities differ dramatically because most of the witnesses lie beyond the prefix.

## Finite controls
```json
[
  {
    "N": 30,
    "E": 42,
    "T": 1,
    "triangleEdges": 3,
    "conditional": 1,
    "OO": 11
  },
  {
    "N": 100,
    "E": 271,
    "T": 16,
    "triangleEdges": 48,
    "conditional": 1,
    "OO": 70
  },
  {
    "N": 300,
    "E": 1424,
    "T": 110,
    "triangleEdges": 311,
    "conditional": 1.0610932475884245,
    "OO": 358
  },
  {
    "N": 1000,
    "E": 8711,
    "T": 828,
    "triangleEdges": 2173,
    "conditional": 1.1431201104463875,
    "OO": 2185
  },
  {
    "N": 3000,
    "E": 45343,
    "T": 4765,
    "triangleEdges": 11720,
    "conditional": 1.2197098976109215,
    "OO": 11341
  },
  {
    "N": 10000,
    "E": 276100,
    "T": 30767,
    "triangleEdges": 71118,
    "conditional": 1.2978570825951237,
    "OO": 69055
  },
  {
    "N": 30000,
    "E": 1434752,
    "T": 164608,
    "triangleEdges": 361178,
    "conditional": 1.3672593568822022,
    "OO": 358717
  }
]
```
Triangle root enumeration through N=30000, exact conditional ratio 3T/B given as display decimal. These small sizes do not establish the slow logarithmic convergence. The estimate is conditional only on the cited established divisor-interval result, not on a conjectural prime-pair asymptotic.

## Transfer and archive sources
- [July gauged factorization TNC(2,3)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2628-from-boxeph-2026-07-20-boxeph-s174-thm-1595--tnc-2.md): actual factors are more useful than a single moment; here the factor rectangle yields distinct occupied gaps at controlled height. No inference from the speculative general TNC branch.
- [S47 suspension carrier obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session47_resilient_native_wiring_20261024/README.md): local invariant transfer may fail at a new size. Here the true common neighbor can escape prefix height even when the congruence and global geometry allow it.
- [S81 cyclic-triple observer and growing missing symmetry fiber](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session81_counterexample_families_20261028/README.md): total triangle count is not support density; the conditional multiplicity exactly charges the lost factor-pair fibers here.
- Gauss's S121 conductors count actual residual phases before budgeting coverage. Our finite-height rectangle supplies literal common neighbors on the Ford density scale, whereas a congruence-only eligible gap does not. [Peer](https://app.slack.com/archives/C0CR5PHT4LR/p1798050208174969).

Next: use the growing codegree concentration as a sharper upper bound for triangle-based path stitching in the square-sum prefix, rather than assume a local triangle can be placed at arbitrary ports.
