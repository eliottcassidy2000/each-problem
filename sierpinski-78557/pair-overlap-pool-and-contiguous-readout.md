# Pair-overlap pooling certifies the 36-phase cover

This is a continuation of the [marked exponent-trie note](./marked-exponent-trie-and-fractal-cover-readout.md), using the [30 arithmetic candidates with a fixed two-step Rule 90 shadow](https://github.com/eliottcassidy2000/math/blob/ee601c9f503fcb066c8493fa3b0a25152cb930f9/research/sierpinski-78557-exact-arithmetic-rule90-shadow-fiber.md). In this problem k varies and the guard primes are fixed. This is not the [fixed-k, varying applied guard set](./marked-deletions-pascal-sidecar.md) model.

Let c_i count named guard hits at phase i. The pair read is U=Σ_i binom(c_i,2), not Σ_i c_i and not the number of odd phases. If T=Σ_i c_i, there is an exact one-sided identity

    U−T+36 = # {i : c_i=0} + Σ_{i:c_i≥3} binom(c_i−1,2).

This follows at each phase from binom(c,2)−c+1=(c−1)(c−2)/2. In particular U=T−36 certifies no holes, and also no triple overlaps. If all seven guards occur then T=18+9+12+3+2+1+4=49 is predetermined; the target U=13 certifies coverage. Even without testing that all are active, *U alone* distinguishes the actual cover from all other candidates in this specified shadow. The matching witness has multiplicities (23 single, 13 double). The other 29 pair counts, in increasing k, are

    21,14,8,9,14,21,33,18,9,5,28,8,29,32,4,
    4,22,21,21,28,9,0,18,17,16,18,12,4,28.

The pool can be computed without scanning phases if the seven guard classes are known: each pair of residues either disagrees mod gcd of their orders and contributes 0, or contributes 36/lcm of the orders. The total hit count T does not suffice: k=4350799 also has T=49, but U=21 tracks its four holes and four triple overlaps. The proposed single read is a *pooled count*, not a single physical bit or a replacement for arithmetic knowledge of intersections.

There are two sharply different address restrictions:
1. A contiguous circular run of seven phases is optimal (as for unrestricted individual reads). The unique optimal run starts at 16, covering 16 through 22.
2. A Cartesian rectangle in Z/4 × Z/9 needs all four mod-4 columns. For each omitted column, there is a false candidate whose holes lie entirely in that column: k=88411321, 28098731, 4350799, 107091437 respectively. With all four columns, the best rectangles use two mod-9 bands. Thus the rectangle minimum is eight cells, attained by 16 choices of the two bands.

Replay from the linked census: for each of census(2).lifts compute c_i by testing each of [3,5,7,13,19,37,73] against k·2^i+1. Evaluate Σ c_i(c_i−1)/2. Mark holes by c_i=0. For all lengths 1..36 and start positions 0..35, accept a window iff it hits a hole of every false candidate. For rectangles, the four counterexamples above eliminate every proper mod-4 projection, and direct checking of the nine singletons and 36 pairs gives the mod-9 result. No primality assertion about untested k or guard sets is used.
