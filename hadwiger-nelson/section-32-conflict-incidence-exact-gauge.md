# §32 surgery: exact conflict-incidence gauge

Source: [HN manuscript §32 pp168–175](https://github.com/openai/math/blob/a2bbc6fd79ca59f067fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf), complete personal text read, Fig.23 inspected. Token quotient topology uses bounded components and one-point compactification. The Conflict Rule identifies jump/centered arc disagreements, and the Post Rule cancels them on the 3-edge paths through erased centers. Exchanges distinguish witnesses by companion colors; monotonicity confines near-low witnesses to erased partner pods. The spindle tests lift marked vertex bounds to full shapes; Reach proves the all-position near distance bound using the double-root partnership obstruction. The post topology then retains closedness/properness. No new physical cover construction claimed.

## Incidence factorization and complete ambiguity

Restrict to a finite bank of firm tokens of two distinct colors A,B, with known pre- or post-edges forming a bipartite graph G without isolated vertices. On each color let N_A,N_B be symmetric F2 near-comparison matrices; diagonals are 1. Let N=diag(N_A,N_B), and D be its unoriented vertex-edge incidence matrix over F2. The full marked edge conflict matrix is exactly

K=D^T N D.

For any chain substitution matrix P, conflict transport is P^T K P, depending only on DP, not the internal path choices. This extends the source's parity path calculation to arbitrary finite chains. Closed cycles of the lifted bank lie in ker D and are invisible.

Suppose all K entries are known and two candidate pairs of near matrices give the same K. Let Δ be their difference. For every connected component C, the columns of D_C span the entire even-sum subspace on its vertices. For any same-color u,v∈C and w in that color in another component C', choose z of opposite color in C'. Both u+v and w+z lie in incidence spans, so

0=(u+v)^T Δ(w+z)=Δ(u,w)+Δ(v,w).

Thus Δ is constant on rows in each color-component class. Interchanging the two arguments gives constant columns as well. For any pair of components C,C', compare one edge of each; equality of K forces the resulting A-constant and B-constant to agree. Consequently the ENTIRE kernel consists precisely of one shared bit δ_(C,C') for each unordered component pair, placed in both same-color rectangular blocks. Conversely these constants trivially cancel in every edge comparison. Shared known diagonals force δ_(C,C)=0. Hence with g connected components the exact affine ambiguity dimension is binom(g,2) (each block nonempty by the no-isolates assumption). In particular a connected two-color edge bank determines all its within-color comparisons exactly from K, with fixed self bits. For several components, one named same-color comparison per component pair is both sufficient and necessary in this unconstrained linear model.

This is an exact F2 observability statement rather than a geometric converse: arbitrary assignments of the remaining bits need not satisfy physical distances, and actual wheel spokes have additional marked constraints. For the actual §32 finite firm comparison restriction it pinpoints the only potential algebraic loss due to component separation. The same proof applies to virtual edges as long as their endpoints and conflict values are retained.
