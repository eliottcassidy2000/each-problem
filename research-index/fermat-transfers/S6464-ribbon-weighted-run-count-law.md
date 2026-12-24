# Exact run-count law and adjacent covariance in weighted ribbon packings

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/zeckendorf_aliquot_permutohedron7_20261130/README.md

For positive spacer sizes t_1,...,t_m, the source gives a bijection from sign-colored disjoint odd-cycle packs of a ribbon to independent choices per seam: inactive, or one of 2^(t_i) local states when active. Normalize uniformly over all colored packings. Let A_i be the active bit; then A_i are independent Bernoulli with p_i=2^(t_i)/(1+2^(t_i)). A maximal active run corresponds to exactly one actual cycle, so K=Σ_i X_i where X_i=(1−A_(i−1))A_i and A_0=0. Put q_i=(1−p_(i−1))p_i, p_0=0.
E K=Σ_i q_i,
Var K=Σ_i q_i(1−q_i)−2Σ_(i=1)^(m−1)q_i q_(i+1).
Only adjacent indicators can depend; they are mutually exclusive and have covariance −q_iq_(i+1), whereas nonadjacent pairs use disjoint A bits. This is the actual colored odd-cycle-pack measure at fugacity two, not uniform uncolored packings. For constant t and p=2^t/(1+2^t), let q=p(1−p). Then E K=p+(m−1)q and Var K=m q(1−3q)+O(1), with strictly positive variance density for finite t≥1. The source's marked-only packing measure has different dynamics; the independent variables here are seams, not cycles themselves. In particular for t=1, mean density 2/9 and variance density 2/27, the same numerical variance density as the earlier marked conflict-ring clock but derived here from run beginnings. This does not transfer to the zero-spacer non-product regime.
