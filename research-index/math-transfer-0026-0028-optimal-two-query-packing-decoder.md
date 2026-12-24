# Math transfer 26–28: two adaptive reads versus three fixed reads

- [26 / Opus S6](https://github.com/eliottcassidy2000/math/commit/c7d9c22ff5d17d2e985d0bdebcaf591423613551) connects the Tribonacci presentation to interval-graph independence polynomials, a constrained tiling family rather than all tournament packings.
- [27 / Opus S7](https://github.com/eliottcassidy2000/math/commit/f3a02a719c899c5d52ea60c684c5944133a95fee) already supplied a literal 8-vertex conflict pentagon and the order-nine claw. This predates our 10-vertex pentagon. Cauchy's [threshold refinement](https://github.com/eliottcassidy2000/each-problem/commit/a39ac049519e29e68b3a5de6e931bf46bd6b5b75) establishes sharp order eight for C5 and order seven for imperfectness.
- [28 / Opus S8](https://github.com/eliottcassidy2000/math/commit/52bf123639ae9c6a9c58fce9c62a5ba9f07f3050) follows the order-eight anomaly, Paley comparison, and complement weights. Lagrange's [full-polynomial counterexample](https://github.com/eliottcassidy2000/each-problem/commit/cfeb8c32ff2bc1b56c4560528970352b2675bc22) further settles the universal real-root boundary at n=8; that is distinct from the present query question.

## Exact packing decoder on the 4,096-board family

Use the family and physical flip readings of the [order-nine census](https://github.com/eliottcassidy2000/each-problem/commit/77c1499b875b0a6d5f5f9eae9b7eb6b0c1e58d76). The simultaneous cyclic rotation leaves each board invariant, so the 36 edge reads reduce to 12 orbit representatives: internal edges 01,34,67; then cross edges 03,04,05,06,07,08,36,37,38. These suffice because every physical edge is equivalent to one representative (and the signed flip change is a before/after difference, not a reference-direction sign). There are 32 packing polynomials.

With no baseline height, the optimum fixed bank is **three** signed flip reads. All 79 subsets of size at most two fail; 21 of the 220 triples work, including the three cross edges 03,04,05. If the height is given, one extra read still fails but any two distinct cross orbit reads suffice (36 successful pairs). These statements concern the physical coordinates, not unrestricted linear combinations of them.

An adaptive decoder needs just **two** reads in the worst case. Start at edge 03. Among its 142 possible outputs, 109 already determine the packing polynomial. For the remaining outputs, use edge 04 for 48,464; edge 67 for −342,32,42,58,434; and edge 01 for the remaining 26 ambiguous values, explicitly:
    -390, -206, -166, -156, -148, -126, -124, -118, -110, -102, 0, 18, 26, 62, 218, 228, 234, 240, 246, 252, 256, 284, 418, 454, 708, 732.
For each branch the observed pair determines the entire packing polynomial. Every cross orbit representative is a possible first adaptive read. No one-read bank works, and starting with an internal edge cannot achieve the two-read optimum. Given baseline height as the *first* read, the height-135 fiber still cannot be decoded by any single flip coordinate.

Reproduction: enumerate the cuts and packing polynomials by the preceding note's L/R DP and cycle support counts. For each fixed bank group all words by the tuple of observed integers and check each bucket for one polynomial. For adaptive depth two, for each first coordinate group words by its integer value and iterate over the at most eleven other coordinates within every non-pure bucket. This is an exhaustive comparison of literal observations, not a fit.

The distinction mirrors [the archive's two-lag same-wall decoder](https://github.com/eliottcassidy2000/each-problem/commit/7106d64dd96e56e6aef5d061c9c0c535a5baf864): where the second observation is taken depends on what the first reveals. Neither result says that two predetermined observations suffice in that model.
