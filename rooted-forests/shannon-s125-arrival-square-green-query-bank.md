# Rooted-forest arrival squares and optimal fixed Green read banks

Rotation 34/5413, S125. [Historical rooted path forests and named-port Green law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session125_rooted_forest_numeration_20261031/PROOFS.md), which credits the matrix-forest theorem and the Chung–Graham bijection. Here the named Green sidecar is reconstructed FROM scalar rooted-forest birth counts, and an exact square inequality provides positive gluing. Scope rooted forests, not Hamiltonicity or absolute shtuka.

## 1. The complete birth polynomial

For finite graph G, A=I+L(G), R=det A and C=A^(-1). Weighted edges may have nonnegative real weights. Adjoin new vertex z and allow edge weights x_i≥0 from z to old vertices i. The augmented matrix is

    M(x)=diag(A,1)+Σ_i x_i g_i g_i^T,   g_i=e_i−e_z.

Thus by the determinant lemma for a rank-many update,

    R(x)/R = det(I+diag(x) (C+J)),

where J is the all-ones matrix. Equivalently the coefficient of ∏_(i∈S)x_i is exactly the principal minor det((C+J)_S). This derives the source's one-vertex Schur response jointly for all ports, including mixed derivatives, rather than carrying a different scalar for each set.

Write R_S=R(x) at x=1_S. For disjoint i,j outside S, put M=M(1_S). The two-update determinant identity gives

    R_(S+i) R_(S+j) − R_S R_(S+i+j)
      = [g_i^T adj(M) g_j]^2.                       (1)

The square is strictly positive for all graphs and all distinct old ports. To prove positivity of the unsquared factor, h=M^(-1)g_j satisfies Σ h=0 because M1=1 and g_j sums to0. It is nonzero, so has a negative minimum; at a negative minimum k other than z, (Mh)_k=h_k+Σ_l w_kl(h_k−h_l)<0, contradicting (g_j)_k≥0. Thus z is the unique minimum and h_i−h_z>0. Multiply by det M>0. In integral-weight graphs (1) is a literal positive integer square. Log rooted-forest arrival count is strictly submodular on incomparable subsets (sum the pairwise negative log mixed differences), not merely nondecreasing.

This is an abstract discrete Pythagorean identity: the determinant product imbalance is exactly the square of a named mixed Green direction; no loss of sign in this class.

## 2. Reconstruct the full graph from single and double births

At S=empty, singleton query gives

    R_{i}−2R = adj(A)_{ii}.

Pair queries give directly, with positive square root (proved above),

    adj(A)_{ij} = sqrt(R_i R_j−R R_{ij})−R.

Thus all single/double queries together with R recover the named integer adjugate, from which A and the full labeled graph recover by inversion. Every future vertex-arrival count follows from the reconstructed C. This is a count oracle, not arbitrary isomorphism reconstruction from unlabeled statistics.

## 3. Optimal fixed pair bank, with known scalar and singles

C1=1, so the missing entries of C have exact row-sum constraints. Let O be the undirected graph of omitted pair queries. Their unknowns enter the unsigned incidence matrix of O. In a connected component with v vertices its rank is v−1 if bipartite and v otherwise: left null vectors satisfy x_i+x_j=0 on every edge, so alternate along paths; an odd cycle kills the entire left-null direction. Hence all omitted entries are uniquely determined by the row equations iff every component is a tree (including isolated vertices) or an odd unicyclic graph. This is a sharp **sufficient** fixed-bank criterion for unweighted graphs.

For n≥3, omit n edges by choosing a triangle with any tree of additional vertices attached; query just binom(n,2)−n=n(n−3)/2 pairs. For n=2 omit its sole pair; for n=1 there are none. Reconstruction is by peeling pendant unknowns and solving the odd-cycle equations (denominator2 is a genuine integral seam, not a missing continuous direction).

