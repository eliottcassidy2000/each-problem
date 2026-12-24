# Transfer 296 — all-order signed position reciprocity and exact partial-port obstruction
Source [kind-pasteur S8](https://github.com/eliottcassidy2000/math/commit/07c506440b9c28811ba7d2f4b4dc690181c5220d), signed position identity/even-odd split caveat MISTAKE-008, fixed n=8 cycle complement weights. This proof does not assert equivalence with OCF; it directly proves the separate signed identity, without using OCF, and classifies when defective ports fail.
## Squarefree endpoint reciprocity
Let B be a weighted tournament on an arbitrary finite set, A its adjacency weight matrix, A+A^T=J−I. All statements hold in a commutative ring with squarefree variables x_i (x_i²=0) and X=diag(x_i). Put R=(I−XA)^−1X and F=1+1^T R1 (constant term 1). R is the marked path matrix, including one-site paths. Let Y=(I+XA)^−1X. Since coordinate squares vanish,
```
I−XA^T=(I+X)(I+XA−XJ).
R^T=(I−XA^T)^−1X=(I+XA−XJ)^−1X.
```
The rank-one inverse identity then gives R^T=Y+Y1 1^T Y/(1−1^T Y1). Multiplication gives 1^T Y=(R1)^T/F. In particular F(−X)=1−1^T Y1=1/F(X). These are formal inverse identities with only units of constant term one; no division by numerical denominators or characteristic-zero logarithm is required.
For external ports p_i(x)=weight x→i and q_i(x)=weight i→x, define left and right path series
```
L_i(X)=1+1^T R p_i,  Q_i(X)=1+q_i^T R1.
D_i(X)=d_i^T R1, d_i=p_i+q_i−1.
```
Here the letter Q_i denotes the right generating series, not an arc coordinate. Then
```
F(X)L_i(−X)=Q_i(X)−D_i(X).
```
The coefficient of x_S in L_i is the total weight of paths on S∪{i} ending i, and Q_i similarly starting i; empty S has coefficient 1.
## The signed position identity and actual failure register
For fixed marked arc i→j, the signed weight of Hamilton paths using i,j consecutively, after omitting the internal arc weight, is the coefficient of the full external vertex monomial in L_i(−X)Q_j(X), since the number of vertices before i is |S|. Reverse to j,i and subtract. The *entire marked polynomial* residual is
```
L_i(−X)Q_j(X)−L_j(−X)Q_i(X)
= (Q_i D_j−Q_j D_i)/F.
```
Consequently tournament ports d_i=d_j=0 give equality for every induced subset, in every characteristic, independent of the odd-cycle formula. The same equality applies to completeness weights of any prescribed directed internal chain with endpoints i,j versus the reversed endpoint order, per unit internal chain weight, after removing all its internal vertices from the external base. No assumption of realizability of both chains is needed for the normalized completion identity.
The ordinary position enumerator difference L_i(tX)Q_j(X)−L_j(tX)Q_i(X) at full support is divisible by t+1. This universal root is unique among complex numbers when all orders and orientations are allowed: one external vertex with opposite split orientation produces a nonzero multiple of 1+t. Thus there is no corresponding universal third-root cancellation.
## Exact diagnostic for binary partial ports
Allow both incoming/outgoing bits independently at the two marks while keeping B a tournament. The signed identity on **every induced external subset** holds iff (i) both ports are ordinary tournament ports at every exterior vertex, or (ii) the two marks have identical incoming and outgoing vectors. Proof: first-degree coefficients of the residual are d_j−d_i; if nonzero, a single exterior vertex detects failure. Otherwise write d=d_i=d_j, D=d^T R1. The residual is (Q_i−Q_j)D/F. If d=0 both ports are ordinary. If d≠0, binary bits with the same nonzero d_x necessarily have the same q_i(x),q_j(x) (both 0 or both 1). If q_i−q_j is not zero, choose a with d_a≠0 and b with q_i(b)−q_j(b)≠0; their supports are disjoint. The degree-two coefficient on x_ax_b is d_a(q_i(b)−q_j(b))=±1, regardless of the interior arc. Therefore at most two exterior vertices always detect failure. If neither test fails, identical q and identical d imply identical p. This classification is for binary ports over integers, not arbitrary real defective weights or identity solely on the full support.
Replay r=1..3 all labeled bases and all 16^r binary port profiles: 33,296 pairs; 31,490 fail already on one exterior site, 784 first fail on two, and 1,022 pass every induced-subset test. All match the classification.
## Three archive and peer lenses
- [detailed balance in metagraph](https://github.com/eliottcassidy2000/math/commit/efd525c6fa6a5b45f0cc31a95358add5906b4811): the signed completion equality is a different exact reciprocal balance, not mere arc-count symmetry; failure occurs in a named defective port.
- [five faces of involution](https://github.com/eliottcassidy2000/math/commit/30f63f2f5e5eb4075fba3512d163d72ea22e8c24): the t=−1 grading is preserved, yet no universal t other than −1 gives this cancellation.
- [width-band/certificate audit](https://github.com/eliottcassidy2000/math/commit/ee534c6fa458bc24c3fc37dd108ed2f488b4db74): avoid promoting a necessary test into equivalence; the signed position condition is proven directly but does not by itself imply OCF.
- [Euclid endpoint layer](https://github.com/eliottcassidy2000/each-problem/commit/19a716222c58b848d6e06a0955b0900df361a053): a separate marked endpoint correction survives a scalar cancellation. Here one-site defect then two-site cross term capture the precise obstruction.
- [Euler sparse carousel witness](https://github.com/eliottcassidy2000/each-problem/commit/6a557bb57052d5bca50148942baf336dfc0a6445): small forbidden local cards can certify distance even against all global orderings; the current two-site obstruction certifies nonidentity on induced subsets, not an edit-distance bound.
Next: multiple internal chains (nontrivial joint boundary ordering) and second base Walsh energy on the all-split interface. No deterministic high-degree tail or unrestricted Hamilton extremum claim.
