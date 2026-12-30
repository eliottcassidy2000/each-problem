# The diagonal determinant branch is impossible: a single half-contact bank kills its complementary row minors

30 Dec 2026. Continuation of [the square-variable triangle determinant classification](https://github.com/eliottcassidy2000/each-problem/blob/main/cubic-rational-solubility/nemenyi-dependent-three-conic-square-variable-triangle-determinant-20261230.md). Work over an algebraically closed characteristic-zero field (so scalar diagonal weights can be absorbed into square roots). Assume the same hypotheses, in particular the three independent diagonal q-forms in X_i=z_i² and all nine rank-one half-contacts.

Suppose the geometric triangle representation is diagonal:
    M(X)=P diag(q_1,q_2,q_3) P^T, P invertible.
Here M_kk=2z_k² and M_kl=B_j(X) for complementary j. The normalized conic is g_j'=B_j+2z_kz_l.

Fix just ONE j, for example j=1. The center property means that the half-contact line for q_i and g_j is binary on z_k,z_l. Write the rank-one correction as
    g_j'=a_i q_i+(u_i z_k+v_i z_l)².
Any nonzero scalar on the square is absorbed into u_i,v_i. The mixed coefficient is exactly 2, so u_i v_i=1. Thus
    B_j = a_i q_i + u_i² z_k² + u_i^(-2) z_l².
Compare coefficients in the independent linear q-coordinates, at alpha != i:
    p_{k alpha} p_{l alpha}
       = (u_i² p_{k alpha}² + u_i^(-2) p_{l alpha}²)/2.
Multiplying by 2 and completing the square gives
    (u_i p_{k alpha} - u_i^(-1) p_{l alpha})² = 0.
Consequently the two restricted rows (outside column i) are proportional, including when an entry is zero. In particular the 2-by-2 minor of rows k,l and columns other than i vanishes.

As i runs through 1,2,3, these are all the minors of the same row pair. Hence those rows are dependent. This contradicts invertibility of P. No division by any p-entry is needed; the argument also covers the zero-entry cases.

**Conclusion.** The diagonal alternative of the symmetric determinant classification is empty under the physical even-contact bank. All three q-vertex matrices have rank exactly two, and their three kernel lines give the zero-diagonal triangle representation. Only one full bank is needed to exclude the diagonal alternative. In particular this exclusion is geometric, before any cofactor squareclass or Galois descent analysis. It does not alone supply the rational line or prove the primitive-recursive cubic solver.

## Connections
* [Frozen cofactor hypergraphs](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/frozen-cofactor-hypergraphs-one-odd-prime-per-edge.md): one marked cofactor is local, but the joint bank imposes a global compatibility condition. Here that condition is exactly vanishing of every minor of a row pair.
* [Skew EW square law](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-476-skew-ew-square-law.md): a fixed unit changes a sum-of-squares condition into a much sharper square constraint; here the unit uv=1 forces literal equality of rescaled row entries rather than a numerical inequality.
* [Cauchy rank-six seven-probe seam](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/cauchy-tower-rank-six-seven-probe-null-permutation-degrees.md): keep the named rank-one seam until summing the entire bank, rather than estimating only the aggregate rank.

The remaining rank-two triangle type is consistent with the cofactor reconstruction branch, and requires an arithmetic descent argument.
