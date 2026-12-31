# S273: single-mark isotropy versus two-mark incidence spectrum

[Actual S273](https://github.com/eliottcassidy2000/math/commit/d6c46be36165ce519cc3c9c0af16c710092cb84e) defines a wiggly class by the clicked tile/physical arc. In the full orientation cube, all physical pairs are equivalent under label permutations. On paths constrained to a fixed Hamilton spine, however, the allowed tile coordinates need not be one orbit; the following concerns unrestricted labeled flips, either ordinary or converse-merged quotient.

Fix a representative T of any intermediate class D, N=binom(n,2). Color each physical pair e by the class c(T^e) after flipping it (including D for neutral moves). Let k_C count edges of color C, p_C=k_C/N, and k_C(v) count those edges incident to physical vertex v. Omit empty colors. This is a partition of the whole edge-coordinate bank, not just the simple quotient neighbor list.

## Exact two-mark Gram register
Uniformly relabeling T (also take global converse if merged) shows the single fixed coordinate has color law p. The pair of target classes after flipping each of two specified coordinates has three possible geometric types: equal; distinct sharing a vertex; disjoint. The two probes are made from the same T, equivalently endpoints of a two-flip walk with intermediate T. Conditional on D, their joint distribution depends only on that type by equivariance.

For equal coordinates the joint probability is δ_CE p_C. For adjacent pairs e≠f the ordered count with respective colors C,E is
Σ_v k_C(v) k_E(v) − 2δ_CE k_C.
The subtraction removes equal-coordinate pairs counted at both endpoints; distinct intersecting pairs have unique common endpoint. Divide by n(n−1)(n−2). The disjoint ordered count is k_C k_E − δ_CE k_C minus the adjacent count; divide by N binom(n−2,2) for n≥4.

Define G_CE=Σ_v (k_C(v)−2k_C/n)(k_E(v)−2k_E/n). G is positive semidefinite of rank at most n−1, annihilates the all-ones color vector, and the adjacent joint probability matrix B has
B−pp^T = [pp^T−diag(p)]/(n−2) + G/[n(n−1)(n−2)].
Thus the single-mark edge multiplicities plus the rank-(≤n−1) centered vertex-incidence Gram determine every two-mark conditional law. Conversely the joint adjacency law recovers G exactly. It does not recover the named individual vertex degrees in general.

## Exact universal spectral window
Let R be the N×c indicator matrix of the colors, K=diag(k_C), and U=RK^(-1/2), an isometry. The symmetric normalized adjacent-color transition is U^T A_adj U/[2(n−2)], where A_adj is the adjacency of the line graph L(K_n). It is conjugate to the stochastic color-transition matrix (sample a uniform edge of current color, then a uniform adjacent edge). Its top vector is sqrt(p). On the orthogonal complement, every eigenvalue lies in
[−1/(n−2), (n−4)/(2(n−2))].
Proof: write the unsigned vertex-edge incidence matrix B0. Then A_adj=B0^T B0−2I and B0B0^T=(n−2)I+J. Thus the edge-space eigenvalues are 2(n−2), n−4, −2, and U maps the centered subspace into the centered edge space. The min-max bounds follow. Moreover the centered operator is −I/(n−2) plus a PSD term of rank ≤n−1; if c>n it has at least c−n eigenvalues exactly −1/(n−2).

For disjoint coordinates the ambient adjacency is J−I−A_adj, degree d=binom(n−2,2). Thus on the centered color space the normalized disjoint and adjacent transitions are simultaneously diagonalizable, with eigenvalue correspondence
μ_dis=−[1+2(n−2) μ_adj]/d.
In particular μ_dis lies in [−2/(n−2),2/((n−2)(n−3))]. This is the exact line-graph/Kneser duality of the **same** named probe bank. It is not a statement that physical successive steps on the metagraph commute as quotient kernels.

## Strict distinction already on transitive boards
At a transitive intermediate board the neutral color D occupies the n−1 adjacent-score pairs, a path on n vertices. Therefore P(D,D | adjacent)=2(n−2)/[n(n−1)(n−2)]=2/[n(n−1)], while P(D,D | disjoint)=(n−2)(n−3)/[N binom(n−2,2)]=2/N=4/[n(n−1)]. Thus both fixed coordinates individually are neutral with probability 2/n, but the two joint reads are different at every n≥4. This refutes independent-coordinate isotropy even in the easiest class. Each probability is a direct count of ordered path-edge pairs.

Three source lenses: [named residual overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [stabilizer accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [literal boundary space](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The general r-mark law is the marked injective pattern count in this edge-colored complete graph; for two marks the incidence Gram is exact, for more marks additional shared-coordinate structure is not automatically captured.
