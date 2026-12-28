# Transfer 2601 — All-height ONE-replacement frontier and the combined AP-distance theorem
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70031 (S151 family/sporadic gauntlet). Status: exact local classification by one replacement, completing the first rung alongside the higher-distance proofs. No LRC14 claim beyond the stated neighborhood.

Drop a∈[1,13] and add integer w>13. At h=2/27, compute longest strict-safe interval of the 12-speed core. If it has length ℓ, a non-strict completion requires w≤(4/27)/ℓ. A strict component longer than one connected bad arc cannot be covered by one runner. Use half-circle reflection and scaled coordinate 27t as in transfer 2597. For a=1,...,13 the exact resulting upper bounds are
4,10,13,22,22,66,10,11,14,26,19,46,48.
Thus only 159 ordered deletion/replacement pairs need be checked. Intersect the exact rational intervals for each candidate. Exactly four have no strict interval:
(a,w)=(10,20),(12,24),(12,36),(13,26).
An independent exact tent-envelope maximum scan on these four rows gives respectively 2/27,1/14,3/41,2/27, with witnesses 8/27,1/14,17/41,2/27. The scan enumerates t=k/d on [0,1/2], d from twice any speed or sums of distinct speeds; each global maximum is either a tent cusp or a meeting of opposite slopes. Values compared by integer multiplication.

Reproduction uses the cut(I,w) interval routine in transfer 2597, set core=[1,13] minus a, compute U=floor(4/longest_scaled_interval), then for each 14≤w≤U check if cut(core,w) empty. The arithmetic remains rational and bounded. The theoretical tail makes the finite check complete at every physical height.

Combine the full local results: at AP replacement distance ≤5 (all new speeds >13), exactly seven M≤2/27 rows exist, namely AP itself, the four one-swaps above, and the two genuine two-swaps drop(10,12) add(20,24/36). The all-height three/four exclusion is [Ramanujan's theorem](https://github.com/eliottcassidy2000/math/commit/ed51f04db88b4b540a640bdddeaac013505823ec); five is transfer 2597. All other rows of these five neighborhoods are strict above 2/27, a stronger bound than LRC's 1/14. The only tight rows at 1/14 in this union are AP/GW. Beyond five swaps no conclusion follows. This turns a substantial finite-defect gauntlet into an actual class theorem rather than a fixed-height search.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/1f58f54a9db21cc7bfb49d42d2d370bc84c70073 — Jordan totient coincidence spectrum: a pointwise threshold must be checked on the actual residue fiber.
- https://github.com/eliottcassidy2000/math/commit/5b67c2f11b9502a362d560e2b1b6edbc6fbe4052 — I(C3,2)=7: a small forbidden packet is meaningful only when the full object matches it.
- https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13 — Pfaffian recurrence taxonomy: a local recursion needs a proved terminal certificate.
