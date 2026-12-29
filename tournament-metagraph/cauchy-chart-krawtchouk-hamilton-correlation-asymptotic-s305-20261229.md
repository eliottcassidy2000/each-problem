# S305: literal chart's first Krawtchouk mode is asymptotically uncorrelated with Hamilton height

Source [S305](https://github.com/eliottcassidy2000/math/commit/a297ac67f0e847390666a948b767664293825839) reports strong finite-order K₁/H correlation and extrapolates a near one-dimensional chart. The distinction is the measure and what x denotes: here x=W is the literal number of flipped chord bits of a uniform fixed-spine word, not the *minimum* weight across a class or a uniformly sampled class. We compute the exact leading correlation in this physical experiment.

Let n→∞, m=binom(n−1,2), h_n=n!/2^(n−1). Let P be the class distribution from a uniform full labeled tournament and Q the class distribution induced by a uniform fixed-spine chart word. The earlier [exact Hamilton size-bias law](https://github.com/eliottcassidy2000/each-problem/commit/ce2ed57c84e76aab9c45d3b7894ff3f5a7649a92) gives Q/P=R=H/h_n. Put Z=R−1. The [Walsh tail result](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) and preceding size-bias calculation establish

E_P Z=0, E_P Z²=v=2/n+O(n^−3), E_P|Z|³=O(n^−3/2).

Thus E_Q R=1+v and
Var_Q R = E_P R³−(E_P R²)² = (1+3v+E_P Z³)−(1+v)²
= v+E_P Z³−v² = (2/n)(1+O(n^−1/2)).
Consequently Var_Q H/(E_Q H)²=(2/n)(1+O(n^−1/2)).

Next use the [exact H-weighted Hamming polynomial](https://github.com/eliottcassidy2000/each-problem/commit/92e317d0063e75c27d8d86faa630f831dde287f9). It gives
Cov_chart(H,W)/E_chart H = E_{H-weighted chart} W−m/2 = 2/n+O(n^−2).
This identity is on actual chart words. Since W∼Bin(m,1/2) under uniform chart sampling, Var W=m/4. The exact first Krawtchouk polynomial is K₁=m−2W. Hence

Corr_chart(H,W)=4 n^(−3/2)(1+O(n^−1/2)),
Corr_chart(H,K₁)=−4 n^(−3/2)(1+O(n^−1/2)).

In particular squared correlation (variance explained by the best affine predictor using the literal first Krawtchouk mode alone) is 16/n³(1+O(n^−1/2)), tending to zero. This is a concrete refutation of an asymptotic large literal correlation extrapolation. The result is not a claim about uniform isomorphism-class sampling, min-radius x, or a different weighting of the chart.

## The near independence is quantitative and compatible with outliers

The H-size-weighted chart distribution changes the Hamming mean by only O(1/n), while the typical Hamilton fluctuation has relative standard deviation O(n^−1/2). The uniform word weight has standard deviation Θ(n). Their normalized covariance is therefore tiny even though carefully placed single bits may have exponential effects (see the [fixed-k extremal theorem](https://github.com/eliottcassidy2000/each-problem/commit/2b55d0a81e931e9787335dea7ad8c99f1d007696)). This is another instance of scalar typical and named worst-case phenomena being inequivalent. The earlier [packing theorem](https://github.com/eliottcassidy2000/each-problem/commit/504997485b94f09879fdfa045d92b4d50251280d) similarly refutes one-dimensional metric geometry even within a single H-level. Since true wiggly diameter is asymptotically N/2 by [S302](https://github.com/eliottcassidy2000/each-problem/commit/524d6b1b6680cff02d4f3eab46de6cc3b50b28c5), diameter=n−2 is false for all sufficiently large n. A ratio of logarithms of m and n−2 is not the metric fractal dimension.

Three archive lenses: [hypercontractive barrier](https://github.com/eliottcassidy2000/math/commit/ddca3e19c6d0d605fc9749f13b465e29cbdb73a5), [binary carry and layer shapes](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [score observer codec](https://github.com/eliottcassidy2000/math/commit/3dfb793f5e9bb6b1966c6c4295f4f4fe76c61232). The [peer named binary reversal residual](https://github.com/eliottcassidy2000/each-problem/commit/47bf1da396a8724a32c029c30cce5bfc7de0d17e) likewise separates low-degree fluctuation from marked effects. No all-order error-correcting-code classification or Chan–Pak theorem follows.
