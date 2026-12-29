# S478: exact all-size carousel deletion profile

Source [S51l](https://github.com/eliottcassidy2000/math/commit/5c0950213cc47eb2920c9ce0219c975d557667ea) found the three-bad-card bound concerns H1-zero parents, not H1-positive ones. Here is an integral all-order family in the archived TT complex.

Let R_(2m+1) be the cyclic interval tournament, arcs i→i+j for 1≤j≤m. For any nonempty retained subset S of size k, order its sites cyclically and include the closing gap (for k=1 this is n). If largest gap exceeds m, all survivors lie in the complementary clockwise interval of length at most m and are transitive, H1=0. Otherwise every consecutive retained arc including closing arc is forward, so the survivor is strong and round, with TT H1=Z by the [sparse star theorem](https://github.com/eliottcassidy2000/each-problem/commit/157771996f1d94fb29c162f416c9b1dfcd43b33a).

Inclusion of each strong card induces an integral isomorphism on H1: its primitive cycle through retained sites maps to the parent cycle by replacing every arc with its consecutive forward nearest-neighbor chain in the unit-pivot star basis. The gaps sum to 2m+1, so this maps to the primitive full parent circle, not a multiple.

## Complete histogram
There is at most one cyclic gap exceeding m, since two such gaps sum to more than 2m+1. Each transitive k-card is specified uniquely by its first retained vertex after the large gap and its other k−1 sites in the next m positions. Thus transitive H1=0 cards number n binom(m,k−1), and strong H1=Z cards with primitive inclusion number binom(n,k)−n binom(m,k−1), n=2m+1, with the binomial zero out of range. For m≥2 all n single-deletion cards preserve H1. No deletion of fewer than m sites kills it; at exactly m deletions the only killing cards are the n cyclic intervals of m consecutive deleted vertices. All others retain primitive inclusion. A parent which is itself a one-deletion carousel has all further single cards positive for m≥3.

Therefore all n deletions of an H1-positive parent can be bad at all odd orders≥5, with exact natural maps, not a fixed-dimensional factorization. This does not assert independence of the metric lifts when parent H1 is nonzero.

Three archive lenses: [essential H1=0 hypothesis](https://github.com/eliottcassidy2000/math/commit/5c0950213cc47eb2920c9ce0219c975d557667ea), [global restriction](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [named support cuts](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611). The [prime carousel flip](https://github.com/eliottcassidy2000/each-problem/commit/e21b79705338522934b5fd3a7bf312f017bb5995) changes the parent H1 and hence deletion law. TT only, not full GLMY.
