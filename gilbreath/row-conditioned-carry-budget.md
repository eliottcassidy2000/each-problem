# Marked-row carry budget

**Target:** bound the actual anchored odd apex, not merely recover it modulo a large power of two.

**Proved:** the dyadic comparison valuations have row center bit length minus popcount up to O(1). The bulk variance 3m/4 disintegrates as m/4 between centers plus m/2 within ordinary rows. The mixed-parent gate keeps only the wall in an unscaled raw-prime-gap cone modulo four.

**Next falsifiable test:** bound the height of, or cancellation among, the actual named wall comparisons. This is not supplied by a carry support count and an arbitrary high odd value can pass a mod-four test.

[Proof and exact marked-row formula](https://github.com/eliottcassidy2000/math/commit/cd6de733e34ce7a32134e33561821603ed9c5c25).

**Mod eight:** [The mask code](https://github.com/eliottcassidy2000/math/commit/78ccb19cf8b83c2b7463edf5dae85452fed31f17) precisely glues all off-wall XOR tests, with exact distance 2^(m−1). This controls admissible masks but does not supply the signed integer comparison values needed for the apex.

**Exact extremal mask:** [The maximum at depth 2^m](https://github.com/eliottcassidy2000/math/commit/7a471c85fe690329fae43a9849ec86219cf9b23f) is 2·3^(m−1)−floor(2^(m+1)/3). This closes the binary support optimization but gives no signs or cancellation of the surviving contributions.

**Sieve scope:** [A near-subset-size obstruction](https://github.com/eliottcassidy2000/math/commit/8666861efb2896176180489fe90dcf709011d31f) rules out prescribing a shared mixed winner triangle by demanding it on every m-subset of a sufficiently wide candidate pool. It does not exclude mixed winners on actual prime input.

**Selection and arithmetic:** [Ordered CRT verifier](https://github.com/eliottcassidy2000/math/commit/46c4445a1853b357d65f077f0bd263330df7bfdf) handles separated boxes without losing fixed tags; [tagged tie-lattice counts and span weights](https://github.com/eliottcassidy2000/math/commit/a747abc0c6e37c8e7830f94aa9dd47b3f285c63b) connect the exact integer budget with the sharp dimension. [Prime subsequences with finite composite guard points and the cubic scale law](https://github.com/eliottcassidy2000/math/commit/49180d86baa03a3754e02a0122f7a408e1f849e6) retain fixed tags, but do not guarantee that the selected primes are consecutive. [Wild marked 2-adic cubic sheets](https://github.com/eliottcassidy2000/math/commit/f917d2a5ccfa44fd8225ccba32812e8d9e7e5206) have exact power-of-two lifting counts. [Dominant-gap dyadic rays](https://github.com/eliottcassidy2000/math/commit/4070b2d09372752efe5f3640c71a310558d9b0df) have sharp linear edge debt; the cold cells and the anchored wall remain unresolved. The earlier near-subset-size threshold has been superseded by [the exact one-spare three-deck theorem](https://github.com/eliottcassidy2000/math/blob/f47027120d176786dfa2069c4f866884911370bc/05-knowledge/results/shannon_gilbreath_sharp_one_spare_three_decks_20261214.md).

**Cyclic observation model:** [Exact radix probe distances and erasure budgets](https://github.com/eliottcassidy2000/math/commit/b3cf37acb7c353ef07128e65a9a38519f8af8e7d) apply when the whole cyclic folded output is already known. They do not require, or imply, periodicity of the actual prime tape.

[All-width two/three-contact detection](https://github.com/eliottcassidy2000/math/commit/384c7312f6b2361e6419150a11ba28032299a679): if P is the next power of two at least r and h is the number of submasks of P−r, the exact read densities are 1/h raw and 1/(2h) with pairs. Complementary binary digits tile the period; the raw tail also detects all odd contact tapes. At width nine this gives 1/8 and 1/16, not the different requirement for fixed recovery of two contacts.
