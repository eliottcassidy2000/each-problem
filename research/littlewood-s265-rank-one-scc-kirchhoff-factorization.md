# S265: exact spanning-tree and resistance factorization of the SCC shadow

Pass171/5413, 2026-12-24. Sources [S265 weighted SCC reconstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session265_converse_dyadic_20261111/shadows/PROOF.md) and [electrical-network transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session265_converse_dyadic_20261111/geometry/PROOF.md). The source gives rank-one intercomponent conductances and global lower/upper estimates. We give an exact determinant and effective-resistance decomposition, including an explicit spanning-tree seam-use observer. The weighted graph is the literal Hamilton-path shadow; its spanning trees are not the tournament's Hamiltonian paths.

## 1. General rank-one tree connection theorem

Let connected weighted graphs G_i with Laplacians L_i on disjoint blocks be connected by a tree of seams. Each tree edge i--j has total conductance alpha_ij>0 and rank-one cross conductances alpha_ij u_ij u_ji^t, with u_ij,u_ji probability columns on their respective blocks. Define

    V(u)=diag(u)−u u^t,
    L_i^+ = L_i + sum_(j incident to i) alpha_ij V(u_ij).

Here the superscript + is a label for the augmented Laplacian, not a pseudoinverse; write pinv(L_i^+) below for the Moore–Penrose inverse. V(u) is positive semidefinite and itself a complete weighted graph Laplacian (edge conductances u_a u_b). A singleton block has zero Laplacian and its tree cofactor is the empty determinant1.

**Theorem.** The global weighted spanning-tree count is exactly

    tau(global) = (product over seams alpha_ij) * product_i tau(L_i^+).

Proof by quadratic form. For potentials x_i on the blocks, each seam contributes

    alpha_ij sum_(a,b) u_ij(a)u_ji(b)(x_i(a)−x_j(b))²
      = alpha_ij [x_i^t V(u_ij)x_i + x_j^t V(u_ji)x_j
                   +(u_ij^t x_i−u_ji^t x_j)²].

Choose a reference vertex in every block; write x_i=t_i 1+z_i with reference coordinate z_i=0. Ground one reference in the root block, so t_root=0. In the remaining variables replace block constants t_i by the oriented seam differences d_ij=u_ij^t x_i−u_ji^t x_j, leaving all internal z_i fixed. Because the seams form a tree, the reduced incidence matrix of the tree in these constants is square with determinant +1 or −1. The entire variable change thus has determinant of absolute value1. The grounded quadratic form becomes a direct sum of the internal grounded forms of L_i^+ and the scalar terms alpha_ij d_ij². The matrix-tree cofactor identity now yields the exact product. No approximate independence of spanning trees is assumed. A connected block need not have a Hamilton path for this general network statement.

## 2. Exact effective resistance and seam memory

Effective resistance between vertices in one block i is precisely

    (delta_a−delta_b)^t pinv(L_i^+) (delta_a−delta_b).

For vertices a in i and b in j, let i=i0,i1,...,i_l=j be the unique tree route. The resistance is

    sum_(seams on route) 1/alpha
    + R_i(delta_a−u_(i0,i1))
    + sum_(intermediate blocks k) R_k(u_(k,previous)−u_(k,next))
    + R_j(u_(j,previous)−delta_b),

where R_k(c)=c^t pinv(L_k^+) c for zero-sum contrast c. Proof: express x_a−x_b as the telescoping sum of the oriented d differences and the corresponding within-block contrasts. These are precisely independent quadratic coordinates in the determinant proof. The resistance is the dual squared norm of this linear functional on the grounded energy space; a direct-sum inverse adds the scalar and internal terms exactly. The pseudoinverse quadratic equals the grounded cofactor inverse for zero-sum contrasts, regardless of the chosen reference.

The off-route branches affect the within-block augmented matrices, but do not occur as seam terms on the route. This distinguishes exact coupling via named endpoint distributions from treating the seams as single cut edges.

For a weighted random spanning tree (probability proportional to its conductance product), the expected number of tree edges belonging to seam i--j is

    1 + alpha_ij tr(pinv(L_i^+) V(u_ij))
      + alpha_ij tr(pinv(L_j^+) V(u_ji)).

