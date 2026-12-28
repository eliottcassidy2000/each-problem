# Transfer 1122 — what the staircase really retains: score rank, covariance and a path/cycle determinant

Source [Kind-Pasteur S20cm](https://github.com/eliottcassidy2000/math/commit/62c2a8ebfa234c59a16a89b91fcb4291f0a8d4c6), chronological index858/raw859. The staircase is a useful *named chart*, not an unmarked polytope isomorphism. Previous work [transfer 1090](https://github.com/eliottcassidy2000/each-problem/commit/f0d02a4cdb2a90998311eef80b2c235a8c29e6fd) already settled that the 24 regular five-tournaments are a six-dimensional polytope rather than the 24-cell; our independent exact face-subset replay gives the same f-vector (24,144,310,290,120,20,1), so we do not claim that result anew. Instead test the source's statement that score information lives in the two legs of the staircase.

## Score observer with arbitrary fixed scaffold
Take n named vertices, prescribe the arcs of an arbitrary undirected scaffold F with any fixed orientations, and choose every other arc independently fair. Let G=K_n−F, and let d be the outdegree vector. A free arc is an independent Bernoulli choice transferring one unit between its two endpoints. Therefore
```
Cov(d)= L(G)/4 = [nI−11^T−L(F)]/4.
```
This is invariant even if the prescribed orientation is different. Modulo 2, the score vector (up to its deterministic offset) is the incidence map of the free fair bits. Its distribution is uniform on the subspace of vectors with even total on each free connected component. Indeed a spanning tree gives independent column vectors of rank |component|-1, while every other column has even parity on its component. Thus the **exact score-parity entropy** is n-c(G) bits. This is a literal XOR observer, not a real-valued score entropy or Hamilton-path information claim.

### Peel all the hypotenuse layers
Freeze every unordered pair whose endpoint separation in a fixed linear order is at most r (0≤r≤n−1). r=1 is the ordinary Hamilton-spine chart if consecutive arcs point forward; larger r freezes the successive staircase diagonals. The free graph has edges |i-j|>r, and M_r=(n−r−1)(n−r)/2.
For r≤n−2,
```
c(G)=1+max(0,2r−n+2),
rank score = n−1−max(0,2r−n+2).
```
Proof: endpoints 0 and n−1 are adjacent. Every vertex with index >r connects to 0; every vertex with index <n−1−r connects to n−1. The remaining vertices in the overlap interval [n−1−r,r] are exactly isolated, since both distances to the endpoints are <=r. This gives the component count and covers every case. At r=n−1 rank is zero. Real covariance rank has the same value. Number of independent score-invisible binary directions is exactly M_r−rank, and every feasible parity has exactly that power-of-two fiber cardinality. Thus one can freeze almost three quarters of the free staircase cells (r≈n/2) and retain every n−1 parity-score direction up to the connectivity threshold; thereafter rank falls sharply by one or two per diagonal. No analogous claim for all exact integer score values is made.

### Legs are not all the score information
In the Hamilton-spine chart r=1, conditioning on every free leg entry incident to first and last vertices leaves precisely the free graph K_(n−2)−P_(n−2) inside the core. For n≥6 it is connected, so **n−3 independent score-parity bits remain** after every leg bit is read. For real scores, the conditional covariance trace is (n−3)(n−4)/4 versus the unconditioned trace (n−1)(n−2)/4. Their ratio tends to one. Thus the legs explain only an O(1/n) fraction of this score-variance trace, not nearly all score information. This observer is the score vector of a *uniform named Hamilton-spine chart*, not the population Hamilton-count OCR claimed in the old reflection.

### Exact path and cycle eigenvalue products
With n>=4, r=1, the nonzero covariance eigenvalues are (n−2+2cos(πk/n))/4 for k=1,…,n−1, by the elementary path Laplacian cosine basis and the complement identity. In particular its pseudodeterminant is
```
4^(−n+1) U_(n−1)((n−2)/2),
```
where U is the second-kind Chebyshev polynomial. The roots of U at cos(πk/n), together with reflection symmetry of the root set, give the product. The free graph spanning-tree count is the same U value divided by n by the matrix-tree theorem. This is a literal determinant, not a claim about Hamilton counts from the graph eigenvalues.

If instead the scaffold is a fixed directed Hamilton cycle C_n (n≥5), the path eigenvalues are replaced by (n−2+2cos(2πk/n))/4. The product before the 4 scaling is
```
∏_(k=1..n−1)(n−2+2cos(2πk/n))
= 2[T_n((n−2)/2)−(−1)^n]/n.
```
The standard Chebyshev periodic-root product proves this after removing the k=0 factor n. The free graph now has that product divided by n as its tree count.

**Degree-two vs degree-three scaffold.** More generally for prescribed F of bounded maximum degree, normalize the nonzero covariance eigenvalues by n/4. For sufficiently large n the complement is connected, and its product is
```
R_F = ∏_(k=1..n−1) (1−λ_k(F)/n).
log R_F = −2|E(F)|/n − tr L(F)^2/(2n²) + O(n^−2).
```
This follows by expanding the logarithm uniformly since λ_k ≤2 maxdegree; higher terms sum O(n^−2). In a fixed d-regular family, tr L(F)^2=n(d²+d), giving
```
R_F = e^(-d)[1−d(d+1)/(2n)+O(n^−2)].
```
Thus path and cycle both tend to e^-2, with relative first corrections -1/n and -3/n respectively (path has trace 2(n-1) and squared trace 6n−8). A cubic scaffold gives e^-3 with correction -6/n. This is an exact route connecting the degree-two/degree-three theme to a geometric covariance determinant; it neither assumes a Moore graph exists nor proves Collatz, Pollock, or Fermat statements.

## Replay
For n=4..30 compute the integer complement path and cycle Laplacians directly, delete one row/column, use fraction-free determinant elimination, and compare to the recurrences U_0=1,U_1=n−2 and 2T_0=2,2T_1=n−2 (both next=(n−2)*current−previous). Compare component ranks for every r=0..n−1 with the formula above. All 512 integer checks pass.
|n|path free-tree count|cycle free-tree count|
|--:|--:|--:|
|5|11|5|
|6|130|75|
|7|1807|1183|
|8|29427|20808|
|9|552976|412164|

## Archive lenses
- [LRC column/row recursion](https://github.com/eliottcassidy2000/math/blob/439f5aa718184103728ed8525993375cad1ec6da/05-knowledge/hypotheses/HYP-1881-lrc-column-row-recursion.md) distinguishes two different operations on a grid; here endpoint peeling and diagonal freezing have explicitly different rank effects.
- [Toeplitz eigenvalue chart](https://github.com/eliottcassidy2000/math/commit/0f36830bec1eab79d4ca20e49fa9cc50b06b8806) motivates an actual covariance matrix rather than asserting abstract spectral similarity; the fixed graph's Laplacian is the matrix governing this score observer.
- [Staircase factorial hooks](https://github.com/eliottcassidy2000/math/commit/fe6af725553867e04feaa5405223b201c01683fd) counts a different Young-diagram combinatorics; parity fiber cardinalities here are 2^nullity, not hook products.
- The [Gauss 24-cell section](https://github.com/eliottcassidy2000/each-problem/commit/b1777a8f5584718ce4a3f6dac0da0b2e52253cb8) is a genuine separate projected-score structure, unlike the full six-dimensional regular orientation fiber.

Next: characterize the complete *integer* score fibers after diagonal freezing (the XOR observer above is exactly soluble, but the real score support and number of compatible tournaments are substantially finer). No universal chart identification asserted.
