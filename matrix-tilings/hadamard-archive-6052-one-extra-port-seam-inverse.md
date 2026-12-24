# One extra seam port: a polynomial-time exact binary factorization inverse

**Theorem.** Given a binary target matrix C containing a marked k×k identity, whether C factors through width at most k+1 can be decided constructively in polynomial time in both models: ordinary integer multiplication of binary factors and Boolean multiplication. There is no need to enumerate port assignments. The ordinary model uses a rank-one signed residual and a maximal common anchor test; the Boolean model uses two one-sided tests and k signed bipartite parity graphs. This is the next-width extension of the archived width-k seam theorem, not a general Boolean rank algorithm at arbitrary variable width.

## Roots

- [Seam-first matrix and Frobenius gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/seam_first_matrix_and_frobenius_gluing_20261209/README.md) proves width-k factors forced by the marked identity, and distinguishes Boolean reachability from exact route count.
- [Radix-four six-edge gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/radix4_six_edge_gluing_20261209/README.md) retains loop bits that a subsequent product can expose.
- [S6049 shifted boxcar overlap](https://github.com/eliottcassidy2000/each-problem/commit/286342c7d5ea822a99341fffa0cb51b42121d9cc) reconstructs the joint lattice from physical boundaries.
- [S6050 two nonlinear keys](https://github.com/eliottcassidy2000/each-problem/commit/873ff01d85ea4bfd1dc714c94a7d15f14d2177b5) shows that a one-coordinate enlargement is not always the right repair. The current [middle-lane equality graph](https://github.com/eliottcassidy2000/each-problem/commit/ffc0be6e1306652aab7fbb814a953cad595c1e3f) supplies a closely related XOR-before-cover test; here the parity graph is exact without residual higher-arity clauses.

## 1. Normal form forced by the marked identity

Relabel marked rows I and columns J as the first k. If C=A B has width k+1, select one contributing physical port for each marked diagonal. Identity off-diagonal zeros force these k ports distinct, and their restricted factors are both I_k after relabeling. Write A=(A0,a), B=(B0;b), u=a[I], v=b[J]. Let X=C[:,J], Y=C[I,:], W=X Y in the relevant semiring. For integer multiplication the extra port cannot contribute to any marked entry, so u=0 or v=0. For Boolean multiplication either u=0 or v=0, or u=v=e_p for one marked p (row/column unit vector): the support of uv is contained in the marked diagonal. No other case is possible.

If W=C, width k is already feasible; append a zero port if needed. In what follows assume W≠C.

## 2. Ordinary binary factors: signed rank-one residual

In the case v=0, A0=X and Y=B0+ub. Thus
    Δ=C−XY=(a−Xu)b.
Since Δ≠0, b must be the indicator of exactly the columns where Δ is nonzero, and their Δ columns must be identical, say d. If this fails, this case is impossible. Define J* as those columns, and take u as the intersection of the corresponding marked-row columns of Y: u_p=1 iff Y_(p,j)=1 for every j∈J*. This is the componentwise maximum allowed u since B0=Y−ub must remain binary. Now set a=d+Xu.

For every row, a≤1 automatically: pick any j∈J*, then a=C[:,j]−X(Y[:,j]−u)≤C[:,j]. If any feasible choice u' exists, u'≤u and a≥d+Xu'≥0. Therefore a is binary if and only if this maximal choice works. Its marked entries are u because Δ[I,:]=0 and X[I,:]=I. The marked extra b[J] vanishes because Δ[:,J]=0. Thus the factors (X,a),(Y−ub;b) reconstruct C exactly. Applying the same test to C transpose handles u=0. This proves the entire integer model. In particular multiple residual columns of different nonzero magnitudes already forbid the v=0 lane, even if their rational span is one-dimensional.

## 3. Boolean factors: one-sided lanes

Again consider v=0, so A0=X and Y=B0∨ub. Let J* be all columns where C differs from Boolean W, and set b to their indicator. There is no need to keep any extra support at unchanged columns: if a proposed factorization included them, remove those extra b entries and restore B0[:,j]=Y[:,j] there; the original target column is W[:,j]. Let a be the indicator of the intersection of the target-one row sets of columns J*. This is the maximal permitted extra column; its anchored part u=a[I] is exactly the common Y intersection. Adding a cannot create forbidden ones on J*.

Start B0=Y. For each j∈J*, erase exactly those entries B0_(p,j) with Y_(p,j)=1 for which some row i satisfies X_(i,p)=1 but C_(i,j)=0. Every such channel must be erased in any feasible factorization to avoid a forbidden zero; it is legal to erase only if u_p=1. Reject if that fails. Erasing any extra channels is unnecessary. The resulting B0 maximizes allowed coverage by original ports and a is maximal, so if their product misses a required one no other feasible choice can recover it. Otherwise the constructed product realizes C. All entries are binary; Y=B0∨ub and b[J]=0 because the marked columns of W agree with C. Repeat on the transpose for the other one-sided lane.

## 4. Boolean duplicate-anchor lane: exact parity graph

Fix the candidate p for which u=v=e_p. Every other port is now forced by X and Y. Let R={i:X_(i,p)=1}, S={j:Y_(p,j)=1}; let W0 be the product formed by the k−1 forced ports (omit p). Reject if W0 has any forbidden one, or if any target one outside R×S has no W0 coverage.

The original p and extra port now split the single rectangle R×S. Each row of R chooses a nonempty subset of the two port labels, and each column of S chooses a nonempty subset. Their common labels determine rectangle reachability. Every row or column incident to a forbidden zero in R×S is forced to be a singleton: a two-label choice would intersect every possible nonempty choice across the zero. Unconstrained rows and columns may all take both labels, because no forbidden zero touches them. The marked p row and column are in this latter group and can take both labels, as required by the duplicate pivot.

On constrained row and column vertices the following pairwise parity rules are necessary and sufficient:
- C_ij=0 forces opposite singleton labels;
- C_ij=1 and W0_ij=0 forces equal singleton labels;
- C_ij=1 and W0_ij=1 is unrestricted.

These conditions are a signed bipartite graph. Solve by propagating XOR along connected components and rejecting an inconsistent parity cycle. Every consistent assignment gives the two physical rectangles, with unconstrained positions given both labels. This proves the duplicate-anchor test and completeness of the Boolean algorithm.

The algorithm uses polynomially many matrix-entry and graph operations (at most k duplicate-p lanes, each with at most mn pair constraints, plus the two one-sided lanes). It works for rectangular targets as well as squares, with any marked identity. It does not decide factorization when the identity anchor is not supplied or when the desired width exceeds k+1.

## 5. Exact finite control and scope

Exhaust every 4×4 target with a fixed leading identity of widths k=1,2,3. Independently enumerate every pair of normalized physical factors of width k+1 with binary entries, keeping only valid binary outputs with the required identity; normalization is exhaustive by the preceding port selection proof. Compare the two constructive algorithms with the actual factorized image.

| k | binary targets | ordinary factorable | Boolean factorable | normalized factor pairs before filtering |
|---|---:|---:|---:|---:|
| 1 | 32768 | 2876 | 4010 | 16384 |
| 2 | 4096 | 2304 | 2756 | 65536 |
| 3 | 128 | 128 | 128 | 16384 |

All 73,984 target/model decisions agree. In particular the Boolean duplicate-anchor graph genuinely introduces a different possibility from ordinary exact route accounting. The count is for fixed marked target boards, not tournament classes or a Hamiltonian path count census. The result sharpens the seam-first inverse-design principle at one-extra-width, where the surviving ambiguity is either a signed residual or exactly an XOR-labeled bipartite graph.
