# The one-apex height on a fixed-popcount slice

Use the one-apex identity H=1+Σ_{i<j}w_(j−i)b_i(1−b_j), with w_d=2^(d−1)+1[d=1]. Fix b₁=1,b_L=0. Among the m=L−2 interior positions choose exactly k ones uniformly, and put p=k/m. For m≥2,

    E H = 1 + 2^(L−1) + [k(m−k)/(m(m−1))] (2^(L−2)−2).

In fact the two endpoint-to-interior sums together contribute Σ_{d=1}^m w_d=2^m independently of p; the endpoint pair contributes another 2^m. Each ordered interior pair in the sum has mean k(m−k)/(m(m−1)). Its total weight is Σ_{d=1}^{m−1}(m−d)w_d=2^m−2. Exact enumeration of 32,764 words through L=16 checks every slice mean.

Let U_p be the binary fraction .1ξ₁ξ₂… with independent Bernoulli(p) tail, and take an independent V_(1−p) with Bernoulli(1−p) tail. Uniformly in k,

    W₁(law(H/2^L), law(U_p V_(1−p))) = O(1/L).

The rate is sharp up to constants for p in any closed subinterval of (0,1). Thus the balanced, fixed-weight slice still has the product-of-uniforms limit, but the exact mean shift is order 1/L, not the exponentially small mean shift of the unconstrained fair word.

Proof: write x=.b₁…b_L and y=.(1−b_L)…(1−b₁). Their product contains the weighted inversion part exactly; the terms with i≥j contribute at most O(L2^−L), and the adjacent corrections and constant contribute at most another O(L2^−L). Reveal the interior bits from both ends alternately. After t predecessors, the next conditional probability differs from p by at most t/(m−t). Couple it to an independent Bernoulli(p) via a fresh uniform at each reveal; for the right fraction complement the independent bit. The marginal independent tapes are independent of one another because their draws are disjoint. Up to t≤m/2, the contribution of a bit mismatch to the sum of the two fraction errors is O(2^−floor(t/2)); its expected cost is bounded by O(t·2^−floor(t/2)/m). The residual binary tail past m/2 draws, including the remote endpoint of each fraction, is exponentially small. Summing proves the W₁ bound since multiplication is 1-Lipschitz in the sum of the two coordinate errors on [0,1]².

For sharpness, the limiting-model mean is ((1+p)(2−p))/4. The difference of means is p(1−p)/(4(m−1))+O(2^−L), uniformly in k, so W₁ is at least that absolute difference. For fixed p the limit is a product of biased binary laws; only at p=1/2 are the two factors uniform. If p varies with L, the displayed estimate compares to the model at the actual p(L).

This is a probability law for marked one-apex words, not uniform tournaments or an exact integer attainment theorem. The new correction comes from the common, fixed interior weight, not from losing the named seam.
