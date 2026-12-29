# Transfer S132 — sharp tournament arborescence bounds and the exact largest relaxation gap

Source: [mac-mini S132, THM-1460, HYP-8315/8320](https://github.com/eliottcassidy2000/math/commit/b03097a122e5a1be9465ca8d663eb0e054960ff6). Write A for ordinary 0/1 adjacency, S=A-A^T, d_i for indegrees, D=diag(d), L=D-A, and T=sum of all rooted spanning out-arborescence counts. H counts directed Hamilton paths. The archive proved the matrix-tree formulas, transitive and Paley special values, ordinal-sum law, and small-order extremal observations. This transfer closes the all-order minimum and sharp upper bound for T, the maximum relaxation ratio, and an exponential lower bound on that ratio. It does not identify the maximizing tournament when a doubly regular tournament does not exist, nor the minimizing ratio class.

## 1. Exact minimum from score majorization and odd Pfaffians

For all real t>=0, define
    B_t = L + tI + J/2 = D+(t+1/2)I - S/2.
Since 1^T L=0, in an orthonormal basis starting with 1/sqrt(n), the first row of L vanishes. Adding J/2 changes only the first diagonal entry by n/2, so
    det(B_0)=(n/2) T,
    det(B_t)=(t+n/2)/t * det(tI+L) for t>0.
Here the matrix-tree theorem identifies the coefficient of t in det(tI+L) with T.

Diagonal expansion gives the positive sum
    det(B_t) = sum_{U even} 2^(-|U|) Pf(S_U)^2 product_{i notin U}(d_i+t+1/2).
Empty Pfaffian is 1. A skew sign matrix of even size has odd Pfaffian: expansion over perfect matchings has (2r-1)!! odd summands, each ±1. Hence every square is at least 1. For a transitive tournament each even principal Pfaffian has absolute value 1 (order the vertices transitively, then induction along the first row gives an alternating sum equal to 1).

The indegree sequence (0,1,...,n-1) majorizes every tournament indegree sequence: for any k vertices their total indegree is at least binom(k,2), and all indegrees sum to binom(n,2). The elementary symmetric polynomials of positive coordinates are Schur-concave; directly, equalizing two coordinates with fixed sum increases their product, hence e_j increases by that change times the nonnegative e_(j-2) of the others. In particular e_n is strictly Schur-concave on positive vectors of fixed sum. Therefore replacing every squared Pfaffian by 1 and subsequently using the transitive score sequence can only decrease the positive sum. Equality requires transitive scores, which force transitivity by induction deleting the zero-indegree vertex.

Thus det(B_t) is minimized uniquely by the transitive tournament for all t>=0, and
    det(tI+L) >= t(t+1)...(t+n-1) for t>0,
    T >= (n-1)!,
with equality iff transitive (n>=2). This proves the archived tree-entropy minimum, without trying to infer it from the adjacency spectrum.

## 2. Sharp upper bound from a Gram calibration

Put c=n(n+1)/4 and choose alpha=sqrt(c)/n. Define K=L+alpha J. The same block argument gives det K=sqrt(c) T. The i-th column of L has squared Euclidean norm d_i^2+d_i and column sum zero. Hence the columns of K have norms squared
    f(d_i)=d_i^2+d_i+(n+1)/4.
Hadamard gives sqrt(c) T <= product_i sqrt(f(d_i)).

The crucial point is that the mean-score tangent to log f is an upper support on the entire interval [0,n-1], not merely near regularity. Write m=(n-1)/2; f(m)=c, f'(m)/f(m)=4/(n+1). The sign of (log f)'' is the sign of -2x^2-2x+(n-1)/2, so it changes from positive to negative once (for n>=2), with m on the concave side. On that concave side the tangent dominates. On the initial convex segment the difference from the tangent is convex, hence bounded above by its endpoint maximum. At zero the tangent dominates strictly since
    log n > 2(n-1)/(n+1)  (n>1),
as follows by differentiating log z-2(z-1)/(z+1) from z=1. The tangent is strict except at m. Summing it and using sum d_i=nm yields product f(d_i)<=c^n, with equality only when all indegrees are m.

Consequently
    T <= [n(n+1)/4]^((n-1)/2).
Equality requires regularity and orthogonal columns of K. For a regular tournament write P=I-J/n; L=(nP-S)/2, S1=0. Then K^T K=c I iff -S^2=nP, equivalently SS^T=nI-J. This is precisely the doubly regular tournament condition: A^T A has constant off-diagonal entries (n-3)/4, obtained by substituting A=(J-I+S)/2. Conversely every doubly regular tournament yields equality. Thus Paley attains the upper bound, but is not the sole possible maximizer: any DRT does. If the order admits no DRT the bound is strict. At even orders the bound does not determine the exact maximizing class.

This uses the actual symmetric score part, unlike the archived incorrect all-tournament nI-J shortcut.

## 3. Maximum Hamilton relaxation ratio, all orders

Each out-arborescence admits at least one directed Hamilton path whose order respects its ancestor partial order. Proof by induction: remove a leaf v from the rooted tree; the smaller tree has such a path. Its parent p is already somewhere on the path. Starting at p, find the first subsequent vertex beaten by v, inserting v immediately before it. If none occurs append v. The preceding vertex beats v by construction (including p->v). The root is unchanged, and only the parent/ancestor constraints on the new leaf must be met. Thus insertion works even when a particular subtree occupies nonconsecutive positions.

For a fixed directed Hamilton path v_1,...,v_n, a compatible out-arborescence rooted at v_1 must choose one earlier inneighbor for each v_i, i>1. Any such choices form a rooted tree (parent indices strictly decrease), so their number is exactly
    product_{i=2..n} #{j<i : v_j->v_i} <= (n-1)!.
Count compatible pairs of trees and paths. Every tree appears at least once, giving
    T <= sum_{Hamilton paths P} product_{i=2..n} earlier-inneighborhood(P,i)
      <= H (n-1)!.
If the tournament is not transitive every vertex ordering has a backward arc, so at least one factor is strictly below i-1 on every Hamilton path. Equality holds precisely for transitive tournaments, proving the archived maximum ratio for all n.

The *minimum* ratio still grows exponentially, unconditionally. In a uniform random permutation group consecutive positions into floor(n/2) disjoint pairs; a path needs each pair correctly oriented. Swapping within any pair independently proves H/n! <= 2^(-floor(n/2)). Combining with the minimum tree count,
    2^(floor(n/2))/n <= T/H <= (n-1)!.
Thus even the best determinantal relaxation is exponentially loose. This lower bound is not asserted sharp. The archive's conjectural minimizing class is not resolved (at n=5 a nonregular score family already minimizes).

## 4. Exact finite replay and fingerprint separation

Enumerated every labeled tournament for n=3,4,5,6 (33,864 boards). Used integer Bareiss determinant of 2L+J, divided by n*2^(n-1), and ordinary Held-Karp path DP. Checked all three inequalities and the two transitive equality criteria. Observed:
|n|min T|max T|min T/H|
|--:|--:|--:|--:|
|3|2|3|1|
|4|6|10|2|
|5|24|55|49/15|
|6|120|333|36/5|

With lexicographic pairs i<j and bit 1 reversing i->j, H=3 at n=4 for masks 2,5 but T=9,7. At n=5 masks 40,41 have T=49 but H=15,13. Thus the fingerprints are incomparable even at tiny orders, consistent with the later archive result [S139](https://github.com/eliottcassidy2000/math/commit/e970b948dc72219df144bdde7fb7db9893613e76). These are literal named witnesses, not an unseen census assertion.

Replay core:
```python
# A is ordinary adjacency, d its column sums, det exact
B=[[2*d[i]*(i==j)-2*A[i][j]+1 for j in range(n)] for i in range(n)]
T=det(B)//(n*2**(n-1))
h=[[0]*n for _ in range(1<<n)]
for i in range(n):h[1<<i][i]=1
for m in range(1,1<<n):
    for i in range(n):
        if not h[m][i]:continue
        for j in range(n):
            if not m>>j&1 and A[i][j]:h[m|1<<j][j]+=h[m][i]
H=sum(h[-1])
assert T>=factorial(n-1) and T*T*4**(n-1)<=(n*(n+1))**(n-1)
assert T<=H*factorial(n-1)
```

Three archive lenses independently inspected:
- [S195 Landau score-fiber polytope](https://github.com/eliottcassidy2000/math/commit/a3dc8c8102b004776e1a8ed54d3b0b3aa187567a): majorization controls the positive Pfaffian floor, not the actual Hamilton count.
- [S1 skew-Sylvester doubling](https://github.com/eliottcassidy2000/math/commit/1bb7638704d0d03a0f91ac69784626f58c460f73): the non-Paley DRT ladder saturates our upper bound whenever its normalized core is doubly regular.
- [S314 arborescence score/current correction](https://github.com/eliottcassidy2000/math/commit/eec0a38a94cfde7f2f7378f902b1115e132e05e1): retaining the score diagonal is exactly why the calibrated Hadamard argument extends beyond regular boards. Its BEST theorem consequence is also strengthened on the DRT orders.

The peer's [discrete fourth-trace floor](https://github.com/eliottcassidy2000/each-problem/commit/8d194fcbe0518478b9156961bf66f51d46192ca9) is a natural next quantitative stability read: the exact arborescence maximum forces zero Gram defect, and trace-four measures the first defect. Another next question is to sharpen the exponential minimum ratio bound to its optimal asymptotic rate. These are scoped extremal proofs, not a solution of the Hamilton-maximization problem.
