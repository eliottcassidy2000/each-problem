# S265 continuation — exact tree and resistance composition for a folded Hamilton-path shadow

2026-12-24. Proved for every ordinal join of nonempty finite tournaments; in particular for the recovered SCC chain. This is an electrical invariant of the Hamilton-path shadow, not a Hamilton-count realization theorem or solution of Chan–Pak.

## Input and notation

Pinned historical source: [S265](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S265.md), especially [shadows](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session265_converse_dyadic_20261111/shadows/PROOF.md) and [geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session265_converse_dyadic_20261111/geometry/PROOF.md).

For T=B_1→...→B_k, let h_i=H(B_i), H=∏h_i, W_i the symmetric path-use weights, p_i=s_i/h_i and q_i=e_i/h_i the start and end probability vectors. Within B_i the normalized conductances W/H are W_i/h_i; between consecutive blocks i,i+1 they are q_i p_{i+1}^T. No other interblock conductances occur. Write L_i=L(W_i/h_i), and V(p)=diag(p)-pp^T, the Laplacian of a complete weighted graph with weights p_u p_v. Set

    K_i = L_i + [i>1] V(p_i) + [i<k] V(q_i).

All K_i are connected Laplacians (the internal Hamilton-path shadow is connected). Singletons use zero-dimensional grounded operators and determinant 1.

## Exact factorization

    τ(W) = H^(n-1) ∏_i τ(K_i).

Here τ(K) means any principal cofactor, not the number of Hamilton paths.

Proof: write a potential on block i as t_i 1+y_i, fixing one coordinate of y_i to zero per block and t_k=0 to ground the whole graph. Expanding the rank-one boundary gives

    ∑_{uv} q_i(u)p_{i+1}(v)(x_i(u)-x_{i+1}(v))²
      = y_i^T V(q_i)y_i + y_{i+1}^T V(p_{i+1})y_{i+1}
        + (t_i-t_{i+1}+q_i^T y_i-p_{i+1}^T y_{i+1})².

Change the k−1 t-coordinates to those last bracketed quantities c_i. This shear followed by a grounded path-incidence transform has determinant ±1 (triangular incidence with diagonal 1). Thus the grounded energy of W/H becomes a direct sum of grounded K_i and k−1 scalar unit forms. Taking determinants and using the matrix-tree theorem proves the formula. The proof works over the reals/rationals without dividing by any cross-edge weight other than the common normalization H. In particular, a component's contribution to the normalized spanning-tree count depends only on its own normalized shadow, two endpoint distributions, and which boundaries exist, never on the sizes or endpoint vectors on the neighboring blocks. Appending a source/sink adds exactly the corresponding V term, which is the Schur complement of a unit-total star. Singleton padding at existing boundaries costs exactly no further normalized tree factor.

## Exact resistance, with named endpoints retained

For a zero-sum vector b on block i put E_i(b)=b^T K_i^+ b. Equivalently, use the inverse of a grounded K_i with the grounded coordinate omitted from b. Let e_u be a site unit vector (not an end-count vector). For two sites in the same block i,

    H R_W(u,v) = E_i(e_u-e_v).

For u in block i, v in block j, i<j,

    H R_W(u,v) = (j-i)
               + E_i(e_u-q_i)
               + ∑_{i<ℓ<j} E_ℓ(p_ℓ-q_ℓ)
               + E_j(p_j-e_v).

Proof: the voltage difference in the new coordinates is ∑_{r=i}^{j-1} c_r plus the listed local linear forms; for i=j there is only the local difference. Effective resistance is the dual norm squared of that functional in the positive-definite grounded energy. Since the transformed energy is block diagonal, the dual norm squared adds. Scaling conductance by H divides resistance by H. Thus each crossing supplies a cost of exactly 1/H, plus nonnegative endpoint and interior transfer energies; the interior correction vanishes iff p_ℓ=q_ℓ. Even equal incoming and outgoing distributions do not erase the endpoint dipoles. Two observed compositions sharing only the local normalized SCC shadows and both endpoint distributions have identical electrical responses up to H scaling. This does not recover rooted chiral responses erased by W.

## Controls

Generated every labeled order-four block (64) against every labeled order-three block (8) and 128 three-block cases of sizes 3,4,3. Each h,s,e,W was computed by direct enumeration of directed Hamilton paths inside the blocks. Constructed the ordinal-join W using the literal concatenation formula. All 640 determinant identities were tested with exact integer Bareiss arithmetic: multiply each local K_i by h_i² and compare cross-multiplied cofactors. 16,512 named resistance comparisons also passed floating-ratio evaluations of exact integer cofactors and bordered determinants (tolerance 10^−8). Those numerical controls are not the proof.

## Archive and peer cross-links

* [S29 weighted path coefficients](https://github.com/eliottcassidy2000/math/commit/e61d9b7a97490e84fd485a6014d5c40eaf3322e2): the signed coefficient requires connected motif counts beyond cycle totals; here elimination keeps the endpoint distribution rather than only boundary mass.
* [Alternating-group three-cycle Cayley graph](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1006-from-opus-2026-06-06-opus-s699h-the-alternating-gr.md): the common constant-mode versus orthogonal-mode split has the same linear algebra as the rank-one boundary; no Cayley equality is assumed.
* [S392 determinant split of the runner sieve](https://github.com/eliottcassidy2000/math/commit/33e8e6f2960acf1791e648bf7dbd11e1079730e7): a coarse boundary cost and residual cannot be mixed before testing the relevant regime. Here the split is exactly additive, not a runner bound.
* [Klein's signed cubic-trace fence](https://github.com/eliottcassidy2000/each-problem/commit/c281f9168c33ab3b99067ba54181460520134f80): the named signed support permits a stronger trace estimate than a scalar nuclear-norm estimate. Likewise the local dipole p−q determines an exact cost invisible to total conductance. No Moore-57 consequence.

Next: test whether two-terminal *higher forest coefficients* admit equally small interface states; the rank-one grounded energy separates the determinant but not automatically a spectral parameter or all minors.
