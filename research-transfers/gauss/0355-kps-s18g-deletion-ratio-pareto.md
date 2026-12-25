# Gauss transfer 355 — exact deletion-ratio Pareto frontier at seven and eight

Source [Kind-pasteur March 6 S18g](https://github.com/eliottcassidy2000/math/commit/6c63e0b5b8b0959e957758748d0684999fff876d) refutes minimizing R(T)=sum_v H(T-v)/H(T) by maximizing H at order seven, and asks about eight. Maximization of H and minimization of R are distinct objectives. The full exact Pareto fronts are:

| n | H | sum deletion H | R | canonical mask |
|--:|--:|--:|--:|--:|
|7|189|315|5/3|85298|
|7|175|287|41/25|17976|
|7|135|215|43/27|8992|
|7|123|195|65/41|4640|
|8|661|1132|1132/661|17086562|
|8|577|980|980/577|17639746|
|8|573|956|956/573|39008|
|8|477|756|84/53|8693952|

Each frontier point is attained by a unique isoclass. These are complete fronts, not a sample. For fixed H retain the smallest integer deletion sum, then scan decreasing H; a point is retained if its ratio is strictly smaller than every previously retained ratio. Comparisons are exact via integer cross multiplication. Compute the full tournament census by recursive one-vertex extension and exact canonical score-block minimization, yielding 456 and 6880 classes respectively (as in transfer 349). DP evaluates H and every vertex-deletion count, then the procedure above gives the table. Canonical masks use the same lexicographic arc convention as previous transfers.

Thus at eight the global H maximizer attaining minimum R within its optimal layer still loses the unrestricted minimum: 84/53 < 1132/661. Furthermore the source's n7 example R=65/41 is exactly optimal, not merely a counterexample. The [support transform](https://github.com/eliottcassidy2000/each-problem/commit/3fe7bfe2ce9b533224bea2e705d1ef04617f3837) says R equals expected uncovered sites at fugacity 2; these fronts quantify its genuine tension with partition weight. No claim that these fronts persist asymptotically follows.

Three archive lenses: [LRC gap case sieve](https://github.com/eliottcassidy2000/math/commit/8cb46ad3158ea8d1a8174745d52e6fdec40a23b5) retains frontier branches rather than averaging them; [two-speed substitution exhaustiveness](https://github.com/eliottcassidy2000/math/commit/4c3ea9593906d8496ed9b4be1387d0ac211fbc74) similarly turns a finite objective into a completed classification; [session integrity and structured tilers](https://github.com/eliottcassidy2000/math/commit/60c906268062cac92c540f868bdef2c469ece6f6) distinguishes certified steps from the remaining global target. The [complete maximizer deletion deck](https://github.com/eliottcassidy2000/each-problem/commit/398608c012371c8164ab1dd593bfb8fa5f4484bc) gives the eight-site optimal H layer.
