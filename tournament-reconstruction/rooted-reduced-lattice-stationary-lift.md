# One stationary mark lifts the rooted reduced Laplacian lattice

For a strongly connected tournament, use the outdegree Laplacian L, a marked root r, and the ordinary reduced matrix \(L^{(r)}\) (delete row and column r). Keep the quotient by \(L^{(r)}\mathbb Z^{n-1}\) with the named standard coordinate marks, and the projective left-stationary vector \(\pi\) satisfying \(\pi^\top L=0\), with \(\pi_r\ne0\). The named quotient recovers its kernel \(M=L^{(r)}\mathbb Z^{n-1}\). Each \(w\in M\) has exactly one lift to the hyperplane \(\pi^\perp\) after restoring the root coordinate:
\[
 v_i=w_i\ (i\ne r),\qquad v_r=-\sum_{i\ne r}\pi_iw_i/\pi_r .
\]
This lift is integral on M, because w is an integer combination of the reduced columns, and the same combination of full non-root columns is a lift. The root column adds nothing because \(L\mathbf1=0\). Hence the set of these lifts is exactly \(L\mathbb Z^n\), not just its saturation. Applying \(nI-J\) to that lattice recovers \(n\Pi L\mathbb Z^n\) and therefore the [near-regular projected observer](https://github.com/eliottcassidy2000/each-problem/commit/bdb737e0765c2587810443166e05ddb35617f695). Ratios \(\pi_i/\pi_r\) suffice; the root need not be chosen by a canonical rule. The statement depends on the outdegree-column convention for the marked quotient; it does not say that an unmarked Smith list determines the lift.
