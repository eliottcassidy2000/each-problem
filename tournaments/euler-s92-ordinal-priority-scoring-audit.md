# S92: multiplicative priority is sensitive to ordinal calibration

The [application-ranking archive](https://github.com/eliottcassidy2000/math/commit/9dfdfc63d26f8418203ab49f3c6f896f88b3b51d) multiplies four 1–5 judgments. This is a declared heuristic, not an invariant ordinal ranking. For example compare four-coordinate profiles (5,2,1,1) and (3,3,1,1), whose raw products are 10 and 9. Recode every ordinal axis by the same increasing levels (1,2,4,5,6). The products become 12 and 16, reversing the ranking although no per-axis preference changed.

The invariant safe partial order is coordinatewise Pareto dominance: every positive, strictly increasing recalibration of each factor keeps a strict product advantage for a dominated pair's dominator. Incomparable pairs need additional cardinal assumptions or explicit tradeoff choices. This concerns the scoring protocol rather than the rated engineering or scientific claims, which were not evaluated here.

The [cospectral converse-distance bound](https://github.com/eliottcassidy2000/each-problem/commit/2c28b5a50f67c7cfa2180c2407e9c26cca3d7a39) is a contrasting case: its scalar separation follows a literal edge-packing criterion, not a choice of scale. Neither example supplies prime adjacency for Gilbreath.
