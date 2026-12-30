# Absolute height transport cannot certify Syracuse mixing, even for compatible probability laws

Source: Plasma [L1164 and its proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L1164_height_transfer_countermodel/_proof.md), [notation](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/notation.md) and [L1162](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L1162_uniform_odd_core_decay/_index.md). The source's formal Fourier array is not claimed there to be a probability law. We modify it, rather than assume positivity of that array.

## Statement

Let a_i be independent with P(a_i=b)=2^(−b) for b≥1 and A_j their partial sums. For **each** prescribed finite m≥1 there exists one random 3-adic unit Z, using these gaps and auxiliary randomness, that agrees pathwise with X_j=Σ_{i≤j}3^(i−1)2^(−A_i) modulo 3^j through j=m. Put

    F_n(ξ,z) = | E [e(−ξZ/3^n) z^A_n] |,   |z|=1,   e(t)=exp(2πit).

For every primitive ξ (3∤ξ), twist and 0≤k<n it satisfies the genuine absolute-value split bound

    F_n(ξ,z) ≤ E F_{n−k}(ξ 2^(−A_k),z).

Here the expectation on the right just averages the deterministic function F over the k-gap height law. Nevertheless:

* sup over primitive ξ and all z is superpolynomially small, but **even F_n(1,1) is not exponentially small**.
* The marginal of Z is absolutely continuous on the units. Its untwisted primitive energy at n is 1/6 plus a summable error (eventually nonnegative error), hence total Fourier energy through n is n/6+O_m(1).
* All conductors and twists come from one positive joint probability space. The height marginal is exact at every depth, not fitted from finitely many moments.

This is **not** the Syracuse law after m. No assertion is made that the exact signed recurrences, height-column cancellations, or the deterministic carry coupling survive. It is an obstruction to inferring the desired estimate from the listed data, not a counterexample to the estimate for real offsets.

## A positive tail on the ternary tree

Let w=2^(−m) and choose a small η>0 below. At conductor j≥1 let P_j be the probability mass function of the unit

    ±2^(A'_j−2S) mod 3^j,

using a fair independent sign, fresh geometric sums and P(S=s) proportional to exp(−√s), s=1,2,… . Splitting off k independent gaps shows P_j(u)≤E P_{j−k}(u 2^(−A_k)) for 0≤k<j, by reducing the final congruence. The *random initial shift* puts mass at the fixed core u=1: use S=j, positive sign and A'_j=2j, of combined probability ≫exp(−√j)/√j by the central binomial formula.

For 3∤u prescribe real Fourier coefficients on Z₃ at frequency u/3^j by

    f_j(u)= b_j + η exp(−√j) P_j(u),
    b_j=min(η, 3^(−j/2)/(2w·3^(m/2))).

Both terms obey the same split inequality since the weights decrease. To realize the radial part, take Haar measure with mass 1−b₁ and Haar on 3^j Z₃ with mass b_j−b_{j+1} for every j≥1. Indeed a primitive character of depth l integrates to one on 3^j Z₃ exactly for j≥l and otherwise to zero. This gives an absolutely continuous probability density ≥1−η relative to Haar.

The remaining inverse Fourier series is real by symmetry, has mean zero, and has uniform norm ≤η Σ_{j≥1} exp(−√j) ≤2η by integration. Therefore η≤1/8 gives a positive probability law Y with exactly these coefficients. In particular no issue of inverse Fourier positivity is deferred to a finite check.

## Splicing through the true joint law

Use the least residue r of X_m mod 3^m. On the event a₁=…=a_m=1, of probability w, set Z=r+3^m Y. On its complement use Z=r+3^m Y₀ with Y₀ Haar. Both tails are independent of all the original gaps. This is unit-supported because r is. For n=m+j, j>0, only the first event contributes and

    F_{m+j}(ξ,z) = w |z/(2−z)|^j f_j(ξ mod 3^j).

This proves the claimed two rates and every split with k<j. For k=j or larger the target is a true row l=n−k≤m, l≥1. We need a lower bound uniform in the twist.

Write G_l(u,z) for the true complex expectation before taking absolute values, G₀=1. Memorylessness at the first gap gives exactly

    G_l(2u,z)=(z/2)[e(−u/3^l)G_{l−1}(u,z)+G_l(u,z)].

Thus max over units |G_l|≥3^(−l) by induction. The powers of two run through all units mod 3^l (order 2·3^(l−1), by v₃(4^(3^i)−1)=i+1 from cubing). Averaging over just one gap thus gives at least 2^(−2·3^(l−1)) 3^(−l) from any starting unit, still true after any other independent gaps. Taking

    η=min(1/8, 2^(−2·3^(m−1)) 3^(−m)/2)

suffices since F_{m+j}≤2wη. Splits entirely in the true rows follow by conditioning on the first k gaps. This proves all the inequalities, including across the splice.

Finally each unit at depth j has 3^m lifts to depth m+j. At z=1 the eventual radial contribution to the primitive square sum is

    3^m w² (2·3^(j−1)) b_j² = 1/6.

The cross and square errors together are at most 3^m w² [2b_j η exp(−√j)+η² exp(−2√j)] since ΣP_j=1. This proves the energy statement.

**What is lost.** The exact displayed signed equation for G is triangular in depth and determines each true row uniquely, since the self-term has modulus factor 1/2 and doubling permutes the arguments. Replacing it by the whole family of split inequalities loses this rigidity even with arbitrarily deep correct initialization. The construction depends on m. It is not one false process that agrees at every finite depth.
