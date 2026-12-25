# Transfer 704–706: where two-thirds is exact, and a literal dimension divider

Sources: [S18r: dimension table](https://github.com/eliottcassidy2000/math/commit/f13d381f33a8731840259ceea3ff07a635936e3a), [S18s: the diagonal](https://github.com/eliottcassidy2000/math/commit/a9192358c7d7bfd883d3c08916532a67ba38e6fd), [S18t: two-thirds](https://github.com/eliottcassidy2000/math/commit/7cfc68e242ae32399c4830d5034ce5849ad9f30d). The archive compares an interpolated number near 2/3, a reported empirical depth, and an exact triangle ratio. They are not identical invariants. We isolate two literal constructions.

## All tournaments with two-thirds transitive triples

Let s_i=d_i−(n−1)/2 where d_i is the outdegree. Each transitive triple is counted once by its source. Expanding Σ binom(d_i,2), and using Σs_i=0, yields
`T = n(n−1)(n−3)/8 + ½ Σs_i²`.
Consequently, for n≥3, T/choose(n,3)=2/3 iff Σs_i²=n(n−1)(11−n)/36.

The right side is negative above 11. At n=3 through 8, 3 does not divide choose(n,3), so none occurs. The three possible orders are exactly:
- n=9: two scores 3, five scores 4, two scores 5. The squared centered score sum is four, so each nonzero centered score must be ±1 (a single ±2 cannot have zero sum). Obtain this by reversing edges (0,1) and (2,3) of the regular cyclic nine-vertex tournament.
- n=10: five scores 4 and five scores 5, because Σs_i²=5/2 is the individual half-integer minimum. Delete a vertex from a regular eleven-vertex tournament.
- n=11: precisely the regular tournaments.

This classifies actual score constraints rather than using Paley or regularity as a proxy. The [five-cycle completion ledger](https://github.com/eliottcassidy2000/each-problem/commit/bd9ffe94fe015baa2556adba13a400b99d04b743) is an instructive comparison: triangle transitivity is read by the score norm alone, whereas the five-cycle extremum also needs an edge-completion register.

## A literal dimension divider

For the [dyadic p-nacci Cantor set](https://github.com/eliottcassidy2000/each-problem/commit/bbd52da3273cf219b4d6ad6b56efbbc8e1d964ae), insert m−1 forced zeros after every binary digit. A prefix tile of old length ℓ is now a similarity of ratio 2^(−mℓ); the images retain disjoint interiors. Hence the Hausdorff dimension divides by m exactly, becoming log₂(ρ_p)/m. Removing the run constraint gives log₂(2)/m=log₂(2^(1/m)), so the m-th root of two really is a per-digit growth clock and exactly 1/m of a Hausdorff dimension. This operation differs from numerically square-rooting the coordinates of a set. In particular, it gives no reason to identify the archive's interpolated D(√2) with a group-order ratio.

Three archive lenses: [graphic-rank sidecar](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L9150-L9158) is a different case where ranking requires the missing register; [period-35 boundary clock](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L38828-L38836) illustrates a genuine inserted timing scale; [metallic mean versus up-Laplacian](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63377-L63383) marks the need to specify the observer before comparing constants.
