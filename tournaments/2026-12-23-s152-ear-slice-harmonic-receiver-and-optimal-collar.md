# S152: full ear-cut harmonic variance, exact slice receiver and optimal two-rank collar

**Proved all n≥4** for the rational directed-cut carrier (hence every tournament ear response). This completes the second-moment *shape*, rather than only the asymmetry, in archival [fixed-rank moments](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session152_sequences_20261103/cut_moments/README.md). It uses the [integral cut carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session152_sequences_20261103/cut_induction/README.md), not an assumption that every directed cut is realizable by a tournament.

Let F(S)=H+2 sum_{i∈S,j∉S}c_ij be the ear response, and k_ij=c_ij+c_ji, b_i=Σ_j(c_ij−c_ji), W=Σ_{i<j}k_ij. The symmetric weights admit a unique decomposition on distinct pairs:
`k_ij=κ+u_i+u_j+R_ij`,
`κ=2W/[n(n−1)], u_i=(deg_i−2W/n)/(n−2), deg_i=Σ_j k_ij`,
where Σu_i=Σb_i=0, R is symmetric with zero diagonal and every row sum zero. R is the genuine two-coordinate residual, not a choice of circulating flow.

## 1. Exact harmonic splitting on the Johnson slice

On |S|=r,
`F(S)=H+κr(n−r)+Σ_{i∈S}[b_i+(n−2r)u_i]−2 Σ_{i<j∈S} R_ij`. (1)

Indeed F−H equals symmetric crossing weight plus b(S). A constant k contributes κr(n−r); the u_i+u_j part gives (n−2r)u(S) since total u=0; zero row sums give the residual crossing as −2R_inside. The three terms in (1) are respectively constant, degree-one and degree-two mutually orthogonal subspaces for uniform rank-r S.

Put p_s=(r)_s/(n)_s, with zero when r<s. Any zero-sum vector w has mean-zero w(S) and variance (p1−p2)Σw_i². The zero-row pair form R_inside has zero mean; its inner product with w(S) is zero because each endpoint contraction and total sum of R vanish. For its squared norm, contributions from identical pairs, pairs sharing one endpoint, and disjoint pairs have weights p2,p3,p4. The sums over unordered distinct pair pairs sharing a vertex and disjoint respectively are −Σ R_ij² and +Σ R_ij²/2, by summing squared row sums and squared total sum. Thus its variance is (p2−2p3+p4)Σ R_ij². Simplifying gives the exact full variance:

`Var_r F = [r(n−r)/(n(n−1))] ||b+(n−2r)u||² + [4r(r−1)(n−r)(n−r−1)/(n(n−1)(n−2)(n−3))] ||R||²`. (2)

The vector norm sums over all vertices and pair norm over i<j. This is a positive sum of squares. Polarization supplies the exact bilinear covariance for any two such carriers, with the same factors. Subtracting complementary-rank variances recovers S152's marked-break asymmetry identity. At balanced even r=n/2, the degree field u disappears completely, not just to second moment. At r=1 or n−1 the R sector is invisible.

## 2. Exact receiver rank and reconstruction

Assume H known and treat rational carrier data (W,b,u,R) as an unrestricted linear parameter space with the stated sum-zero constraints. It has dimension C(n,2)+n−1: one constant, two n−1 vectors, and C(n,2)−n zero-row symmetric matrices. (The unordered-edge→row-sum map has rank n for n≥3 because a linear relation would require x_i+x_j=0 for every i≠j.) This dimension is for the linear relaxation, not a minimal bit or query complexity theorem for actual tournament realizability.

For any interior rank 2≤r≤n−2, one full slice of named ear responses determines W, R, and precisely b+(n−2r)u. The mean determines W; (2) and its polarization show any two carriers agreeing on that slice have equal R and linear combination, and conversely. Explicit inversion by taking inner products against all zero-sum test vectors w and zero-row test matrices R' gives their projections, divided respectively by the positive factors p1−p2 and −2(p2−2p3+p4). Thus the slice rank is C(n,2), and the n−1-dimensional kernel is the degree/divergence trade b→b−(n−2r)Δu, u→u+Δu, keeping W,R fixed.

Two *distinct interior ranks* give an injective receiver for all these data (if H unknown, use different r(n−r) or separately observe H). Taking the difference of the recovered linear combinations and dividing by twice the rank difference yields u, then b. All later cut values, but not the underlying tournament nor an arbitrary next-parent operation, are determined by (1).

The balanced-slice loss is physically possible in the cut relaxation even with strictly positive integral weights: start from constant symmetric c_ij≥10 and add u_i+u_j to each symmetric c_ij with u=(1,−1,0,...,0). Here b=0 and total/kappa unchanged, R unchanged, balanced cuts remain identical, singleton cuts change. Thus an unmarked balanced full slice cannot recover even the full directed-cut response without another rank. No claim these two arbitrary carriers come from tournaments.

## 3. Optimal symmetric two-slice collar for full linear receiver

As an additional explicit design consequence, fix H,W (known mean) and choose equal observation mass on complementary interior ranks r and n−r, r<n/2. For least-squares shape recovery in the Euclidean coordinates (b,u,R), the cross term between b and u cancels. Information eigenvalues in their spaces are α, (n−2r)²α, β where α=r(n−r)/[n(n−1)], β=4r(r−1)(n−r)(n−r−1)/[n(n−1)(n−2)(n−3)]. Multiplicities are n−1,n−1,M=C(n,2)−n, respectively. This is an exact covariance Gram statement for uniformly sampled named cuts, not a claim about a fixed minimum deterministic query selection.

For the determinant-optimal continuous choice of r in (1,n/2), set y=(n/2−r)² and z=n²/4−y. Apart from constants independent of r, the log determinant is
`(n−1)log y + [2(n−1)+M]log z + M log(z−n+1)`.
Its derivative strictly decreases with y, tends positive infinity as y→0 and negative infinity as z→n−1, so the unique maximizer satisfies
`(n−1)/y = [2(n−1)+M]/z + M/(z−n+1)`.
For large n the right side ≥4−O(1/n), hence y=O(n), and substituting z=n²/4−O(n) makes it 4+O(1/n). Thus y=n/4+O(1), and the optimal integer ranks are nearest among the two candidate integers bracketing the continuous maximizer:
`r=n/2−sqrt(n)/2+O(1)`, and the reflected rank.
For sufficiently large n these are interior; smaller n use the finite determinant comparison. A centered sqrt(n)-width collar is therefore optimal for this named linear shape design. Purely balanced reads have zero degree-field eigenvalue, while ranks very close to one lose the enormous pair sector.

## 4. Exact finite checks and source scopes

Independently generated 60 integer directed carrier matrices at each n=4..9 by c_ij=(13i+31j+17s+3ijs) mod19 for i≠j, seeds s=0..59. Enumerated every fixed-rank cut. Cross-multiplied (2) exactly over BigInt after multiplying u and R by n(n−1)(n−2); **1980 exact rational variance checks passed**. The proof is all-order; the finite carrier tests deliberately include non-tournament matrices.

Three older lenses: S152 code8's ten-valued ear polynomial with holes, its integral max-flow carrier (nonunique circulation but fixed b,k), and the fixed-rank complement second-moment asymmetry. The peer S40 Johnson parity-shadow versus native Markov distinction is essential here: these are *uniform-slice* harmonic projections, not a claim about a native time Markov chain. Peer S210's nested gate Smith observer demonstrates another exact kernel, but concerns integral arithmetic rather than this real/rational slice rank. The ternary ear compiler and PRIMEGAME filter remain separate, unproved global spectrum routes.
