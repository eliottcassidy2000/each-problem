# S20cc: actual n−2 descent of the complement-tournament quotient

2026-12-24, chronological pass 47 (reconciled index 848/raw849). Actual source [S20cc, The Deep Symmetry](https://github.com/eliottcassidy2000/math/commit/5a198167823769c873d27c3e2614a80a13e42f43) proposes a two-level/projective descent from small merged counts. There is an exact *probabilistic* descent and full singular spectrum, not a graph identity or a Cayley–Dickson algebra construction.

Let C_n be the function space of labeled-n tournament observables invariant under S_n and under total reversal. Equip it with uniform labeled measure (not uniform on isomorphism classes). Let B_n be the resulting dimension, the number of complement-merged classes; set B_0=1. For 0≤m≤n define U_{n,m}:C_m→C_n by averaging the observable over uniformly chosen m-subsets, relabeling in any order (invariance removes the choice). The adjoint D_{m,n} sends an observable on n to its mean under random fair additions of n−m vertices to a fixed m-board. This follows from the joint uniform labeled board and uniform retained subset. Both preserve complement symmetry.

## Exact edit/size intertwiner
Let P_j be uniform labeled single-arc flip, restricted to C_j. For m≥2,
    P_n U = U ((1−p)I+pP_m), p=binom(m,2)/binom(n,2).
Indeed a random flipped arc is inside the retained subset with probability p, and then is uniform amongst its arcs. Otherwise the retained board is unchanged. In particular the unnormalized arc Laplacians L_j=binom(j,2)(I−P_j) satisfy L_n U=U L_m. This is the exact descendant dynamics, rather than identification of the simple unweighted merged graph. Also U_{n,l}=U_{n,m}U_{m,l} for l≤m≤n by sampling nested subsets.

## Exact singular values and multiplicities
In the labeled Walsh basis, monomials χ_E(x)=product over the unoriented edge support E of the arc signs. Vertex relabelings act by signed permutations of these monomials; reversal acts by (−1)^|E|. Each orbit of an ordinary graph H (without isolates, on v active vertices) contributes a one-dimensional invariant line iff the action of every stabilizing permutation on its signed monomial is +1. Complement requires |E(H)| even. Otherwise it contributes zero. This criterion depends only on H, not on the total number n≥v: adding isolates extends stabilizers by permutations fixing the support. The same argument includes the constant empty support v=0.

Choose consistent signs on an admissible orbit. Its orthonormal invariant basis vector is the signed orbit sum divided by sqrt(N_H(n)), where N_H(n)=(n)_v/|Aut H|. The probability a uniform m-subset contains each fixed v-site support is (m)_v/(n)_v. Counting labels yields
    U_{n,m} F_H^m = sqrt((m)_v/(n)_v) F_H^n.
Indeed the coefficient in the orbit sum averages over precisely that support-inclusion event, and the normalization changes by sqrt(N_H(n)/N_H(m)). Thus U D on C_n has eigenvalue (m)_v/(n)_v on every admissible H with v≤m, and zero on v>m. The dimension multiplicities for v≥1 are exactly B_v−B_(v−1), since all invariant support orbits with smaller active vertex count are inherited unchanged. The v=0 eigenvalue is one, multiplicity one. Therefore
    spec(U D) = {1, ((m)_v/(n)_v) repeated B_v−B_(v−1), v=1..m, 0 repeated B_n−B_m}.
Rank U=B_m; U is injective. Strongest nonconstant mode is the two-edge wedge on three sites (its signed orbit survives because its two outward edges are exchanged without reversal); no nonconstant even support can have fewer than three sites. Hence for m≥3, n>m the exact spectral gap of down-up resampling is 1−(m)_3/(n)_3. For m=n−2 the nonconstant multiplier is (n−3)(n−4)/(n(n−1)), gap (6n−12)/(n(n−1)) (for n≥5). This provides a quantitative sense of a two-level descent, but not a fixed dimension reduction.

The normalized conditional expectation model keeps all low-order edge harmonics but damps by number of participating vertices, not number of arcs. Compare [previous signed quotient tree factor](https://github.com/eliottcassidy2000/each-problem/commit/775c7bc9976d42a342ed47eb83f2e888d9f398c4), which concerns SIMPLE unweighted class adjacency. The old K3 is an undirected complete graph: it is the underlying graph of a tournament, not an oriented 3-cycle furnished by the quotient.

## Exact finite replay
Enumerated labeled masks under adjacent vertex transpositions and total complement. Each generator permutes unordered pairs with sign flips for coordinate reversals. For every merged representative, counted induced m-subsets into merged classes and weighted by actual orbit sizes. Verified all entries of A_n K = K A_m+(binom(n,2)−binom(m,2))K, where A_j counts all single-arc transitions including loops/multiplicity and K is raw deletion-subset count matrix. The exact trace of down-up in uniform-labeled measure is Σ_(i,j) π_n(i) K_ij²/[π_m(j) binom(n,m)²]; verified against spectral multiplicities by rational arithmetic.
|n|m|B_n|trace|intertwiner entries checked|
|---:|---:|---:|---:|---:|
|3|1|2|1/1|2|
|4|2|3|1/1|3|
|5|3|10|11/10|20|
|6|4|34|19/15|102|
At n7→5 the source/census values B7=272,B5=10 imply a 262-dimensional invisible sector, and the nonzero multiplicities at v=0,3,4,5 are 1,1,1,7. This is actual mathematical descent as a conditional expectation with precisely priced information loss, not a literal tournament-valued meta-graph or a proof of Chan–Pak.

Three source analogies: [weighted antipodal spectrum](https://github.com/eliottcassidy2000/math/blob/06baf344cbc2de14e9af24fc895bc69c86621211/01-canon/theorems/THM-584-complement-is-antipodal-map-level-parity-spectrum.md), [invariant support oscillator](https://github.com/eliottcassidy2000/math/blob/3a45bfc3c041fafcdb270bdc8c2b2241bc5602b9/research/weil-crypto-014-tournament-chirality-extremal-score-seam.md), [Walsh variance ear cuts](https://github.com/eliottcassidy2000/math/blob/3a45bfc3c041fafcdb270bdc8c2b2241bc5602b9/01-canon/theorems/THM-4115-uniform-ear-cut-walsh-variance-and-sharp-growth-refinement.md). Keep their separate support and distribution hypotheses.
