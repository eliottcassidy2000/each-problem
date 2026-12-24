# S6163 — Dual fusion frames of the Moore Latin rows and exact cycle tomography

Source: [coupled Latin matrices, Nov 26](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_coupled_latin_matrices_20261126/README.md). **Conditional theorem** for a complete degree-57 graph; no such graph is constructed.

Work in the 56-by-56 edge-deletion grid. Let H be the direct sum of the 56 real column-contrast spaces V=1-perp of dimension 55 each, one copy per row. Let C be their common-column diagonal subspace and W=H∩C-perp. The source has N=I+X, and G=N^TN restricted to H with diagonal blocks 56I, offdiagonal blocks P_ab−I (identifying each row by physical column index). Its eigenvalues on W are 64 and49, with kernel C. Let J_rows denote the all-one 56-by-56 matrix, so P_W=I−J_rows⊗I_V/56. Define
[
 Q_+=(G-49P_W)/15,\qquad Q_-=(64P_W-G)/15.
]
These are the orthogonal projections to the two centered eigenspaces.

**Exact positive and negative single-row isometries.** Inclusion E_a:V→H followed by Q_+ has Gram (21/40)I; followed by Q_- has Gram (16/35)I. In fact the diagonals are (56−49·55/56)/15=21/40 and (64·55/56−56)/15=16/35. Thus normalized maps U_a^+=(40/21)^(1/2) Q_+ E_a and U_a^-=(35/16)^(1/2) Q_- E_a are isometries into their respective eigenspaces. Each resulting bank is a tight fusion frame:
[
 \sum_a U_a^+(U_a^+)^T=(40/21)Q_+,\qquad
 \sum_a U_a^-(U_a^-)^T=(35/16)Q_- .
]
In particular row subspaces have dimension 55, and the total trace checks give centered ranks 1617 and1408. The sum 3025=(56−1)² is the centered dimension.

**Exact two-row angle law.** For a≠b, offdiagonal blocks after normalization are
[
 (U_a^+)^T U_b^+=(8P_{ab}-I)/63,\qquad
 (U_a^-)^T U_b^-=-(7P_{ab}+I)/48
]
on V. Hence each principal cosine is in [1/9,1/7] on the positive side and [1/8,1/6] on the negative side. For a permutation eigenvalue exp(iθ) in V, corresponding squared cosines are
[
 c_+^2=(65-16\cos\theta)/3969,\qquad c_-^2=(50+14\cos\theta)/2304.
]
The unordered angle-pair spectra can be canonically paired by sorting one ascending and the other descending. The cosines obey the universal relation (3969 c_+²−65)/16+(2304 c_-²−50)/14=0. This retains every two-row matching cycle type: invert one of the squared-cosine spectra to cos θ, add back one eigenvalue 1 for the excluded constant, compute tr(P^j)=sum cos(jθ) by Chebyshev polynomials, and Möbius invert `tr(P^j)=sum_{d|j} d c_d` to get all cycle counts. This is an exact spectral reconstruction, not a named column permutation reconstruction. Bounds are attained only if the relevant roots ±1 occur on V; a single 56-cycle has no extra +1 in V, for example.

## A cheap necessary multirow check

For r selected rows, compress G onto their contrast spaces. The diagonal column projection is a rank-55 correction:
[
 G_R=49 I_R+15(Q_+)_R-(49/56)J_r\otimes I_V.
]
As 0≤(Q_+)_R≤I_R, all eigenvalues are ≤64, all but at most 55 are ≥49, and the smallest is ≥49(1−r/56). Thus a proper collection of r<56 Latin blocks has full contrast-column rank 55r. The bound on the bad band is independent of r. This is a spectral test for actual matching banks, not a sufficient test for global completion.

Archive routes: [nested Moore shells](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/nested_moore_shells_edge_grid_20261126/README.md), August componentwise harmonic projection, and the November 25 quadratic tensor ledger. The latter retained named transport rather than unconstrained moments; here exactly the eigenspace projector retains the two-row cycle register.

Peer inputs: [Weil completion spectral tomography](https://github.com/eliottcassidy2000/each-problem/commit/b64f1286d13d6044065ac7d90965f371fad3216e) keeps two actual skew spectra. [Abel's 42-trace reduction](https://github.com/eliottcassidy2000/each-problem/commit/fc7c90ae4c3a7620d3c658bd03eed6b035aef3c6) recovers three-star cycle partitions; the current two-row angle decoder is a different physical observer. All three distinguish spectral recovery from existence and from identifying named edges.
