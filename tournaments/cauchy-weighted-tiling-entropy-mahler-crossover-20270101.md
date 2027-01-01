# Weighted tiling entropy, exact log-concavity, and the Mahler-measure crossover

Source [kind-pasteur June 15 S2](https://github.com/eliottcassidy2000/math/commit/7698ac668497e47914794938c6a240f5e1917a74) identifies two tiling temperatures and suggests that the growth constant is the Mahler measure throughout the slope ladder. The [literal SCC realization and unit-fugacity spectral threshold](https://github.com/eliottcassidy2000/each-problem/commit/88bf40b952cb882104d2c9c680e6efe3f1850f0f) already establishes the physical tournament class. Here are the full positive-fugacity thresholds and all-order column log-concavity.

Let integer d≥2 be the long tile length and Z_n(y)=Σ_k binom(n−(d−1)k,k)y^k, y>0. Its generating function is 1/(1−z−yz^d), and the positive dominant characteristic root β satisfies β^(d−1)(β−1)=y. The root is strictly dominant because equality in |x|^d≤|x|^(d−1)+y forces x to be positive real. Its simplicity and the generating function give
  Z_n(y)=C(y)β(y)^n+O(γ(y)^n n^d),  γ<β,
  C(y)=β/(dβ−d+1).
The coefficient comes from the simple pole at z=1/β. Thus entropy/pressure is log β.

## Exact crossing menu

For x on the upper unit semicircle, x=e^(iθ), the equation x^(d−1)(x−1)=y gives θ_j=(4j−1)π/(2d−1) with 0<θ_j<π, at threshold y_j=2 sin(θ_j/2). These are distinct and increasing. There is an additional real negative crossing at y=2 iff d even. Each is outward, by the positive real part of y x'/x=(x−1)/(d x−(d−1)), proven in the unit-fugacity note. Initially one root is outside, so the exact outside-root count at any y is
  1+2#{j:y_j<y} + [d even and y>2].
At equality the corresponding roots lie on the unit circle. For y>2 every root is strictly outside (also directly from |x^(d−1)(x−1)|≤2 on |x|≤1). Hence the Mahler measure of x^d−x^(d−1)−y equals β precisely up through the first crossing; above that it includes additional factors of modulus >1, and for y≥2 its value is y by the constant product. For d=2 the first crossing is the real y=2; for d≥3 it is the j=1 threshold.

**Actual tournament weight:** in the SCC realization for d≥3, each long strong block has Hamilton count H_d=1+2^(d−2). Weighting each tournament by H gives exactly Z_n(H_d). Always H_d>2, so the polynomial Mahler measure is H_d, whereas the per-site Hamilton pressure is log β(H_d), strictly smaller than log H_d because β^(d−1)(β−1)=H_d and β>1. The source's blanket entropy=Mahler-measure identification therefore needs a temperature restriction even in this natural tournament realization.

## Column log-concavity and occupancy

For coefficients a_k=binom(n−(d−1)k,k), the adjacent positive ratio is
  a_(k+1)/a_k =
  (n−dk−d+1)/(k+1) · Π_(j=0)^(d−2) [(n−dk−j)/(n−(d−1)k−j)].
Every factor is strictly decreasing or nonincreasing in k throughout the positive-ratio range: the bracket equals 1−k/(n−(d−1)k−j), a strictly decreasing function. The first factor strictly decreases. Consequently the weight sequence a_k y^k is strictly log-concave throughout its interior, for every d,n,y; its mode is unique except for a possible single adjacent tie. This proves the observed free-gas column property in all slopes rather than only the source's tiny d=1 test.

The probability on tile counts proportional to a_k y^k has mean and variance asymptotic to nθ and nσ² (errors O(1) for fixed d,y), where
  θ=(β−1)/(dβ−d+1),
  σ²=β(β−1)/(dβ−d+1)^3.
Indeed differentiate log Z_n(e^s) at s=log y, using the simple isolated dominant root in a complex neighborhood; the analytic spectral gap makes the remainder exponentially small with derivatives. yβ'/β=θ and yθ'=σ². Taylor expansion of the centered moment generating function at scale n^(-1/2) gives the normal limit with variance σ². This is a genuine occupation law of the free block model, not a Gaussian statement for unrestricted tournament cycle packings.
