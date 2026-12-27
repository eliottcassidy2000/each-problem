# Archive transfer 1050 — the learned shadow head is an exact rank factorization

Source: [Opus 2026-03-21 S151](https://github.com/eliottcassidy2000/math/commit/a37f7ee810c3c39e728718b7788305769e205fcf), reconciled index 786, raw ordinal 787. This is a new exact single-head statement, not a new training run.

## Audit of the archived experiment

The archived code trains separate mini-transformers at widths 32,16,8,4, all with the compressor enabled, then evaluates on the first 5,000 characters of the same repeated training corpus. Its baseline also has learned full-width encoder/decoder maps. The reported shadow perplexities are 6.3,6.5,6.7,6.7 (rounded). Its bypass comparison uses parameters trained with the compressor, so it is not a comparison with an independently trained ordinary full head. The code materializes reconstructed K,V for attention, not a persistent incremental cache. Neither quality ratios nor those runtimes establish a universal 97% information law. In fact the source compressor is algebraically absorbable.

## Exact theorem: two-token tomography

Use column vectors, input dimension D, output dimension E, no biases, no positional changes, a single causal head. Write its two observable matrices as M=Q^T K/sqrt(h) and B=OV. For a sequence x_1,...,x_t its output at t is

Y_t = sum_j exp(x_t^T M x_j) Bx_j / sum_j exp(x_t^T M x_j).

If B is nonzero, two such heads agree on all length-one and length-two sequences iff their M and B are equal. In particular they then agree at every length.

Proof: length one gives B on every input. For x_2=q, x_1=q+z, cancellation of the common score q^T M q gives

Y_2 = Bq + sigma(q^T M z) Bz, sigma(s)=1/(1+exp(-s)).

Whenever Bz is nonzero, strict monotonicity of sigma reads q^T Mz from the output. The complement of ker B spans the input space (indeed it is dense), so equality for all q,z yields equality of M. If B=0 the head is identically zero and M is unobservable.

A finite exact bank suffices: D length-one basis inputs determine B. Select p with Be_p nonzero. Let z_j=e_j if Be_j is nonzero; otherwise z_j=e_j+e_p. These form a basis (adding the pivot column to other columns preserves determinant). For each i,j query (e_i+z_j,e_i), recover sigma(e_i^T M z_j) by projecting Y_2-Be_i onto Bz_j and dividing by its squared norm, then apply logit. Hence D^2 two-token output vectors suffice, without any probability or training assumption. This is a constructive upper bound, not a claim of minimal number of probes.

## Sharp latent dimension

The code's reconstructed key is D_K E_K Kx, value D_V E_V Vx. Absorb D_K into the query and D_V into O: exact same scores (retain sqrt(h)) and output, using latent keys E_K Kx and values E_V Vx. There is no need to materialize the large reconstructions, even for causal inference. If the two latent widths are r_K,r_V, their ranks satisfy rank M<=r_K and rank B<=r_V. Conversely rank factorizations of M and B implement every target using exactly those two ranks as widths; the choice of scaling sqrt(h) or sqrt(r_K) is absorbed into the query weights. The zero-width constant cases are understood algebraically (a practical implementation may allocate a dummy dimension).

For B nonzero, these ranks are necessary even if all four projections are allowed to change arbitrarily, by two-token tomography. Thus an end-to-end trainable linear shadow is exactly a family of low-rank attention heads, not a universal compression theorem for a previously fixed arbitrary head. If one instead allows a shared linear cache Cx and two separate readouts, the sharp *joint* width is rank([M;B]) (vertical stacking). Necessity: both maps factor through C, by the tomography result. Sufficiency: take C to be a basis of the sum of their row spaces. The saving over two independent optimal caches is dim(row M intersect row B). This is a different architectural option from S151's separate compressors.

## Robust finite-scale obstruction

Suppose B is nonzero, both M,M' have Euclidean operator norm <= L, and the approximation error is at most epsilon on (i) all one-token inputs of norm <=1 and (ii) queries (q+z,q) with ||q||,||z||<=1. The individual length-one error gives ||B-B'||<=epsilon. Replacing B' by B in the approximating two-token output changes it by at most 2epsilon, since both input norms are at most 2 and the weights sum to 1. Hence for all such q,z,

3epsilon >= sigma'(L) |q^T (M-M') z| ||Bz||.

Choose unit u,q with |q^T (M-M')u|=||M-M'|| and unit v with ||Bv||=||B||. Take z=(v+u/2)/2 or (v-u/2)/2. Both have norm <=3/4 and ||Bz||>=||B||/4. At least one gives |q^T (M-M')z|>=||M-M'||/4, by the difference of the two values. Therefore

epsilon >= sigma'(L) ||B|| ||M-M'|| /48 >= sigma'(L) ||B|| s_(r_K+1)(M)/48.

Here s_j is the j-th singular value and the last inequality follows by testing a rank-r_K approximation on the span of the leading r_K+1 right singular vectors. Separately epsilon>=s_(r_V+1)(B) by length-one tests. These constants are not asserted sharp; the exact zero-error rank cutoff is sharp. Large norms can make the logistic lower bound exponentially weak, and actual bounded token distributions can avoid all the witnessing inputs. The theorem therefore does not predict perplexity.

## Reproducible numerical sanity check

A deterministic JavaScript LCG, seed 123456789, update seed=(Math.imul(seed,1664525)+1013904223)>>>0, generated M in Z^(D×D) and B in Z^(2×D) entries floor(5 seed/2^32)-2, 60 trials at each D=2,...,9. Choose the first nonzero B basis column, form z_j as above. Compute the exact formula in floating point, read the projected scalar and recover logit. 480 pairs, 17,040 scalar probes; maximum absolute logit error 1.20e-14. The proof is algebraic, the replay is only a numerical implementation check.

## Cross-index lenses

- [Why four is not arbitrary](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/07-reflections/why-four-is-not-arbitrary.md) names Q,K,V,O. The observable quotient is two matrix products, not a quaternion relation among four independent matrices.
- [Cayley-Dickson tower architecture](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/07-reflections/cd-tower-architecture.md) distinguishes the bilinear comparison from the readout; the two-token probe makes that distinction operational without claiming an octonion interpretation.
- [THM-3881 residual transport](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/01-canon/theorems/THM-3881-cusp-ideal-residual-transport-rank-two-matrix-factorization.md) is an unrelated but instructive exact sidecar factorization: preserve both residual channels, rather than treating a low-rank scalar as the whole response.
- [Peer's named two-dimensional spectral port](https://github.com/eliottcassidy2000/each-problem/commit/1fbb8779fd7636565e239ab775ac51a47d870d58) similarly separates an observable port from an ambient matrix; no equivalence to cospectrality or Hamilton counts is claimed.

Searches in supporting repositories for rank factorization, compression, and shadow cache returned no precise additional cross-index. Next research question: when several heads' outputs are summed, the two-token response becomes a sum of sigmoids with shared q,z. Which cancellations cause the joint latent rank to drop, beyond identical ports and opposite-sign logistic identities?
