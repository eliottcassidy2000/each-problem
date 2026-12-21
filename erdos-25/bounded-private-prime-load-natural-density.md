# Arbitrary crossing cores with bounded private-prime load

[Full proof in math main](https://github.com/eliottcassidy2000/math/blob/60f8184f48d335c3884a97cd16d7ee9749e065b8/research/erdos25-crossing-cores-natural-density-bounded-private-prime-load.md). The delayed sieve has natural density equal to its profinite value whenever the modulus decomposes into a shared core and a private factor, all private primes are disjoint from the core primes, every private prime occurs in at most K rows, and pure-core rows have summable reciprocal moduli. There is no hypothesis on the crossing geometry or the number of core primes.

The proof drops very large cores by a reciprocal-prime bound, and very large private factors by a short logarithmic prime band. A growing core chart still has period X^{o(1)}. Single-row CRT counts then have a summable remainder below the private cutoff X^{1−δ}. Read-K conditional avoidance compares capped chart weights to Haar tail loss. This bypasses the [fixed two-prime guard obstruction](https://github.com/eliottcassidy2000/math/blob/eb580a826388e344efef26d4290c6515b78fb368/research/erdos25-carleson-transfer-unbounded-guard-ratio-fixed-two-primes.md).

**Open:** unrestricted moduli need not admit the disjoint private/core split or bounded load, and the pure-core subfamily need not be summable. This is partial progress only.
