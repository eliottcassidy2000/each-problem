# Growing signed Walsh seams on an actual regular tournament

Let A be the skew sign matrix of a fixed n-vertex tournament. Use the [exchangeable named merge kernel](https://github.com/eliottcassidy2000/each-problem/commit/1f2c31828c787e6f7266212aea62f7b0bde82c8c) with t≥1 erased seams, finally leaving N isolated names. Assume 4t≤N. The shape and cuts are sampled independently of the vertex permutation. Let R be the normalized rectangular permanent of the t signed rows restricted to that isolated set, as in the [all-seam observer](https://github.com/eliottcassidy2000/each-problem/commit/e0f42734efbce6b7a4afb528822354ea49adbabe). Let s∞=max_u |sum_v A[u,v]|. Then for an absolute C,
```
E |R| ≤ min(1, [C(s∞/(n−t) + sqrt(t/N))]^t).
```
This controls the magnitude of conditional signed input means after averaging the actual uniform named-support bank, not only a designed balanced sign matrix. In particular, for every deterministic regular tournament s∞=0, so growing t=o(N) gives vanishing residual. It also bounds the absolute signed input expectation under the stated merge ensemble.

## Pointwise bound without exact balance

Set beta=max_i |sum_(v in I) A[u_i,v]|/N. In the partition formula a singleton block costs at most N beta, and any nonsingleton block costs at most N. The exponential formula thus majorizes the unsigned numerator by
```
t! [z^t] exp(N beta z + N sum_(j≥2) z^j/j).
```
Choose z=t/(N beta+sqrt(Nt))≤1/2. The singleton term in the exponent is ≤t and the other term is ≤Nz²≤t. Divide the coefficient bound by (N)_t≥(3N/4)^t and use t!≤t^t. This gives |R|≤[(4e²/3)(beta+sqrt(t/N))]^t.

## Averaging on the actual bank

Condition on the structural positions and the t distinct seam-tail names, but **not** on the rest of the labelled paths. Given these data the isolated set is a uniform N-subset of the L=n−t other names by exchangeability. For each fixed tail u_i, the population mean mu_i of its row over that pool satisfies |mu_i|≤(s∞+t−1)/L. Its sample mean minus mu_i has tail ≤2 exp(−N x²/2): the mgf for sampling without replacement is bounded by the independent-sampling mgf by Maclaurin's elementary-symmetric mean inequality, and the centered ±1 independent mgf is bounded by exp(lambda²/2) since its logarithm has second derivative at most one. Integrating this tail gives L^t norm O(sqrt(t/N)). The L^t norm of the maximum over t rows is at most t^(1/t) times the largest single-row L^t norm, by bounding the maximum's t-th power by the sum. Thus no additional logarithm is needed. Since t/L≤t/N≤sqrt(t/N), the pointwise bound yields the claim. Conditioning additionally on all surviving names would destroy the sample argument; only the final weighted expectation, with a prefactor bounded by one in modulus, is controlled here.

This does not bound the full high-degree Hamilton tail: the actual escort mixing can place weight on a small isolated shore or on small t, and regularity alone does not make the conditional row sums vanish.

## Three archive draws at indices 566–568

- [S90cq, square-root telescope](https://github.com/eliottcassidy2000/math/commit/8e1cf562ee7dc022c6e058da3f32d7ce0aeb2d06) keeps an additive square-root increment rather than pretending it is a multiplicative gain. Likewise the sampling fluctuation here is sqrt(t/N), separate from the score bias.
- [S90cr, conditional Egyptian-fraction arithmetic](https://github.com/eliottcassidy2000/math/commit/38853da6ebc723146174b8b8e33ae59b893c0653) separates a congruence-class argument from the unrestricted equation. Here the fixed-shape conditional result and the actual averaged regular-bank result likewise have different hypotheses; no Erdős–Straus statement is inferred.
- [S90cs, perfect-cuboid simultaneous residue screen](https://github.com/eliottcassidy2000/math/commit/ea454f21f4d383dc13fdf52d8116426c1ac2eb9d) retains a shared ambient residue instead of treating local tests as independent. Here all rows share one sample I; the maximum moment argument needs no row independence.
