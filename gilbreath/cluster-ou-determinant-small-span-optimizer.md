# Symmetric cluster determinant and the exact small-span placement

Work only inside the established h²-scale fixed-cluster limiting law (and its closure as gaps tend to zero), not with simultaneous finite-walk growth or actual prime gaps. Let x_1≤…≤x_m, gaps g_j=x_(j+1)−x_j, and span D=Σg_j. The inverse encounter-miss probability is
`S=1+2 1ᵀB⁻¹1`, with B having unit diagonal, zero above it and entries −2(1−exp(−(x_i−x_j))) below it.

## Determinant
Since det B=1, the matrix determinant lemma makes S=det(B+2J). Conjugate by diag(exp(−x_i/2)), using D_diag⁻¹(B+2J)D_diag. The result is I+2K, K_ij=exp(−|x_i−x_j|/2). For any nonempty selected subsequence i_1<…<i_k its principal determinant in K is
`∏_{a<k} (1−exp(−(x_(i_(a+1))−x_(i_a))))`.
Indeed subtract successive preceding rows with multiplier exp(−(x_(i_(a+1))−x_(i_a))/2), processing bottom to top. The resulting upper-triangular diagonal has first entry one and the stated factors thereafter. Consequently S is the sum over all site subsets of 2^k times that product (including the empty term 1). This also identifies S as the noisy determinant of the exponential covariance kernel.

## An explicit all-m small-span solution

If 0<D≤1/(16 m²), the unique maximizer in the closed gap simplex is:
- m=2k: put the whole span in gap k. Then S=1+2m+4k²(1−exp(−D)).
- m=2k+1: give D/2 each to gaps k,k+1 and zero elsewhere. Then S=1+2m+8k(1−exp(−D/2))+4k²(1−exp(−D))+8k²(1−exp(−D/2))².

For strictly distinct sites these are supremal values if any of the optimal gaps vanish. The two boundary groups in the even case have multiplicities k,k; the odd case has multiplicities k,1,k. Zero gaps denote a coalescing limit of distinct scaled traps, not identical physical forbidden sites.

At the all-zero vector the derivatives of S with respect to g_j are 4j(m−j). When comparing the derivatives at adjacent gaps j,j+1, a subset contributes to their difference only if it contains the separating site j+1; otherwise either both gaps enter the same factor or both are absent. The size-two contributions to this difference are within 4(m−1)D of their values at zero. Each size-k contribution (k≥3), prior to multiplying by 2^k, has absolute derivative difference ≤D^(k−2), because each individual derivative lies between zero and D^(k−2). Hence the discrepancy of the whole derivative difference from its value at zero is at most
`4(m−1)D + 4(m−1)^2 D exp(2(m−1)D) < 1`
under the stated span cap. This bound follows by summing the binomial upper envelope over subsets containing the separating site. Every nonzero adjacent derivative difference at zero has magnitude at least four. Its sign is therefore unchanged throughout the small simplex. Any mass outside the central gap(s) can be moved inward to increase S strictly. In the odd case write the two middle gaps a,b, a+b=D. The subset formula reduces to a constant (at fixed D) minus (4k+8k²)(exp(−a)+exp(−b)); strict AM–GM gives a=b. The final formulas follow by keeping at most one vertex from each of the two or three coalesced groups.

The covariance reformulation reproduces the existing two-state transfer in 640 numerical controls with m=2,…,9, including small and large spans. The proof of the optimizer is exact. The sufficient span threshold is not claimed optimal; it gives an all-m finite analogue of the separate continuum constrained-placement results.
