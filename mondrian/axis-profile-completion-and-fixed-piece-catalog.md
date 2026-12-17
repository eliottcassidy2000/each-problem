# Axis profiles, completions, and the fixed-piece decision problem

**Target.** Perfect equal-area, pairwise noncongruent integer rectangle tilings of an integer square; distinguish finding the profile from completing a supplied profile.

- **Proved:** each fixed piece count has an effective finite divisibility catalog for square sides. Each ordered pair of axis graphs determines at most one normalized layout by strict convexity. In the published 42-piece profile the two lcm denominators are 381150 and 2257920, their joint lcm is the given side, and the same profile cannot shrink. [Proof](https://github.com/eliottcassidy2000/math/blob/dfa49f77c3e69a16edfc40ae1e6fd8d86a2c4b06/research/mondrian-fixed-piece-periodicity-and-axis-flow.md)
- **Exact labelled count:** supplying only the unembedded vertical intervals and widths of the witness leaves precisely two horizontal completions, reflected. The strip DP counts completions in fixed-parameter time for strip concurrency; it preserves the absolute prefix lengths of persistent rectangles across a seam. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/1d810cfdfba372dba657f92eab3d19a980e9b49d/research/mondrian-one-axis-overlap-orders-and-strip-dp.md)
- **Related:** [real seam existence and irrational obstruction](fixed-seam-convex-existence-planar-dual-and-integer-obstruction.md), [one embedded axis polynomial integer test](fixed-plane-seam-integer-test-without-coordinate-fields.md).
- **Open transfer:** a growing profile search or SAT encoding must respect equal products, saturated active widths, and global agreement of persistent rectangle positions. A fixed profile, a fixed count, or a solver for supplied profiles does not give P=NP.

## Loaded clause: filler now closed, shared ports remain open

- [Closed 107,046-tile square](https://github.com/eliottcassidy2000/math/blob/596d9d4ae44aa1fef60d7a3e004b4cb49a5180b4/research/mondrian-loaded-exact-one-closed-square-by-vertical-padding.md): cuts at −161 and 1207 turn the ten top/bottom columns into integer-area rectangles. The strip ladder fills them, and a modular test checks all cross-module shapes after the square stretch. The square contains a loaded exact-one adder/clause on marked input seams. It has no supplied way to share or expose those seams across instances.
- [Sharp three-strip grid growth](https://github.com/eliottcassidy2000/math/blob/a8bfd1b552cfa08199e517ec1594c7fbdea90dc8/research/mondrian-three-strip-primitive-grid-exact-growth.md): largest odd primes each appear once; log side is k log 2 + theta(k) up to O(sqrt k), for this ladder only.

## Smallest verified closure and weighted fixed-grid fanout

- [56,653-tile closed square](https://github.com/eliottcassidy2000/math/blob/f715f21bb54468461a143d2c5afc23b8997dac3d/research/mondrian-loaded-clause-56653-square-one-weighted-compensator.md): one area-42 compensator and nine columns. This is a minimum only in the stated whole-column filler class.
- [NP-complete marked weighted seam model](https://github.com/eliottcassidy2000/math/blob/a09543489e1f1b21127823fbb4681bceb66aa366/research/mondrian-weighted-integer-seam-fanout-and-positive-one-in-three.md): same bit vertices feed all incident clauses. Known accepting loads are exactly balanced; stiffness forces integer ports back to their selected settings. The model includes pinned terminals, discrete choices of weights, and a common fixed grid. There is no transfer yet to unmarked square tiling or P=NP.

- [Exact report multiplicities](https://github.com/eliottcassidy2000/math/blob/c34dfc0f69609130059e7a8ff6d94995200f4937/research/mondrian-seam-fiber-multiplicity-paired-collision-law.md): a uniquely extending exact-one AND gate makes the fixed-grid seam compiler preserve witness counts for every report. Report-profile equality is C_=P-complete even on two always-present reports. Next transfer test: can a shared equal-area port preserve these counts without a pinned coarse grid?
