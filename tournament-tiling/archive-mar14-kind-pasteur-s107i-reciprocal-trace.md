# Backward Tribonacci is the missing reciprocal trace

Source: [March 14 S107i](https://github.com/eliottcassidy2000/math/commit/979796f53b525b519f48c37f4ad8d62414ddfabb). Writing the three Tribonacci roots as τ,α,ᾱ, their product is one. The entire characteristic polynomial of the k-step transfer is determined by a forward and a backward trace:

    det(XI−A^k)=X³−L_k X²+L_(−k) X−1.

This is Vieta: each pair product is the reciprocal of the third root. One can compute both traces exactly for all k because the companion A from S107h is unimodular and its inverse is integer. Thus the forward and backward registers are not independent conventions; they form the two marked polynomial coefficients. In particular the exact identity L_k²−L_(2k)=2L_(−k) gives a reversible alternative to reading backwards, with a certified factor of two before division. The same data determine the entire sampled sequence L_(rk) by the order-three recurrence induced by Cayley–Hamilton. For example k=1 gives L_(−1)=−1 from (1²−3)/2, and k=2 gives L_(−2)=−1 from (3²−11)/2.

The dual real scales are exact: L_(−k)=τ^(−k)+2τ^(k/2)cos(kθ), while L_k=τ^k+2τ^(−k/2)cos(kθ). Eliminating the cosine gives

    L_(−k)=τ^k(L_k−τ^k)+τ^(−k).

Thus the supposedly lost small rounding error on the forward rail carries the whole observable on the backward rail when rescaled. Since the phase is equidistributed by S106h, the normalized backward traces have the same arcsine limit. No reconstruction of an arbitrary matrix from two traces is implied: this recovers only the characteristic polynomial of the specific rank-three determinant-one transfer and the associated sampled traces.

Roots S86 centered reflection, S106f integral basis change, S106h arcsine phase. Riemann S207 likewise needed a named reverse reading to restore a finite integral register; here double-step forward evaluation substitutes for the reverse read by an explicit divided trace identity.
