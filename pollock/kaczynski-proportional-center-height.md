# Tetrahedral Pollock: proportional pair centers still have a height-volume barrier

**Target:** every positive integer is a sum of at most five tetrahedral numbers. This card bounds a family of pairing charts, not the unrestricted representation number.

**Prior path:** [the staggered centers](tetrahedral-pair-centers.md) preserve simultaneous modular surjectivity. [Euler's fixed-offset volume](https://github.com/eliottcassidy2000/each-problem/commit/465b83ecf73b8abf68a1a3f0bd2ea3b5157bc2a3) then exposes a size obstruction.

**New step:** [proof on math/main](https://github.com/eliottcassidy2000/math/blob/1f9b61183fa05da16aaa79e6073165705e131287/05-knowledge/results/kaczynski_pollock_proportional_pair_center_volume_20261212.md). Index by the smaller center D, with deterministic limiting ratios E/D→r≥1 and U/D→s≥0. Normalize the two bounded root variables and compute the leading cubic sublevel volume. Swapping the two normalized root variables shows the volume is never larger than the equal-center value, even when the separation grows proportionally to D. Three such charts do not cover all integers; four are insufficient if s≥1 in each.

**Three-way test:** the fixed summand count [5](https://github.com/eliottcassidy2000/numerology/tree/main/5) suggests using two pairs and one singleton, but is not a degree-of-freedom theorem. [The fixed-fiber ledger and case distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) suggest preserving the actual positive range rather than its reductions. Test a chart with a independently varying second or singleton center and an arithmetic condition that pins it at the right height. It is not enough to change the limiting proportional ratio.
