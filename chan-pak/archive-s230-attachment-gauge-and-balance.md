# A complete gauge for one-apex Hamilton observations

Source: [math Session 230, positive attachment kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session230_creator_grammar_20261109/cut/PROOF.md). The following applies to its labeled directed cut K, and distinguishes linear observation from physical tournament realization.

For a finite labeled vertex set let K be any real zero-diagonal directed weight matrix and C_K(A)=Σ_(i∈A,j∉A)K_ij. Its full cut profile determines exactly the pair totals s_ij=K_ij+K_ji and the row sums r_i=Σ_j K_ij, because

    r_i=C_K({i}),
    s_ij=C_K({i})+C_K({j})−C_K({i,j}),
    C_K(A)=Σ_(i∈A)r_i−Σ_({i,j}⊆A)s_ij.

Thus two kernels give identical cuts iff their difference is skew and has zero row sum: precisely a circulation. On n labeled vertices the ambiguity has dimension binom(n−1,2), with a basis of signed triangles through any fixed vertex. To see this, prescribe the edges between the n−1 other vertices arbitrarily; zero row sum then fixes their edges to the root, whose own sum vanishes automatically. Conversely a single read of the oriented imbalance on each of those nonroot edges, together with the cuts, removes the ambiguity. This count is sharp for real-linear reconstruction of arbitrary directed matrices (even around strictly positive kernels via small perturbations), not a lower bound for physical tournaments.

For a tournament kernel the one-apex counts are H+2C_K(A), with H read at the empty cut. Therefore all attachments are exactly insensitive to the circulation gauge; this requires no assumption of arc transitivity. Furthermore A and its complement have the same extension count for every A iff K has zero divergence: C_K(A)−C_K(A^c)=Σ_(i∈A)(Σ_j K_ij−Σ_j K_ji), so singleton tests suffice. This is separate from actual self-converseness of either the tournament or an extension.

The mixed covariance here is for one-vertex port reads, not arbitrary multi-vertex gluing. It explains why extra marked two-vertex probes may be needed but does not assert that every abstract circulation is realized by a pair of different tournament kernels.