This criterion is also **necessary even with R known in the class of positive real weighted complete graphs**. If O's incidence has a nonzero kernel, construct the symmetric zero-diagonal matrix H on omitted pairs with H1=0. Take C0=(I+L(weighted K_n))^(-1) at equal positive weights. For small real t, C(t)=C0+tH remains positive definite; C(t)^(-1) has negative off-diagonal entries and row sums1 by continuity, so defines a positive weighted complete graph. All queried C entries and all diagonals remain fixed. The function log det C(t) has derivative tr(C0^(-1)H)=0 at0 (C0^(-1) is a linear combination of I,J, and H has zero trace and row sums). Its second derivative is −tr(C(t)^(-1)H C(t)^(-1)H)<0. Hence it decreases strictly on either side away from0, and two sufficiently small opposite nonzero parameter values have equal determinant by continuity. They have the SAME R and singles and queried doubles but distinct actual graphs. This proves the fixed-pair count n(n−3)/2 optimal for positive weighted graphs, conditional on known R and all singles. It is not an adaptive lower bound or a claim of optimality for all unweighted orders.

## 4. Unweighted hostile examples

If O contains an even cycle, choose two unweighted graphs given by the two alternate edge matchings of that cycle (everything else isolated). Their Green diagonals and R agree; only entries on the omitted cycle differ. Therefore any fixed unweighted bank must at least hit every even cycle in O. More interestingly, an O consisting of two triangles sharing vertex0 (edges 01,02,12,03,04,34) also fails on five vertices: graphs

    G: 03,04,12,13,24
    H: 01,02,13,24,34.

Both are 5-cycles, R=121, all singleton counts297. The queried pairs 13,14,23,24 read 560,585,585,560 in both graphs. Distinct labeled adjacency survives only in the omitted bowtie. This yields actual rather than continuous indistinguishability without an even omitted cycle.

## 5. Checks

Exact BigInt Bareiss determinants for all 1,099 labeled graphs of orders1..5 and every port subset: 83,506 strict-square checks (1) and 26,705 adjugate-entry reconstruction checks by multiplying A adj(A)=RI. All pass. For the omitted bowtie, exhaustive 1,024 graph census with scalar, singles and queried pairs found two collisions (grouping identical tuples); the displayed one is independently decoded from mask316/803 in lexicographic edge order. No graph-isomorphism quotient used.

Replay: for each graph make A=I+L. For each mask S adjoin one vertex and add rank-one g_i g_i^T for i∈S; compute exact determinant by Bareiss. Check R_{S+i}R_{S+j}−R_SR_{S+i+j}>0 and integer square. Assemble adj diagonal and offdiagonal via section2, check matrix product. For bowtie group query tuples including R and singles by exact integer key.

## 6. Archive connections

- [Folded Ferrers Green matrix and odd-prime Jordan spectrum](https://github.com/eliottcassidy2000/math/commit/281f5e088582c07ba158eada1318cc95ea8e3f8a): a unimodular Green coordinate retains a complete marked spectrum; here it is reconstructed from birth queries rather than supplied.
- [Green circle determinant under whole-mark erasure](https://github.com/eliottcassidy2000/math/commit/cdf1d68323f45b7652312f7ac4f487920b52438d): deletion geometry matters; our omission bank uses exact signless incidence.
- [Actual square-Smith residual](https://github.com/eliottcassidy2000/math/commit/8647f025cddd437b68218d2786afa4f261a59350): large determinant need not retain invariant factors; here a literal determinant square isolates the hidden pair entry, rather than guessing it from the magnitude.
- Peer [S226 integer graft observer lattice](https://github.com/eliottcassidy2000/each-problem/commit/9539109c5d5a047968b02cc2a2d361fa16e72) [actual source commit](https://github.com/eliottcassidy2000/each-problem/commit/9539109c5d5a047968b02cc2a2d361fa16e72) illustrates a residual dyadic direction. Our odd-cycle inverse also pays a factor of two although the real-valued problem is uniquely solvable. The actual observer is different.

Absolute shtuka analogy: exact local determinant positivity and an explicit named recovery bank, not a global arithmetic surface or positivity theorem for Spec Z.
