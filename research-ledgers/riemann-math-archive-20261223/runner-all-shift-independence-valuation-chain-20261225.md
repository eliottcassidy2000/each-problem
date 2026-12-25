# All-shift runner independence is exactly a valuation chain

This gives an inverse to the [suffix-character sufficiency theorem](https://github.com/eliottcassidy2000/math/commit/87b3824918629bb88fbf00f7fbb58586d0812111). Let \(v_1,\dots,v_m\) be positive integer speeds, \(m\ge2\). At each speed observe the same finite bank of nested bad bits \(\mathbf1_{\|v_i t+\theta_i\|<r_j}\), \(0<r_1<\dots<r_\ell<1/2\), with an arbitrary independent deterministic choice of shift \(\theta_i\) per speed and uniform \(t\). The entire vector of bits at one speed is one alphabet symbol.

If any radius is irrational, independence for **all** shifts is impossible even on a pair. Otherwise let \(M=\operatorname{lcm}_j\operatorname{denom}(2r_j)\) in reduced form. The following are equivalent:
1. The speed symbols are mutually independent for every choice of shifts.
2. Every pair of speed symbols is independent for every choice of its two shifts.
3. After a common ordering of speeds, for every prime power \(p^e\parallel M\), successive \(p\)-adic valuations increase by at least \(e\).

In particular there is a common order across **all** the denominator primes, not separate pairwise orders at different primes.

## Pair necessity

For a pair of speeds, cancel their gcd to obtain coprime \(a,b\). In the shift-variable covariance between radius \(r_i\) on \(a\) and radius \(r_j\) on \(b\), the Fourier coefficient at \((b,-a)\) is the product of the two single-band coefficients \(\sin(2\pi b r_i)/(\pi b)\) and \(\sin(2\pi a r_j)/(\pi a)\). This follows either by integrating first in both shifts or by the relation \(ab-ba=0\); no pointwise convergence of Fourier series is needed. Vanishing for all shifts requires that product to be zero for every \(i,j\). Thus either \(2br_i\in\mathbb Z\) for **all** radii or \(2ar_j\in\mathbb Z\) for all radii. An irrational radius rules out both alternatives. With rational radii either \(M\mid a\) or \(M\mid b\). Since \(M>1\) and the two are coprime, only one orientation is possible.

For the original pair this condition requires all \(p\mid M\) to have their larger valuation on the same member and with separation at least the indicated exponent. Order by any one such \(p\); every other required prime then follows the same order and gap condition.

## Chain sufficiency and stability

Condition on all future continuous phase characters, not just their bad symbols. The current phase is uniform on a translate of a grid of order \(q_i=\gcd(v_{i+1},\ldots,v_m)/\gcd(v_i,v_{i+1},\ldots,v_m)\). In the valuation chain every \(q_i\) is divisible by \(M\). Each arc of length \(2r_j\) consequently contains exactly \(2r_jq_i\) grid points off a Haar-null set of boundary alignments. The cumulative probabilities, hence the entire nested-symbol law, equal their uniform-circle values, independently of the future. Backward conditioning proves independence; the terminal phase is itself uniform.

More generally the grid cumulative error at each radius is at most \(1/q_i\). Taking successive differences of these nested cumulative probabilities bounds the conditional total variation of the symbol by \(\min(1,\ell/q_i)\). Sequential coupling then bounds total variation to the independent model by \(\sum_{i<m}\min(1,\ell/q_i)\), even without a valuation chain. This is a quantitative sufficiency result, not a lower bound for arbitrary fixed shifts. At one radius and one special choice of shifts there can be further aliases, as in the [180180 conductor](https://github.com/eliottcassidy2000/each-problem/commit/4d2b253adc744c42c9a8ea5592823855a9d49f17).

Archive lenses: [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee) motivate preserving the filtration, [resonant endpoint piles](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e) separate exact grid alias from changing the shifts, and [shift-averaged Huffman surcharge](https://github.com/eliottcassidy2000/math/commit/5de87a2ccc46624e6033c9945558d6cb1bffe32c) illustrates the distinct quantifier “average over shifts.” The [geometric-runner transfer](https://github.com/eliottcassidy2000/each-problem/commit/c82ced2b585d85217b489209d7427442432a3fb2) is a concrete subgroup of the resulting exact classification, not a proof of unrestricted LRC.
