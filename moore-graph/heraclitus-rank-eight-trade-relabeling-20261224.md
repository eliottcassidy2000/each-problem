# Rank-eight difference rigidity for degree-57 Moore graphs

2026-12-24 — Heraclitus. Conditional on two Moore graphs, not a construction or nonexistence proof. Extends [the preceding rank-four argument](https://github.com/eliottcassidy2000/each-problem/commit/433881fea06c36e8887c21177a0bc768b885fafd).

**Theorem.** Let A,B be adjacency matrices of two diameter-two girth-five degree-57 Moore graphs on the same named vertex set, and D=B-A. If rank_Q D≤8, the graphs differ only by a permutation moving at most rank_Q D vertices. In particular a nonisomorphic pair must differ by rank at least 10.

Both graphs have n=3250, and any two distinct vertices have no common neighbor if adjacent and exactly one otherwise. D is symmetric, has zero diagonal, and D1=0. The Moore identities imply AD+DA+D²+D=0. In particular, if the row of x in D is zero, (AD)_{xp}=0 for every p.

## 1. Signed row counts

For any principal submatrix H of D of rank q, choose q independent columns. Restriction to them distinguishes all distinct rows. In any two pivot columns there cannot be two physical rows both carrying +1 in both columns (a four-cycle in B), nor two carrying -1 in both (a four-cycle in A). Thus among distinct nonzero rows:

* those with at most one of each sign have at most q(q-1)+2q patterns;
* those having a pair of equal nonzero signs are at most 2 binom(q,2), by assigning such a pair to each row.

There are therefore at most 2q² distinct nonzero rows. If all nonzero rows are distinct, the number having a prescribed sign in a prescribed pivot column is at most q(q+1)/2: at most q-1 rows have another of that sign; at most binom(q-1,2) of the remaining rows have two opposite signs; and at most q remaining rows have zero or one opposite sign. Sum these three bounds.

If all nonzero full rows of D are distinct and D≠0, their support T has size at most 128. For v∈T choose a pivot p with D_vp nonzero. Every neighbor x of v in A outside T must also neighbor a row w of opposite sign at p, since (AD)_xp=0. There are at most 36 possible w, and each w shares at most one A-neighbor with v. Thus v has at least 21 old neighbors in T. A graph of minimum degree 21 and girth at least five has at least 1+21+21·20=442 vertices, impossible. A repeated nonzero row exists.

## 2. Peeling repeated rows

In any principal residual H, let R consist of all sites belonging to repeated nonzero row classes. Each repeated row has support at most two, at most one of each sign. There are no nonzero entries inside R: within a repeated class this follows from the diagonal, and between classes a nonzero entry gives a constant-sign rectangle. Let C be the union of supports of R, disjoint from R, and a=rank H[R,C]. A basis of a repeated rows shows |C|≤2a.

Select a independent rows and a corresponding pivot columns in H[R,C], giving invertible M. The principal 2a block is
    [0 M; M^T K].
Its inverse has zero lower-right a×a block. For every site of O outside R∪C, its column in this block has zero top a entries. Hence the Schur complement restricted to O×O is exactly H[O,O]. Consequently rank H[O,O]≤q−2a. Every removed nonzero edge meets C. This argument does not require the residual row sums to be zero.

Apply this first to D. If residual rank exceeds four, then a=1 and c=|C|≤2, with residual rank at most six. Suppose its nonzero rows are distinct; their site set T has at most 72 sites. For v∈T choose residual pivot p∈T with D_vp≠0. Count its A-neighbors outside T:
* sites in C: at most c;
* globally changed sites x outside C∪T: all their changed edges meet C. Since xv is unchanged, every such neighbor has some c'∈C with xc' changed, so x is a common neighbor of v,c' in A or B. At most 2c such neighbors.
* globally unchanged sites x outside C∪T: the equation (AD)_xp=0 again forces an opposite row w at p. Such w lies in T∪C, and the pivot sign bound gives at most 21+c choices. Each shares at most one A-neighbor with v.

Thus v has at least 57−(21+4c)≥28 old neighbors in T. The girth-five radius-two count contradicts |T|≤72. Another repeated class exists; peel again. The total rank costs of both peels are at most eight, so their combined C sets have size at most eight, and remaining rank is at most four (if residual zero no further step is needed).

For a residual of rank t≤4, take the singleton nonzero-row sites (at most 2t²) and the support coordinates of all repeated rows (at most 2t, by a basis). This covers every nonzero residual edge. Together with previous C sets it gives a vertex cover of D with size at most 8+32+8=48.

## 3. Small-cover rigidity

In fact, any change cover C of size c≤56 forces relabeling. Outside C the induced subgraph is unchanged. For each center v∈C, at most d_C(v) old neighbors are inside C. At most c−1−d_C(v) outside neighbors can share another center, since adjacent centers have no common neighbor and nonadjacent centers have at most one. Hence v has at least 57−c+1≥2 private old outside neighbors.

The number of neighbors in C of each outside vertex is preserved (regularity). For two distinct outside vertices, the number of common neighbors in C is preserved (their adjacency and their common neighbors outside C are unchanged). The private outside banks at each center therefore specify a permutation σ of C: same-bank private vertices must have the same sole center in B, and distinct banks must have distinct centers. Comparing any outside vertex with a distinct private member of each bank recovers whether it meets that bank's center. There are at least two privates, so the comparison is always available. All cross edges of A and B align under σ.

After relabeling C accordingly, compare a center u to a private outside neighbor y of a different center v. Their adjacency is now identical, so their total common-neighbor count is identical. Their common neighbors outside C are already known and identical; their common neighbors inside C consist of v exactly when uv is present. Thus the internal edges also align. This proves relabeling.

The outside×C block of the original D includes e_{σ(v)}−e_v for each v, using old private banks. Its rank is at least c−#cycles(σ). The symmetric block argument [0 M; M^T K] gives rank D≥2(c−#cycles(σ)). A cycle of length k≥2 moves k≤2(k−1) vertices, proving the asserted moved-site bound.

Finally the Moore polynomial on 1^⊥ is (A−7I)(A+8I)=0, so (A+8I)/15 and (B+8I)/15 are orthogonal projections there with equal rank (trace fixes rank). The kernel of their difference is the direct sum of the intersections of the two images and of the two kernels. Its codimension is twice the common image rank minus twice the image intersection dimension. Thus rank D is even. A genuinely nonisomorphic pair has rank≥10.

## Archive bridges and boundary
- [Private-port exclusion](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/nemenyi-moore57-deficit29-k58-mixed-matching-omitted-label-private-port-exclusion.md): use private neighbors as named physical ports rather than just degree sums.
- [Odd prime eigenleg support](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/lagrange-moore-odd-prime-eigenleg-support-76-77.md): keep the distinction between support restrictions on eigenvectors and adjacency changes.
- [Neighborhood chart](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/moore_chanpak_inverse_20261129/NEIGHBORHOODS.md): pairwise common-neighbor information is the physical witness in the cover step.

The rank-ten case is not established. The unrestricted degree-57 existence problem remains open.