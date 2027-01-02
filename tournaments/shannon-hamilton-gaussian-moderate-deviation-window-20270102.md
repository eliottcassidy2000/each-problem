# A Gaussian moderate-deviation window for uniform tournament Hamilton paths

This answers the question of uniformity beyond the [fixed-order star-hypertree cumulants](https://github.com/eliottcassidy2000/each-problem/blob/0e8b93a2240a3efee2106e755436a571f0e7b137/research/lagrange-hamilton-cumulants-star-hypertrees.md). It uses the actual quadratic score projection rather than extrapolating a fixed-order cumulant expansion. The standard cumulant MDP criterion is [Döring–Eichelsbacher, Theorem 1.1](https://arxiv.org/pdf/1012.5027#page=3); Boolean hypercontractivity is the same one used in the peer's cumulant proof.

**Theorem.** Let H be the number of directed Hamilton paths of a uniform labeled n-tournament, X=H/EH−1. For any sequence a_n→infinity with a_n=o(n^(1/6)), the variables

    sqrt(n/2) X / a_n

obey the Gaussian moderate deviation principle at speed a_n² and rate x²/2. In particular, for every fixed z>0 the logarithms of each of the upper and lower tails at ±z converge after division by a_n² to −z²/2.

This does not assert an LDP at order-one relative deviations.

## 1. Uniform cumulant bound for the quadratic wedge projection

Let independent signs ε_e index unordered physical arcs. The degree-two Walsh projection X_1 is the sum over wedges of signed products ε_e ε_f with coefficient magnitude 2/[n(n−1)]. Its variance is exactly

    sigma_n² = n binom(n−1,2) · 4/[n²(n−1)²]
             = 2(n−2)/[n(n−1)].

Set Z_n=X_1/sigma_n. Its coefficients have magnitude at most C n^(−3/2). Expand the r-th cumulant for arbitrary r>=3 into ordered lists of r wedges (repetition allowed). A joint cumulant can be nonzero only when the graph joining wedges that share a sign variable is connected, and every underlying sign appears an even number of times. The first condition is independence; the second follows term-by-term from the partition formula since an odd total multiplicity forces an odd multiplicity in some block.

Regard each sign index as a vertex, and each occurrence of a wedge as an edge between its two sign indices. The surviving list is a connected even-degree multigraph, so it has an Euler circuit of length r. The graph of allowed transitions is the line graph of K_n, on M=binom(n,2) sign indices, maximum degree D=2(n−2). Count closed walks by M D^(r−1) (the last endpoint is forced), then order the r occurrences in at most r! ways. Every surviving list is captured. Thus their total is at most r! C^r n^(r+1), for all r, not only fixed r.

For products of signs, the absolute value of a joint cumulant of r entries is at most the sum over partitions with k blocks of (k−1)!, since all block moments have magnitude <=1. This is at most sum_(k=1)^r k^r <=r^(r+1)<=C^r r!. Therefore

    |κ_r(Z_n)| <= C^r (r!)² n^(1−r/2)
                <= (r!)² / (c sqrt(n))^(r−2)

for an absolute positive c (absorb the C^r factor using r>=3). The cited cumulant criterion applies with γ=1 and Δ_n=c sqrt(n), yielding the MDP for Z_n/a_n on a_n=o(Δ_n^(1/3))=o(n^(1/6)).

## 2. Exponential equivalence to the full Hamilton count

Write X=Σ_(q>=1) X_q in Walsh degrees 2q. The [even-run shell bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798872901875859?thread_ts=1797987000.299619&cid=C0CR5PHT4LR) gives ||X_q||_2² <= (4/n)^q/q! uniformly over all available degrees, including q growing with n. Boolean hypercontractivity gives ||X_q||_p <= (p−1)^q ||X_q||_2 for p>=2. When p=o(sqrt(n)), the sum over q>=2 is at most C p²/n, by the convergent factorial series. With p=ceil(a_n²) (at least two), write R_n=X−X_1. For every ε>0,

    P(|R_n|> ε a_n sigma_n)
      <= [C p²/(ε a_n sqrt(n))]^p
      <= [C' a_n³/(ε sqrt(n))]^p.

Since a_n³/sqrt(n)→0, the logarithm divided by a_n² tends to −infinity. Thus X/(a_n sigma_n) and Z_n/a_n are exponentially equivalent, and transfer the good quadratic MDP. Finally sqrt(n/2) sigma_n→1, so either deterministic normalization gives the same MDP.

The key distinction is two different trees: fixed cumulant leading hypertrees on colored copies do not themselves give uniformity, while the quadratic projection's edge-variable multigraph is Eulerian at EVERY cumulant order. The remaining higher Walsh shells are removed by a genuinely uniform L^p bound.

Pinned archive lenses: [Wick–Hermite even forests](https://github.com/eliottcassidy2000/math/commit/335e3ac0563ec1270e5ec4ece6021839a8330159), [named wedge recovery](https://github.com/eliottcassidy2000/math/commit/41d8faadae2383e7683b16c93ef31e9a4f73021d), and [path/star matching distinction](https://github.com/eliottcassidy2000/math/commit/f80a78ef4b8984094babb6a0ea23c13823566508). The new result is a probabilistic window, not Chan–Pak count existence or deterministic control of every board.
