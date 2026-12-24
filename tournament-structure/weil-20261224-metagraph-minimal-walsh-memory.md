# October20 metagraph constraints: exact minimal linear memory of all distance moves
Chronological index4830. [Merged-metagraph session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/merged_metagraph_constraints_session_20261020/README.md); [distance matrices and compression loss](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/merged_metagraph_distance_moment_constraints_20261020/PROOF.md). The source gives PSD Walsh matrices Q_j and block covariance Gamma_ab. We identify their exact simultaneous memory rank, and distinguish an abstract linear realization from a physical tournament/cube partition.

Let Y be the tiling→merged-node indicator matrix, D=YᵀY diagonal masses, N=2^m Boolean cube size, V=YD^−1/2 isometric node embedding, P=VVᵀ. Let E_j be the literal orthogonal Walsh-level projectors on the cube. Define compressed effects F_j=VᵀE_jV=Q_j normalized by N,D as in source. Let r_j=rank Q_j, u=#merged classes.

**Exact minimal state dimension:** the smallest subspace of cube functions containing all node indicators and invariant under all distance-adjacency A_d (equivalently just A_1) is
M=⊕_{j=0}^m ran(E_j V),     dim M=R:=Σ_j r_j.
Indeed A_1 has distinct eigenvalues m−2j on E_j, so each E_j is an interpolation polynomial in A_1. Therefore any invariant subspace containing V contains every E_jV. Their orthogonal sum itself invariant. Rank E_jV equals rank VᵀE_jV by Gram, proving formula. Every A_1 power, all radial moves and their exact projected moments can be represented in dimension R, but in general cannot be represented in any smaller exact self-adjoint linear dilation even when vertex labels are forgotten.

**Abstract minimal dilation from only Q_j:** factor F_j=B_jᵀ B_j with B_j full row rank r_j. Let W stack all B_j, so Wᵀ W=Σ F_j=I. On ⊕ R^{r_j}, use diagonal level operators K_d(j)I_{r_j}. Their compressions reproduce every W_d normalized by D, and indeed every product moment from the cube radial algebra. Every simultaneous projective dilation realizing these F_j needs at least r_j dimensions in level j (its Gram rank); hence R minimal. This construction requires only PSD effects summing to identity, and is a real linear realization, NOT a Boolean partition certificate. Two distinct compatible cube partitions with same distance matrices are invisible to this radial moment algebra.

**Exact total hidden leakage:** source's Gamma_ab=Yᵀ A_a(I−P)A_bY. Stack across all a,b. Its rank is exactly R-u. The column span of all A_bY is M (because A_b span the radial algebra and E_j are in that span), and projecting by I−P removes exactly the u independent original node directions, contained in M. Thus Gamma is Gram of a generator of M∩ker P, proving. One-step Gamma_11 potentially undercounts the missing state dimension; all-distance covariance measures it exactly. This gives an explicit minimal completion in the observable-algebra sense, not just a necessary PSD inequality.

For the archived exact ranks through n6:
n3 Q ranks1,1 -> R2,u2, leverage0;
n4 ranks1,2,2,1 -> R6,u3, hidden3 (Gamma_11 rank2);
n5 ranks1,4,8,7,7,4,1 -> R32,u10, hidden22 (Gamma_11 rank9);
n6 ranks1,6,16,24,27,26,26,17,14,5,1 -> R163,u34, hidden129 (Gamma_11 rank33).
Reflection limits ambient invariant dimension to (N+B_n)/2; equality not required. The full cube phase space itself is not recovered by this radial closure.

Additional rank bound for any chosen degree bank J: the minimal local closure of the node moments on those levels is Σ_{j in J} r_j, unlike a naive max individual rank. Actual nonradial operations (coordinate-specific switches, chosen Hamilton-path re-marking) need other observables. No complete metagraph reconstruction or all-order bridge law claimed.

Archive roots: October20 matrix Walsh positivity, source-free Hasse observer, October20 geometric exact function algebra; peer KPS S277 exact Burnside sector, Klein S216 half-tiling and KPS's full Rule90 chronicle collision show distinct finite register boundaries. The linear dilation is useful precisely because it states what additional geometry is NOT inferred by counts.
