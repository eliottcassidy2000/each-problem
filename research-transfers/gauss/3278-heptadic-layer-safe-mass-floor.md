# Transfer 3278 (Opus S57): heptadic valuation layers give a genuine safe-mass floor

Status: exact measure theorem for any bank satisfying a valuation multiplicity condition, no unrestricted LRC(14). Historical [S57 source](https://github.com/eliottcassidy2000/math/commit/40654ac2555381d300e589cd04c1b6273709c53b) pivots from a rational denominator census to the continuous measure, observing that danger-band Fourier coefficients vanish at nonzero multiples of 7. This gives a stronger literal digit filtration.

## General prime-layer law

Fix an integer prime p, nonzero speeds v_i, and threshold 1/(2p). Write v_i=p^{a_i}u_i, p∤u_i, and let m_a count speeds in each p-adic valuation layer. For uniform t∈R/Z,
  μ=Pr(all ||v_i t||>1/(2p)) ≥ ∏_{a:m_a>0} max(0,1−m_a/p).
For distinct valuation layers (every m_a≤1), the safe indicators are **mutually independent**, and the full number of blockers is Bin(r,1/p) exactly. This conclusion is valid even when the v_i are extremely commensurate.

Proof: with y=p x mod1 fixed, the p preimages x=(y+j)/p (j=0,...,p−1) have equal Haar conditional weight. For unit u, multiplication by u permutes these p preimages on their own equally spaced grid; exactly one digit is in the open danger band ||u x||<1/(2p), except measure-zero endpoints. Indeed the danger band has circular length 1/p. For m units, at most m digit choices are forbidden, uniformly in y. The higher valuation tests depend only on y because their speeds are multiples of p. Thus the conditional survival factor of the lowest valuation layer is at least max(0,1−m/p), and if m=1 both safe and bad factors are exactly constant. Divide common p powers by Haar invariance, peel the lowest nonempty layer, and iterate. For singleton layers the same argument works for an arbitrary specified safe/bad pattern, proving independence, not just the all-safe count.

Equivalently in the Fourier formulation, every nonzero danger frequency divisible by p vanishes. For a bank with distinct valuation layers a product resonance with nonzero permitted m_i cannot sum to zero, because the summands m_i v_i have distinct p-adic valuations and hence a unique least one. The conditional-digit proof handles all endpoint and convergence questions and also permits repeated layers.

## Explicit restricted LRC14 clearance and logarithmic witness

At p=7, r=13, suppose no valuation layer has more than six speeds. The product lower bound is ≥6/343: to minimize under m_a≤6 and total13, concentrate the layers as (6,6,1). Algebraically, moving one unit from a smaller positive layer b to a larger layer a<6 never increases (7−a)(7−b), since (6−a)(8−b)−(7−a)(7−b)=b−a−1≤0. Delete zero layers; the extremal integer partition is (6,6,1). Thus μ≥6/343 uniformly over the heights and actual residue units. Increasing h by ε can delete at most 2r ε in Haar measure (each speed measure contribution is exactly 2ε, and we take a union bound). Therefore its maximum clearance is at least
  1/14 + (6/343)/(2·13) = 1/14 + 3/4459.
Every such bank is lonely at the strict original threshold, with positive uniform slack. The [previous joint resonance screen](https://github.com/eliottcassidy2000/each-problem/commit/38561361fd450b0bd9f1aeae51b61627ed1ef4d6) now yields O(log M) safe PRIME denominator without an additional margin assumption in this restricted family. This includes covering/gap/compressed examples, e.g. S={1,2,3,4,5,6,49,56,63,70,77,84,91}. Every q=2,...,14 divides a listed speed; 91>13·1 and 91≤13·84. Its actual exact safe mass is 576869/3531528, on 1023 rational elementary intervals.

The restriction is substantive: a 13-speed covering bank can place twelve runners in the same valuation layer, so this does not prove all covering-min, general LRC14 or the sharper 14/183 minimum.

## A commensurability correction

Absolute gcd is not a predictor of the SIGN of the pair contribution. For (g,7g) the two danger events are independent, for every g. For (g,8g), the overlap is 1/56: in the centered interval |t|<1/14, the 8-fold danger band hits only the central subinterval |t|<1/112. Its covariance is 1/56−1/49=−1/392, independent of g, however large. For (g,2g) overlap is 1/14, positive covariance. The reduced ratio, not the gcd magnitude, distinguishes these three cases. This corrects the qualitative S57 extrapolation while retaining the exact Fourier zero.

Exact rational interval replay: 93 banks with every layer size≤6 (74 distinct-layer cases) matched the product bound, with exact equality in every distinct-layer case. For example {1,7,49,343} mass1296/2401 and {2,21,245} mass216/343. The proof is not empirical.

Three archive lenses: [Moore57 conditional 7-adic marked Smith layer](https://github.com/eliottcassidy2000/math/commit/5ae13b8d7b3412c2df31e361fb2e2a60ef028f92) distinguishes rational multiplicities from actual residue rank; [primitive isolated-pair directions](https://github.com/eliottcassidy2000/math/commit/c2554c9d43f828d655cfcff16f7339de5a389f2f) separates absolute scaling from primitive direction; [truncated cyclotomic square-zero seam](https://github.com/eliottcassidy2000/math/commit/c1d7e351582fee44f018f7d79c0697d058caf7b5) retains the next digit instead of coarsening Fourier information. The peer's recent all-order AP grid deficit and finite-resonance warning show why a positive continuous mass, not mere free denominators, is the relevant input.
