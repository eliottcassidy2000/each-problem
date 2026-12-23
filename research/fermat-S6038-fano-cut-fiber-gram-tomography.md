# S6038 — all-order Fano switch tomography and flatness

Source: [Fano square compression](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_fano_square_compression_20261118/README.md). Its K4 switching quotient has two constant-H fibers and six mixed ones. We generalize the hidden variance to every order, with an exact odd/even flatness criterion.

Let S be the directed skew sign matrix (S_ij=1 if i beats j, S_ji=−S_ij), G=SS^t. A cut switch with signs s∈{±1}^n changes S_ij to s_i S_ij s_j. Let C(s) count directed cyclic triangles. Then

C(s) = binom(n,3)/4 − (1/4) Σ_{i<j} G_ij s_i s_j
     = n(n²−1)/24 − ||S^t s||²/8.

For each triple i,j,k the indicator of a cycle is (1+xy+yz+zx)/4 where x,y,z are the three cyclically ordered signed arcs after switching. Each xy term is a negative row-product on the remaining pair; summing over all third vertices gives the first formula. Each diagonal of G is n−1, giving the second.

Uniform random switches (modulo global sign) therefore have E C = binom(n,3)/4, Var C = Σ_{i<j} G_ij²/16 by orthogonality of the pair characters. This is a complete quadratic Walsh spectrum, not merely an asymptotic random-tournament moment. It distinguishes information lost in the eight-state Fano quotient: the *function* on its gauge fiber retains a named Gram board.

### Parity and exact extremal criteria

Even n: variance is zero iff SS^t=(n−1)I, exactly a skew conference matrix. Thus the only constant-triangle Fano-style fibers are the conference ones.

Odd n: each offdiagonal G_ij is odd. Consequently Var C ≥ binom(n,2)/16. Equality iff (up to a switch) G=nI−11^t, equivalently S is a doubly regular tournament in sign-matrix convention. Proof: equality forces |G_ij|=1. Skew symmetry in odd order gives a nonzero kernel vector u. At a coordinate of maximal |u_i|, the kernel equation (n−1)u_i=−Σ_{j≠i} G_ij u_j saturates the triangle inequality. Hence all |u_j| are equal and G_ij=−sign(u_i)sign(u_j) for each pair by applying the same argument at every coordinate. The corresponding switched skew matrix has Gram nI−11^t and annihilates 1. Bordering by one vertex with all outgoing arcs gives a skew conference matrix of order n+1. Conversely deleting a row and its column from any skew conference gives equality. For odd n>1 this implies n≡3 mod4: regularity gives outdegree (n−1)/2 and the equal offdiagonal dot products give common-outneighbor count (n−3)/4. Equality exists when such a tournament exists, not asserted at all orders 3 mod4.

### A local reconstruction budget

Write C_A for C after switching precisely A from the reference orientation. For two distinct vertices,

C_{ij}−C_i−C_j+C_empty = −G_ij.

Read empty, all singleton and all pair cuts to recover G without a directed-arc read. Conversely G determines every switch response. The row-sum relation C_i−C_empty=½Σ_{j≠i}G_ij is a consistency check. The result recovers Gram, not necessarily S or isomorphism class. For n4, H=1+2C, so it is also literal Hamilton-count tomography. For larger n H includes higher odd-cycle packs and this does not extend by substituting H.

### Exact controls

Enumerated every sign matrix at orders 3–6; minimum Σ_{i<j}G_ij² and number of labeled boards attaining it are (3,8),(0,16),(18,640),(24,5120) respectively. Checked the identity and exact variance (multiply through by 16) on all 2^{n−1} cuts for the first min(256,2^binom(n,2)) boards per order: 12,832 switch cases. The odd-order5 equality bound 10 is therefore not attained, as implied above.

Cross-index: tetrahedral flag 4×6 vs 6×4; F8 Frobenius 1+3+3 vs affine switching class; square-sum 31→32 two-endpoint closure. The common transfer is keeping **named** local coordinates before quotienting. Compare Weil's [weighted metagraph Walsh gap](https://github.com/eliottcassidy2000/each-problem/commit/40f6c395ada641061ad4135b291af5c9b3e77e2a): his degree-two irreducible mode is global under relabeling; here restricting to a single cut fiber gives explicit degree-two coefficients. Compare Euclid's [S31 score-walk refinement](https://github.com/eliottcassidy2000/each-problem/commit/4ce5a7ed1fe0069afb2e9dbd97436d799fdcde82): named Gram is another fingerprint, but not a claimed complete fingerprint. The Chan–Pak spectrum and absolute-shtuka remain open.
