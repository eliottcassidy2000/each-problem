# Height-free randomized off-grid witness bound

This addresses the off-grid question raised by the [finite antipodal-selector obstruction](https://github.com/eliottcassidy2000/each-problem/commit/6a85316ae724ebbfe5ac4168713e9a2d8d4d17ab). A finite denominator bank that avoids multiples of the marked odd prime can be made blind by CRT in the cited construction. But if the true maximum has a positive gap above a proposed target, there is a height-independent randomized witness guarantee. This is not a proof that a gap exists or a universal fixed finite read bank.

Let v_i be nonzero integer speeds, reduce to their m distinct absolute values, and let f(t)=min_i ||v_i t|| on R/Z, where ||·|| is distance to the nearest integer. Suppose M=max f≥T+δ for δ>0, 0<δ≤1/2, T≥0. Then

measure{t:f(t)>T} ≥ δ^m.

Proof: choose a true maximizer t*. The Bohr set B={s: ||v_i s||<δ for each i} translated by t* lies in {f>T}, by the triangle inequality on the circle. Use the periodic triangular tent K_δ(x)=(1−||x||/δ)_+. It equals δ^−1 times the circle convolution of the indicator of [−δ/2,δ/2] with itself. Consequently its Fourier coefficients are nonnegative, namely δ sinc²(πkδ) with sinc(u)=sin(u)/u, and the coefficient at zero is δ. The coefficients are absolutely summable. Expanding the nonnegative product ∏K_δ(v_i s) in Fourier series and integrating over Haar measure leaves the tuples Σk_i v_i=0, all of whose contributions are nonnegative. The all-zero tuple contributes δ^m. Since this product is at most the indicator of B, the claimed measure bound follows. This is deterministic about measure; no independence of the runner phases is assumed.

For a fixed speed set and R independent uniform circle times, the miss probability is at most (1−δ^m)^R≤exp(−Rδ^m). Thus R≥δ^−m log(1/ε) gives success probability at least1−ε. This is a genuine off-grid data budget independent of the largest speed. It is not a claim that one random bank simultaneously certifies all infinitely many unbounded integer speed sets. Random Haar sampling is not restricted to any chosen finite rational denominator bank.

For a height-bounded bank there is a different deterministic certificate. Let g be gcd of the absolute speeds and V their maximum. Normalize speeds by g; Haar measure remains unchanged under circle multiplication by g. The normalized f is V/g-Lipschitz, so a grid of N equally spaced times on the normalized circle with N>V/(2gδ) detects a strict witness at the nearest grid point to a maximizer. Map these tests back by dividing time by g. Unlike the Fourier measure bound, this deterministic count depends on normalized speed height. The cited CRT construction rules out a fixed finite rational denominator bank avoiding the prime multiples, despite its exact marked p-grid pattern.

## Relation to the archive

- The [cap repair](https://github.com/eliottcassidy2000/each-problem/commit/5737e0a4a9c27ec427ec766f10808f7654a0e393) distinguishes the actual marked seam from an aggregate-zero residual. Here the Bohr neighborhood retains all named speeds instead of pretending independent phase motion.
- The [four-window shared-phase bound](https://github.com/eliottcassidy2000/each-problem/commit/26593d76862732941c61cca7b35f61c88e526e88) illustrates direct phase restrictions rather than independent marginals.
- The [finite entropy correction](https://github.com/eliottcassidy2000/each-problem/commit/943fa619837bfb30fdfbcab57a635a53ebc81e71) likewise uses a genuine joint quantity (mutual information) before extracting a scalar numerical bound. Here positivity of the convolution gives a controlled lower bound even when phase correlations are strong.

Independent audit checked the periodic convolution, absolute summability, strict support, gcd normalization and probabilistic scope. This gives a sufficient query count conditional on a known positive margin; it cannot certify a tight register simply from no observed violations.
