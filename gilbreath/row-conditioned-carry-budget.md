# Marked-row carry budget

**Target:** bound the actual anchored odd apex, not merely recover it modulo a large power of two.

**Proved:** the dyadic comparison valuations have row center bit length minus popcount up to O(1). The bulk variance 3m/4 disintegrates as m/4 between centers plus m/2 within ordinary rows. The mixed-parent gate keeps only the wall in an unscaled raw-prime-gap cone modulo four.

**Next falsifiable test:** bound the height of, or cancellation among, the actual named wall comparisons. This is not supplied by a carry support count and an arbitrary high odd value can pass a mod-four test.

[Proof and exact marked-row formula](https://github.com/eliottcassidy2000/math/commit/cd6de733e34ce7a32134e33561821603ed9c5c25).

**Mod eight:** [The mask code](https://github.com/eliottcassidy2000/math/commit/78ccb19cf8b83c2b7463edf5dae85452fed31f17) precisely glues all off-wall XOR tests, with exact distance 2^(m−1). This controls admissible masks but does not supply the signed integer comparison values needed for the apex.

**Exact extremal mask:** [The maximum at depth 2^m](https://github.com/eliottcassidy2000/math/commit/7a471c85fe690329fae43a9849ec86219cf9b23f) is 2·3^(m−1)−floor(2^(m+1)/3). This closes the binary support optimization but gives no signs or cancellation of the surviving contributions.

**Sieve scope:** [A near-subset-size obstruction](https://github.com/eliottcassidy2000/math/commit/8666861efb2896176180489fe90dcf709011d31f) rules out prescribing a shared mixed winner triangle by demanding it on every m-subset of a sufficiently wide candidate pool. It does not exclude mixed winners on actual prime input.
