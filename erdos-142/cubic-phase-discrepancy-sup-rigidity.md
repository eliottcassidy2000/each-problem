# Sup-norm stability of the cubic log-shell detector

The [one-sided signed cube reduction](https://github.com/eliottcassidy2000/each-problem/commit/ace47fa4569fb4c21ecce1b8840e4c59ceced47b) gives, conditionally on the square input, a positive bounded phase profile. The cube detects its nonconstant part by a nonnegative rotation defect. This note upgrades the earlier L² finite-band estimate to an **essential sup-norm** estimate without assuming a continuous profile.

Normalize its period to one and let c=α log 2>0, θ=log₂3 mod 1. Write A for the real 1-periodic phase, B=ess sup A, m=∫A, and
```
D=∫₀¹ (A(x+θ)−A(x))²/A(x) dx,
δ_K=min_(1≤k≤K) ||kθ||_(R/Z).
```
Assume e^(cx)A(x) has a nondecreasing representative (the same one-sided regularity supplied by the reconstructed profile). Then for any K≥1,
```
ess sup |A−m|  ≪_c  m/(K+1) + sqrt(BD)/δ_K .
```
In particular after normalizing m=1, at fixed c and bounded B this gives O_c(1/log(1/D)) for small D. No hypothesis that the actual cube defect is small is proved here.

## Positive derivative measure

In distributions μ=dA+cA dx is a nonnegative measure on the circle, since it is e^(−cx) times the derivative of the nondecreasing representative locally. Its mass is cm and its k-th coefficient is (c+2πik) times that of A. For any interval I use the positive-measure [Erdős–Turán inequality, Marks–Unger Theorem 7.3](https://www.math.toronto.edu/sunger/laczkovich_v18.pdf#page=30), rescaled from probability measures:
```
Δ := sup_I |μ(I)−cm |I|| ≪ cm/(K+1) + Σ_(1≤k≤K) |μhat(k)|/k .
```
The translated interval convention also bounds endpoint atoms by approximation. Parseval gives Σ_k |Ahat(k)|² |exp(2πikθ)−1|² ≤ BD. The points 0, θ,…,Kθ on the circle are δ_K-separated. Thus on each side of zero the j-th closest is at distance ≥jδ_K (or count the two sides together with j/2), and
```
Σ_(1≤k≤K) |exp(2πikθ)−1|^−2 ≪ δ_K^−2.
```
Cauchy–Schwarz bounds the Fourier sum in Δ by O_c(sqrt(BD)/δ_K).

The periodic Green kernel G(x)=e^(−cx)/(1−e^(−c)) on [0,1) satisfies (d/dx+c)G=δ_0 and ∫G=1/c. Thus A=G*μ almost everywhere. The values of G span an interval of length one, and every nontrivial level set is a single interval up to translating the variable. Layer cake applied to G minus its minimum gives |A−m|≤Δ almost everywhere. This step retains jumps; it does not infer uniform convergence from an L² estimate.

For the elementary logarithmic corollary, compare the distinct integers 3^k and 2^j where j is the nearest integer to k log₂3. The mean value bound for log gives ||kθ||≳3^−k uniformly. Take K=floor(log(1/D)/(4 log 3)) for D small. Alternatively near any continued-fraction denominator q of θ, K=q−1 has δ_K>1/(2q), giving the useful bound O_c(m/q+q sqrt(BD)).

## Why resonances still matter

For fixed c>0, fix small positive ε depending only on c and take A_q(x)=1+(ε/q)cos(2πqx). Then A_q'+cA_q≥0, and the exact square-scale scalar g(t)=t^α A_q(log₂ t) has zero square defect. Its oscillation is ε/q, while D is comparable to (ε/q)² ||qθ||². At infinitely many continued-fraction denominators ||qθ||≤1/q, so a universal power estimate ||A−m||∞=O(D^β) with β>1/4 is impossible even inside this monotone-profile class. This is not a lower bound for the prime-free interval problem or a claim that the logarithmic upper rate is optimal.

When the scalar reconstruction gives strip L¹ error tending to zero and its quasi-monotonicity holds, this is also a bound on the limiting relative envelope: choose comparison points just before and after a given late log time from fixed small neighboring intervals, where the strip error is small and the phase lies inside its essential bounds. Quasi-monotonicity sandwiches the original normalized value between those bounds times e^(±cη), where η is the phase displacement; let η↓0. This does not produce the square input, the signed cube mean, or the requested fixed-length equivalent for actual r₃.

Three archive connections: [the phase-halving self-affine tower](https://github.com/eliottcassidy2000/math/commit/5cd5533964f2c3d1761875138cd6007cf3b65162) suggests keeping dyadic phase rather than averaging it away; [the audited C₃×C₃×C₅ witness row](https://github.com/eliottcassidy2000/math/commit/6cdfcfdcf243923208302be9dd8731ef76cd9ca1) distinguishes a named exception from typical mass; [the odd-path/even-cycle firewall](https://github.com/eliottcassidy2000/math/commit/edc33bcb95900200776220c27591be31463d4c9a) illustrates why the positive derivative measure must be justified before transporting a cancellation law. The new bound strengthens the known detector, not the still missing estimate of its input for extremizers.
