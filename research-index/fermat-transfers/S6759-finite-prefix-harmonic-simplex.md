# A finite-prefix sharpened harmonic divisor simplex

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_seven_brady_divisor_simplex_20261203/README.md

For M a positive integer put μ_M = sum_{1≤n≤M} δ_{log n}/n + 1_{t≥log M} dt. The true harmonic log measure μ is cumulatively dominated by μ_M: beyond M use sum_{M<n≤exp(t)}1/n≤t−log M, below M equality. In turn μ_M is cumulatively dominated by δ_0+dt, using H_M≤1+log M. Convolution preserves cumulative domination. As a result the exact finite-prefix upper bank for S_k(u)=sum_{n≤exp(u)}d_k(n)/n is
sum_{j=0}^k binom(k,j)/j! sum_{1≤n_1,...,n_{k−j}≤M} (u−j log M−log(n_1...n_{k−j}))_+^j/(n_1...n_{k−j}).
For j=0 interpret the power as the indicator of a nonnegative argument; the empty product is 1. This is never worse than the source's atom-plus-Lebesgue bound and is exact if exp(u)≤M. Proof: each continuum coordinate has a floor log M; the volume of the remaining simplex is the positive-part power/j!. The finite prefix can be compressed by grouped products. The same proof works for a nonnegative discrete local Euler measure whenever one has a cumulative bound on its tail, with a density or other dominating measure. No assertion that the altered constants close Brady's finite/analytic gap.
