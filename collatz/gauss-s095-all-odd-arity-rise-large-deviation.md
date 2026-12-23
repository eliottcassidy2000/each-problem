# S95 continuation: critical arity d and the universal Collatz rising-block rate

**Proved for the periodic Haar valuation selector model only.** [S95](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session95_niche_recurrences_20261029/README.md) extends the ternary tree to every odd d≥3 via the unique periodic selector R in 1..h, h=ord_d(2), satisfying P(a mod h∈R)=1/d for a geometric valuation P(a=j)=2^(-j). We extend [S94's sharp conditional ternary rare-growth rate](https://github.com/eliottcassidy2000/each-problem/commit/4855ebe8da9b2a93ffd8a5a5363de0352d348eb8) to all these arities.

Define the conditioned source generating functions
[
 B_d(z)=d\frac{\sum_{r\in R}(z/2)^r}{1-(z/2)^h},\quad
 L_d(z)=\frac d{d-1}\frac{\sum_{r\notin R}(z/2)^r}{1-(z/2)^h}.
]
For a stopped full d-ary plane tree of size N=dk+1, there are k branch marks and (d−1)k+1 leaves. Conditional on ANY such named tree, all valuations are independent with the appropriate conditional distribution. The exact total division exponent A has generating function B_d(z)^k L_d(z)^(N−k). Set α=log₂3. Noncontracting multiplicative drift 3^N/2^A>1 is the exact event A<αN. Its conditional exponential rate is
[
 I_d=\sup_{0<z\le1}\{\alpha\log z-d^{-1}\log B_d(z)-(1-d^{-1})\log L_d(z)\}.
]

The formula follows by Chernoff for the upper bound and exponential tilting for the matching lower exponent: for an interior target below α choose the tilt with that mean, use the variance O(N) of the tilted independent labels to concentrate the exponent in an O(εN) interval, and undo the likelihood factor. Let ε→0. The branch and leaf count fractions differ from their limits by O(1/N). The tilted mean varies continuously and strictly from the minimum average to 2, by strict positive variance. The first branch valuation is r₀=floor(log₂ d)+1 (the first 1 in the binary expansion of 1/d), while the smallest leaf valuation is 1. Therefore the minimum average 1+(r₀−1)/d≤1+log₂(d)/d<α, giving an interior tilt for every d≥3.

## A universal sharp comparison and a large-arity limit
The unconditioned geometric source has M(z)=z/(2−z)=(B_d+(d−1)L_d)/d. Weighted AM–GM yields d^{-1}log B_d+(1−d^{-1})log L_d≤log M. Consequently for every odd finite d,
[
I_d>I_\infty=\alpha\log z_*−\log\frac{z_*}{2-z_*},\quad z_*=2(\alpha−1)/\alpha,
]
where I_∞≈0.05497947. Strictness: r₀≥2 gives B_d(z_*)≤z_*²<M(z_*), as z_*<1 and z²(2−z)<z for 0<z<1. Thus the AM–GM bound is strict at the optimizing z_* of the unconditioned source.

Moreover I_d→I_∞ as odd d→∞. On compact subintervals of (0,1], L_d→M uniformly, while B_d(z) is between (1/2)z^{r₀} and z^{r₀}, since P(a=r₀|B)=d2^{-r₀}∈[1/2,1]. Thus d^{-1}log B_d→0 uniformly. The optimizers stay away from zero uniformly: each conditional distribution puts probability ≥1/2 on its minimum, giving alpha log z−weighted log M≤(α−1−log₂(d)/d)log z+log2, and the coefficient is uniformly positive. Hence compact uniform convergence of objective functions proves convergence of suprema.

This identifies the exact universal infimum of the exponential rate over all odd critical arity selectors. It does not assert monotonicity in d, nor actual descent of every positive orbit. The affine intercept and named chronological source remain separate. The old CRT clock demonstrates coprime periods are not independence. A related peer result is [Littlewood's residue-aware inverse ball growth](https://github.com/eliottcassidy2000/each-problem/commit/c501691ab4476d5679e4f885c34e98fd56502684): preserving the child residue may sharpen geometry, whereas this theorem preserves the conditional source law of an auxiliary tree.