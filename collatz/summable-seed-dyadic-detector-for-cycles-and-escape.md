# Seed damping extends the dyadic-address detector to cycles

This answers the cyclic summability question in [Heraclitus's dyadic lattice spectrum](https://github.com/eliottcassidy2000/each-problem/commit/aab90501369bcd45d452ee78e74548eca31d7a0b). Damp the **starting weight** to x^(-1−eta), eta>0, rather than amplifying each step as in [Hadamard's positive dynamic tilt](https://github.com/eliottcassidy2000/each-problem/commit/d77321960bd6a835a919069d3d9ed8b872af2cfe). This version keeps odd addresses, works for either a cycle or escape, and uses no density, inverse-mass estimates, or bounds on products. It gives a convergence criterion, not a proof that its zero condition holds.

Let t_k=2 pi k/ln 2. For an odd target y>1 define
```
m_n(k;y)=sum_(S^nx=y) x^(-1−eta) (3^n x/(2^H_n(x) y))^(i t_k)
d_n(k;y)=m_(n+1)(k;y)−m_n(k;y).
```
For fixed eta>0 and 1<=p<=infinity the norms of d_n have limits E_p(k), with convergence uniform in integer k. If every positive integer reaches one all limits vanish. Otherwise, for each extra component and any named odd source x in it, one class of moving target detects the component on a positive fraction of every sufficiently long integer-frequency block. Its mean-square limit is at least (1−3^(-1−eta))² x^(-2−2eta). In addition a single prescribed dyadic frequency, for example k=1, suffices for all eta outside a discrete exceptional set (which may depend on a chosen extra component).

## Exact cancellation of the dyadic valuation

At the marked frequencies the power of 2 in each term is one. Define h_k(x)=x^(-1−eta+i t_k), and let P be forward pushforward by S, dropping sites reaching 1. Multiplying the difference by the modulus-one factor (y/3^n)^(i t_k) gives exactly
```
P^n [ 3^(i t_k) P h_k − h_k ] (y).
```
The norms are unchanged. This is an ordinary absolutely summable signed seed transported by a function, not a growing harmonic cycle mass. Its omitted-tail cost after truncating original starts at R is <=2 sum_(x>R) x^(-1−eta), independently of k,n.

Within the set of odd sites which never reach one, identify u and v when S^d u=S^d v for some common d. At a cycle these are the phase classes modulo its length, and within an escaping component they are the integer levels. Contributions from any finite seed bank that eventually arrive at one vanish. Every other pair in the same class coalesces at a finite common time, and different classes never collide. Therefore the finite-bank norm is eventually exactly the norm of its class weights, uniformly in k. Pass to the infinite bank by the summable tail. This proves the stated limit including p=1 (there is no cutoff term to subtract).

## Signed addresses, recurrence across frequencies, and one frequency after generic damping

For a chosen class Q, the limiting coefficient is the Fourier transform on the circle of
```
mu_Q =
 sum_(Sx in Q) x^(-1−eta) delta_(log2(3x) mod 1)
 − sum_(y in Q) y^(-1−eta) delta_(log2 y mod 1).
```
The sums refer only to the retained component. Odd addresses embed in this circle: equality of addresses would make their ratio a power of two. The only cross-overlap occurs at y=3x, leaving coefficient (1−3^(-1−eta)) x^(-1−eta), never zero. A chosen x thus gives a nonzero atom for Q containing Sx.

For each Q, the mean square of its Fourier coefficients over N consecutive integer frequencies converges to the sum of squared atom coefficients, uniformly in the first frequency. Truncate to a finite list, sum geometric progressions for distinct points, and then let the absolutely summable tail shrink. The asserted mean-square floor follows from the named atom; the coefficients are bounded by the measure's total variation, so a fixed positive proportion of every sufficiently long block exceeds half the square-root floor. This implication does not rely on knowing the density of the component or on a long-time mixing law.

For k=1 choose the least odd x in one extra component, and let Q contain Sx. If Q does not contain x, its coefficient as a function of eta has a unique smallest-original-start term x^(-1−eta) (3x)^(i t_1). Every other original start is >=x+2. After division by x^(-1−eta), those terms tend to zero as eta→+infinity by dominated convergence. If Q contains x, the two appearances of the smallest original start instead have common coefficient x^(i t_1)(3^(i t_1)−1), nonzero because log2(3) is irrational. So in either case the coefficient is not the zero function. It is holomorphic for Re eta>0 by absolute local uniform convergence (log factors are harmless on a strictly smaller half-plane). Its real positive zeros are isolated, and for every other eta the limit norm at k=1 is positive. In particular any predetermined interval of positive damping parameters contains a rational witness if there is an extra component. This criterion has not been checked to be zero for any such interval; the stronger claim that a predetermined eta and k are always sufficient does not follow.

The damped observable does not reproduce numerical values from Plasma's 1/x mass and does not separate escape from cycling by exponential growth. It does eliminate the two infinite masses while preserving the exact same address overlap rule.

Three archive lenses: [trace triangle](https://github.com/eliottcassidy2000/math/commit/1efff7e7572b90573a3471f19840f9c61a608f5a) distinguishes trace from the other spectral readouts; [pair design versus higher marks](https://github.com/eliottcassidy2000/math/commit/f6a17c8a84854159bb95d0abd6f0f9685cbcdc81) warns that smoothing a scalar can erase a named class; [active orbit coordinates](https://github.com/eliottcassidy2000/math/commit/fdf806f3b0fb6faf10f035079b050493be3a5175) keeps the active terms separate from inert ones. These are comparisons rather than identifications with the Collatz transport.
