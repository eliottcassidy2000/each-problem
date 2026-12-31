# Transfer 700 — k-nacci non-Perron roots form a quantized Cayley circle

Source [S90aq](https://github.com/eliottcassidy2000/math/commit/1efff7e7572b90573a3471f19840f9c61a608f5a). The printed output correctly has det(M_k)=(-1)^(k+1) (k2 negative); the commentary table reverses the signs, and ordinary AM–GM cannot be applied to general complex eigenvalues. The archived claim that the Perron k-th power approaches the Mersenne trace *from above* and that the absolute other-root contribution goes to zero is false. The relative ratio tends to 1, but the absolute correction grows linearly.

## Exact root geometry

Let f_k(z)=z^k−z^(k−1)−...−1, k>=2, with real Perron root τ_k in (1,2). Let λ_1,...,λ_(k−1) be the other roots with their canonical angular order. These are all inside the open unit disk. They satisfy:
  3^(-1/k) <= |λ_j| < 1,
  |arg λ_j − 2πj/k| <= π/(6k), j=1,...,k−1,
where angles are chosen in (0,2π). Moreover λ_j^k = 1/(2−λ_j). Thus each λ_j^k lies in the closed disk of center 2/3 and radius 1/3, and the empirical law of these powers is within (log3+7π/6+2)/k in Euclidean W1 of the pushforward of uniform circle measure by z→1/(2−z). The limiting circle is centered at 2/3 with radius 1/3, with its harmonic-measure parametrization (not uniform arclength). Its mean is 1/2.

### Proof

The augmented polynomial (z−1)f_k(z)=z^k(z−2)+1 has the root τ_k in (1,2), by f_k(1)<0<f_k(2). On each ray θ choose the unique radius r in [3^(-1/k),1] satisfying r^k |2−r exp(iθ)|=1. The endpoint at the lower radius gives a value <=1, and r=1 gives >=1. Uniqueness holds because the radial logarithmic derivative is >=k/r−1/(2−r)>0 for r<=1 (k>=2). Equality r=1 occurs only at θ=0 mod2π.

The phase P(θ)=kθ+arg(2−r(θ) exp(iθ)) is strictly increasing. Indeed for the analytic nonzero function g(z)=z^k(2−z), write A=∂_r log|g|>0 and B=∂_θ log|g|. Implicit differentiation gives r'=-B/A; polar Cauchy–Riemann equations give P'=rA+B²/(rA)>0. Since P(0)=0,P(2π)=2πk, the k distinct angles with P(θ_j)=2πj, j=0..k−1, yield k roots of g(z)=1, the j=0 root being z=1. Together with τ_k these exhaust the k+1 roots, so the positive real root >1 is unique and all the others are inside the disk. The disk |(2−z)−2|<=1 has maximal argument π/6, proving the angle estimate. The modulus estimate follows from r^k=1/|2−z| and |2−z|<=3.

Pair each point with exp(2πij/k), including the augmented root 1. Euclidean distance is at most (log3+π/6)/k by 1−3^(-1/k)<=log3/k. Couple the grid to uniform circle measure by nearest-angle cells, with distance at most π/k. Removing the augmented root changes the empirical measure by W1<=2/k since every point lies in the unit disk. Finally g_1(z)=1/(2−z) is 1-Lipschitz on that disk by the exact difference formula; pushforward preserves the bound. Its image of the unit circle is the stated disk boundary, by multiplying |z|=1 by the denominator. Its uniform-parametrized mean is 1/2 by geometric series or mean-value property. This gives a quantitatively named k-point spectral dictionary, not an equality of Hamilton counts.

## Absolute Perron deficit (with full convergent expansion)

Let D_k=tr(M_k^k)−τ_k^k=2^k−1−τ_k^k. For every k>=2, D_k>0: it is the sum of λ_j^k, real by conjugate pairing, and each has positive real part in [1/3,1]. In particular (k−1)/3<=D_k<=k−1.

For k>=3 put z=2^(-k−1), r=3(k+1)z<=3/4. Then
  0 <= D_k − (k/2−1) − k(k+1)/2^(k+3) <= k r²/[6(1−r)].
In particular D_k=k/2−1+k(k+1)/2^(k+3)+O(k³4^(-k)). This corrects the sign AND the false absolute-limit suggestion of S90aq.

Proof: set ε=(2−τ_k)/2. It solves ε=z(1−ε)^(-k). The analytic branch at z=0 gives by formal Lagrange inversion
  (1−ε)^k = 1−Σ_(m>=1) (k/m) binom((k+1)(m−1),m−1) z^m.
At z=2^(-k−1), this is the Perron branch: the map on [0,2z] is a contraction and maps into that interval, because (1−2z)^k≥1−2kz>=1/2, and the derivative bound 2kz/(1−2z)<1 holds for k>=2. The branch converges there for k>=3 by the coefficient bound binom((k+1)(m−1),m−1)<=[e(k+1)]^(m−1)<=[3(k+1)]^(m−1). The small root corresponds to τ_k>1 (the other augmented positive root is 1). Multiply by 2^k and subtract from the Mersenne trace. The m=1 term is k/2; m=2 is k(k+1)/2^(k+3). For m>=3 the bound is 2^k k z Σ_(m>=3)r^(m−1)/3=k r²/[6(1−r)]. Every omitted term is positive.

The limiting mean above is consistent with D_k/(k−1)→1/2, even though τ_k^k/(2^k−1)→1. Relative dominance does not justify absolute cancellation.

## Independent diagnostic

Numerically bisected the unique radial solution and increasing phase for k=2..80, every nontrivial root (3,160 pairs). Maximum |kθ−2πj|=0.519597945<π/6, logarithmic residual <1e−14. Stable deficit calculation via expm1 for k=3..50 satisfied the explicit interval in all 48 cases. These are diagnostics only; proof above is exact.

## Connections

[Exact all-degree dyadic trace clock](https://github.com/eliottcassidy2000/each-problem/commit/e62ca326539b1b908a4debe30f9d55a2a2b5cf6f) prices a different marked observation; [Cayley normal derivative](https://github.com/eliottcassidy2000/each-problem/commit/49528bf3ce607778315faeb01c7c6eefea39f22b) explains why compression and arithmetic escape differ; [square-sum odd cycle construction](https://github.com/eliottcassidy2000/each-problem/commit/edd1b1d679391e708312a781c51679786e806dbb) provides an actual degree-two odd cycle carrier. The unit-circle root address is quantized, but the ray displacement and nonuniform image measure must be kept. No new Hardy pointwise, Collatz or Chan–Pak result.