Indeed the logarithmic derivative of the tree generating polynomial with respect to alpha_ij is this expectation; differentiate the exact determinant product. The terms are nonnegative, strictly positive whenever the corresponding port probability has at least two positive coordinates because the connected block is positive definite on zero-sum vectors. Equivalently average the exact pair resistances with the seam conductance weights. Thus a rank-one connector can contribute MORE THAN ONE expected tree edge even though its total conductance is alpha and every original Hamilton path crosses an actual SCC seam once. This is an exact measurement of lost path-family structure, not a discrepancy in the rank-one theorem.

## 3. Apply to the actual tournament SCC chain

For tournament T with H Hamiltonian paths, write P=W/H for the normalized adjacency shadow, whose Laplacian is the average path Laplacian. Let the ordered SCCs be C_1,...,C_s, with local count H_i and normalized endpoint distributions

    a_i(v)=start_i(v)/H_i, e_i(v)=end_i(v)/H_i.

By the inherited S265 connectors, the internal normalized network is W_i/H_i, every consecutive seam is the rank-one e_i a_(i+1)^t of total weight1, and all other between-component conductances vanish. Hence the general network theorem gives

    L_i^+ = L_(W_i/H_i) + [i>1]V(a_i) + [i<s]V(e_i),
    tau(W) = H^(n−1) product_i tau(L_i^+).

All effective resistances of W are the route formula divided by H. For i<j this includes the strict unit-seam term (j−i)/H plus the endpoint and intermediate contrast energies. All local inputs are actual endpoint distributions of SCCs. The theorem strengthens the archived Jensen lower bound without equating tau and H. It is also a constructive rule for exact network composition that uses only the recovered SCC interface. No extra internal Hamilton-path correlations are needed for these particular electrical observables.

A cyclic-triangle SCC has normalized internal conductance2/3 on each pair, and both endpoint distributions uniform1/3. Each incident seam adds conductance1/9 to each internal pair. Therefore with t=0,1,2 incident seams,

    tau(L_C3^+) = 3((6+t)/9)^2 = (6+t)^2/27.

For an arbitrary ordinal chain composed solely of singleton SCCs and directed triangles, this gives the exact normalized tree multiplier by multiplying one such factor for each triangle. Examples: a lone C3 gives4/3; a triangle at a boundary adjacent to a singleton gives49/27; a triangle with a singleton on each side gives64/27; two ordinal triangles give(49/27)^2=2401/729 irrespective of inserting more singleton SCCs between them. Singletons have factor1. These are literal graph counts, not a formal spanning-tree estimate. The edge-sampling formula says two consecutive singleton SCCs give exactly one seam tree edge, but seams incident to a nontrivial SCC give a strictly larger expectation (strong-component Hamilton cycles guarantee every vertex can start and end a Hamilton path).

The network theorem also yields exact normalized tree-content invariance under permuting entire *interior* SCCs: each interior component receives both covariance corrections and its own determinant is unchanged. End blocks must retain their orientation-sensitive single covariance contribution. The individual shadow connectors and path endpoints do not become identical, so cycle-level reconstruction remains a separate problem.

## 4. Exact controls and scope

Independent literal enumeration of every Hamilton path on eight chosen ordinal tournament chains (triangles, a four-vertex strong mask4, and singletons) computed W, H, starts and ends. For each, exact Bareiss determinant verified the product formula after multiplying all normalized Laplacians by common denominator H². All147 vertex-pair resistances were independently checked by bordered-matrix exact determinants and rational route sums.

The normalized weighted-tree counts obtained for block sizes:
- [3] 4/3; [3,1] 49/27; [1,3,1] 64/27.
- [3,3] 2401/729; [3,1,1,3] 2401/729.
- [3,4] 81193/16875; [1,3,1,4] 106048/16875; [4,1,3] 81193/16875.

The action is exact over positive-real conductance parameters, not limited to this rational test set.

Three historical mechanisms: S265 rank-one adjacent SCC recovery, THM-4609 path-Laplacian transport, S257 weighted permutohedral block/refinement maps. The present proof explicitly changes potentials by named weighted boundary means, making the Schur complement a covariance correction rather than an arbitrary graph contraction. Weil's S42 inverse tree rule likewise recognizes joint electrical capacity on named merge nodes; our product is a different exact rank-one interface. This is a true structural use of the network shadow, not a solution of its inverse realization problem or of Chan–Pak.

Historical S265 also separately proves the nonexceptional odd-prime digit lift and the 3^a7^b case. Our immediately previous full-controller transfer extended these to 5,761 and all odd mixed moduli using synchronized orbit cardinality; credit that archived special-case lifting accurately.
