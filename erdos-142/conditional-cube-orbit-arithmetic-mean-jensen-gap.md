# Conditional cube-orbit arithmetic mean: an exact Jensen gap

The [Erdős #142 dossier, issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) shows that the signed square-mean hypothesis gives a positive nondecreasing representative v=f+o(1) satisfying v(n²)=Av(n), A>1, in the tail. Here f(n)=log(n/r₃(n))+d log log n−B as in that issue. Its one-orbit cube test uses ordinary convergence on X_i=2^(3^i). The following weakens that test to one one-sided Cesàro inequality. It does not prove the square hypothesis or the new inequality for actual r₃.

Put t=log₂ A. Under the square hypothesis, the arithmetic mean of f(X_{i+1})/f(X_i) always converges, and its limit M is at least 3^t. Equality holds if and only if v(n)=C(log n)^t, equivalently the target equivalent holds for this shift. In particular it suffices to prove liminf of the arithmetic averages ≤3^t. The corresponding geometric average always tends to 3^t even when the equivalent fails.

## Proof

On the dense subset D={2^(-k) ln n : n an integer in the tail, k≥0} of the positive line, define W(2^(-k) ln n)=A^(-k)v(n). This is well-defined and nondecreasing: after multiplying two abscissas by a common power of two, equality or ordering becomes equality or ordering of logarithms of actual integer powers, where the claimed comparisons follow from v(n²)=Av(n). Extend monotonically to all x>0, keeping the exact D values at jumps and taking the lower one-sided value at other points. D is invariant under x↦2x and x↦x/2 since n can be squared in the tail, so W(2x)=A W(x) on the extension. W is positive and locally bounded away from zero.

P(s)=2^(-ts) W(2^s) is positive, bounded away from zero, one-periodic, and Riemann integrable (locally it is a continuous multiplier times a monotone function). The same is true of P(s+α)/P(s) for α=log₂3. Along X_i, the phase is log₂ ln 2+iα. By irrational equidistribution of this phase, with the original D values retained,
```
M/3^t = ∫_0^1 exp(L(s)) ds,
L(s) = log P(s+α)−log P(s).
```
Here replacing v by f changes the ratios by o(1) since v(X_i) grows and the ratios are bounded. Translation preserves Lebesgue measure and ∫L=0. Thus Jensen gives M≥3^t. More quantitatively, if |L|≤J then M/3^t−1 ≥ (e^(-J)/2)∫L², using the lower bound for the second derivative of exp on [−J,J]. The geometric mean claim follows by the same equidistribution, or by telescoping and boundedness.

Equality implies L=0 a.e. Every nonzero Fourier coefficient of log P then vanishes by irrationality of α, so P is constant a.e. Monotonicity of W squeezes every named value between the left and right values of the resulting continuous power law, removing any ambiguity at jumps. Conversely the power law gives equality. With v=f+o(1) this is exactly r₃(n)~n(log n)^d exp(−C(log n)^t−B). The same proof works for any integer cube-orbit base in the tail.

The previous [oscillatory integer model](https://github.com/eliottcassidy2000/each-problem/commit/48ba3a2607853ffcd9f6de693f0e50ce2c31fcb4) has a nonconstant periodic P and consequently strict arithmetic excess, despite satisfying the square test. An upper bound on the arithmetic average must therefore use more than those scalar packing axioms.

Related archive mechanisms: [Berggren shell irrational rotation](https://github.com/eliottcassidy2000/math/commit/e6342efa92fee2bba357147f17c5f2640ad6dbd5), [stationary mantissa rotation](https://github.com/eliottcassidy2000/math/commit/a92b26e073301e9095b98eee6feb92cd3b6aa8ab), and [tree-count alias separated by Smith rank](https://github.com/eliottcassidy2000/math/commit/ff87089c14f360ab9421e21a579c5b0cc5c8a617).