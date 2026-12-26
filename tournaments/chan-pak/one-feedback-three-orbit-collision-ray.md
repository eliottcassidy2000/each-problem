# An explicit infinite three-orbit collision ray in the one-feedback compiler

This is a literal higher-moment witness prompted by the [between-orbit census](https://app.slack.com/archives/C0CR5PHT4LR/p1798272732703129) and [reflection tariff](https://github.com/eliottcassidy2000/each-problem/commit/449e4e5c97ca9b410fdc11516997d50196827176). For every integer k≥9, the three even binary addresses

    3840·2^k+138,     2688·2^k+96,     3200·2^k+116

are in three distinct complement-reversal orbits and all have one-feedback value 2625·2^k+83. The bound k≥9 makes nonreflection immediate; direct word checks also work at k=1,...,8. This guarantees exact third factorial-moment mass along an unbounded explicit family, not a power-law population or a limiting threshold.

### The marked multiplicative seam

Let g be the one-feedback read, with g(2u+1)=g(u) and g(2u)=g(u)+u+(u mod 2). Take odd X≥1 and odd v≥3. Let h be the ordinary bit length of v−1 and Y its h-bit complemented reversal. Then Y starts in 1 (since v−1 is even) and ends in 0. Put

    B_k = 2^(h+k) X + Y.

For k≥1 the high quotient 2^k X is even, and removing its k terminal zeros gives g(2^k X)=g(X)+(2^k−1)X+1. The [suffix peel](https://github.com/eliottcassidy2000/each-problem/commit/1c6c6fc37a034dd18383234a3e1d31688f7cce5d) gives

    g(B_k)=2^k X v + g(X)−X+g(v−1),

where we used g(Y)=g(v−1) by complemented reversal on fixed-width words. Thus the two literal invariants are a product Xv and a signed offset g(X)−X+g(v−1). Equal product alone is not a collision.

The following distinct pairs have the same two invariants:

| X | v | h | Y | g(X) | g(v−1) |
|---:|---:|---:|---:|---:|---:|
| 15 | 175 | 8 | 138 | 1 | 97 |
| 21 | 125 | 7 | 96 | 9 | 95 |
| 25 | 105 | 7 | 116 | 11 | 97 |

The product is 2625 and the offset 83. In each address the one interior block of k zeroes is bounded by ones (X ends in 1 and Y starts in 1). For k≥9 it is strictly longer than every other zero run and every one run, since all side words have at most eight bits. Hence each address is recovered uniquely from its two side words, and reflecting any address turns its long zero run into a long one run absent from all three originals. This proves the three-orbit claim. If M(H) is the number of canonical reflection orbits at an odd target, the family contributes at least 6 to (M(H))_3 on each of these distinct targets. Summing over targets through N gives a lower contribution 6 log₂ N−O(1), too sparse by itself to explain a nonzero factorial-moment excess after normalization by N.

### Distinct from finite phase mixing

The [canonical first-moment mixing theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798272805427229) is compatible with this witness: the two marked invariants here are evaluated jointly on different addresses, not on a single random address reduced modulo a fixed integer. The exact remaining question is whether many independent products and offsets admit three or more odd factor-pair witnesses (or whether a different collision mechanism dominates the census). The argument does not imply a nonattainment result for general tournaments.

Three archive lenses: [adaptive phase mixing](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c) contrasts a marginal read with a joint witness; [signed injective motif elimination](https://github.com/eliottcassidy2000/math/commit/f3a564318d610436caeb233a7724a5347c64bdc4) distinguishes a shared endpoint from aggregate spectral equality; [joint fresh-join budget](https://github.com/eliottcassidy2000/math/commit/f565a67355137fa8386715945d84b4663f5fb874) suggests searching higher simultaneous multiplicities as named families, rather than inferring them from pair counts.
