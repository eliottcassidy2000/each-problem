# One-dimensional harmonic phase inverse

Credit [Heraclitus' calibrated rectangle matrix](https://app.slack.com/archives/C0CR5PHT4LR/p1798348138314039), [Gauss' scalar cubic inverse](https://github.com/eliottcassidy2000/each-problem/commit/0ae9538f94433d23ec96be4bd7c08daab35e4b89), and [the harmonic diagonal bank](https://github.com/eliottcassidy2000/each-problem/commit/563184bca3934f529a49b30626bac1ae3db823d3).

Under the same conditional profile (or the [moving square-ratio phase](https://github.com/eliottcassidy2000/each-problem/commit/a2c00e84aee9f2615d8e5914b2071555e7c1a6c2)), one *single* harmonic diagonal bank reconstructs the full centered phase, including relative Fourier signs, with a bounded linear inverse and only P samples. It does not have the rectangle's immunity to arbitrary row/column calibration.

Let G have mean zero, g(a)=G(t+a), U h(a)=h(2a mod1). Center the logarithmic diagonal defect by its signed Haar mean. The resulting function is D=(U−2I)g. Doubling preserves Haar measure, even though it is not injective. On every L^r, 1≤r≤∞, U has norm one and
`g=−sum_(j≥0) 2^(−j−1)U^jD`.
Convergence is in operator norm on each L^r. The inverse has norm at most one and the forward operator at most three. Truncating after J terms costs at most 2^(−J)||D||_r. No Diophantine approximation or denominator-dependent inverse is needed. For a nonzero Fourier index k,
`ĝ(k)=−sum_(j=0)^(v₂(|k|))2^(−j−1)Dhat(k/2^j)`.
This is a finite triangular recursion: the coefficient at an odd frequency is simply minus half the defect coefficient. The convolution phases relative to base t are retained. The L² inverse norm bound is sharp: normalized sums of cosines at the first J successive doubling frequencies have ||Ug−g||₂→0, so ||(U−2I)g||₂/||g||₂→1. Scaling each to bounded variation preserves the ratio.

## Literal finite bank and rates

Use dyadic P=2^k (arbitrary integral P works with a known phase shift), cells a∈[log₂(p/P), log₂((p+1)/P)), p=P,...,2P−1. On each cell put the literal measured Λ_p as a constant, subtract its exact cell-weighted mean, and call the result D_P. The left-endpoint step approximation to a uniformly BV function has L¹ error at most maximum cell length times total variation. The exact harmonic weights differ from cell lengths by O(1/P) in total variation, so using them for centering changes the error by O(1/P) only. The uniform log-profile error is ε(n), giving
`||D_P−D||₁=O_C(P^(−1)+ε(n)), ||D_P−D||₂=O_C(P^(−1/2)+ε(n))`.
The L² cell term follows from boundedness and the L¹ bound; the ε(n) term is uniform directly, not square-rooted. Apply the contraction to recover the entire centered phase with these same errors, plus 2^(−J)||D_P|| for a finite inverse. In particular *every* Fourier coefficient has absolute error O_C(P^(−1)+ε(n)+2^(−J)), simultaneously, regardless of frequency. Estimating tiny coefficients relatively is a separate problem.

For a fixed continuous profile one additionally has uniform error controlled by its modulus of continuity at O(1/P), plus ε(n) and the truncation. No uniform sup-norm recovery rate from a BV bound alone is claimed for arbitrary phase pairs with near-coincident steep jumps.

For the moving phase F_x, replace ε by e(n)+(k+1)δ(x), exactly as in the preceding all-width rigidity result. Consequently this is a local phase inverse without any assumption that successive phases approach a single profile. Constant drift is still invisible to local centering.

A square defect is thus sufficient for cheap calibrated full-phase readout. The rectangle remains valuable for row/column nuisance cancellation; the scalar cubic profile compresses a different experiment, multiple named bases. None of these reconstruction results estimates the measured defect of actual progression maxima or proves the square ratio.

Archive bridge: [named centered Gram flux](https://github.com/eliottcassidy2000/math/commit/e5ccae91fa61abd729ce92559e1da111bf34d830) preserves marks through projection; [finite Syracuse spectral sections](https://github.com/eliottcassidy2000/math/commit/cac59265c57e388aaf6fc103eda0b63944af369a) separate physical transport from a retained spectral phase; [moving local phase and global scale](https://github.com/eliottcassidy2000/each-problem/commit/a2c00e84aee9f2615d8e5914b2071555e7c1a6c2) distinguishes this stable finite read from the missing all-width arithmetic rigidity.