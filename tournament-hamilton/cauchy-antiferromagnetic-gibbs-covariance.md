# Exact Gibbs covariance for the antiferromagnetic tournament analogy

Transfer 1461, [opus S16](https://github.com/eliottcassidy2000/math/commit/19db6b02146ba889e7b14e78ea9d6cc07f0843ad). Replace the archived numerical nearest-neighbor observation by an exact all-order physical edge covariance. The result uses the full labeled tournament ensemble with weight proportional to exp(β c₃), not a fixed Hamilton-path chart. No finite-size specific heat maximum is a mathematical thermodynamic phase transition.

Let S be the skew sign matrix, s=S1 and c₃ the directed triangle count. For any permutation-invariant law on labeled tournaments, E S_ij=0 by the transposition i↔j. For disjoint arcs their product mean is zero by the same transposition applied to just one arc. For two arcs sharing a starting vertex, E[S_ij S_ik]=ρ is constant for distinct i,j,k; every other orientation is obtained by signs (e.g. consecutive directed arcs have correlation −ρ). Thus the exact full edge covariance is

K=(1−2ρ)I+ρ B^T B,

where B is any signed vertex-edge incidence matrix of K_n using the same chosen reference orientations as the edge vector. Diagonal B^TB=2, and off-diagonal it is ±1 for common endpoints and zero for disjoint edges. B B^T=n I−J, hence the eigenvalues are 1+(n−2)ρ on the cut space of dimension n−1 and 1−2ρ on the cycle space of dimension binom(n−1,2). Positivity gives −1/(n−2)≤ρ≤1/2 as n≥3.

The exact triangle/score identity is

c₃=n(n²−1)/24−||s||²/8,

obtained by subtracting the number Σ binom(d_i^+,2) of transitive triples from binom(n,3), with d_i^+=(n−1+s_i)/2. Expanding ||s||² yields

E||s||²=n(n−1)[1+(n−2)ρ].

Thus the entire covariance is determined by mean triangle count, but higher packing data are not: see the explicit [same-score/H collision](https://github.com/eliottcassidy2000/each-problem/commit/40723fe2d9d50f644dc09a673eee249ef7d932ac).

For the Gibbs law proportional to exp(β c₃), differentiation of this finite partition function gives

dρ/dβ=−8 Var_β(c₃)/[n(n−1)(n−2)]<0

at any finite β (n≥3, transitive and cyclic examples). At β=0 signs are independent and ρ=0. As β→∞, score variance is minimized. At odd n regular cyclic tournaments exist, giving ρ→−1/(n−2). At even n minimum ||s||²=n by deletion of one vertex of a regular (n+1)-tournament, so ρ→−1/(n−1). At β→−∞ transitive boards dominate, yielding ρ→1/3 (not the PSD upper bound 1/2). For odd n the low-temperature cut covariance vanishes, because every configuration has zero score vector, while the cycle eigenvalue becomes n/(n−2).

This is a two-eigenvalue exact mode law and a monotone covariance crossover, not a claim of a flat full covariance spectrum or of quantum antiferromagnetism. Mean absolute single-arc flip sensitivity is indeed constant by vertex permutation symmetry; that scalar isotropy does not imply K is scalar. It is the same distinction as the [pointed Burnside](https://github.com/eliottcassidy2000/each-problem/commit/a3098563d95d315556c9757e6bfc380a86ad84f1) and [named root register](https://github.com/eliottcassidy2000/each-problem/commit/57a899238f69f362f57e1e15cfde9541a1677c2c).
