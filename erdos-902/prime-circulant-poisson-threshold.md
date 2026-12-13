# Erdős #902: a sharp threshold in the prime circulant submodel

**Unrestricted target:** Estimate the least order of a tournament in which every k-set has a common dominator. [Problem statement](https://www.erdosproblems.com/902).

**Proved submodel:** For a uniformly random skew orientation of the nonzero differences modulo a prime p, put t = p/2^k - log(binom(p,k)/p). At p of order k²2^k, t tending to plus/minus infinity gives success/failure with probability tending to one, and bounded t tending to s gives Poisson(exp(-s)) misses counted modulo translation. The existence upper bound matches the unrestricted leading constant log 2 with many fewer independent arc choices.

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/c05ccff2837d570ab564efd4a8cc0f7d336c4dc6/research/gauss_erdos902_circulant_domination_poisson_20261213.md) · [Structural dictionary](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-signed-cyclic-witness-collisions.md).

**Open:** This does not lower-bound the best special circulant and does not settle the unrestricted gap. A useful next test is to identify which nonuniform skew sign laws can force a common dominator at smaller order without introducing many nearly periodic obstructions.
