# Optimal uniform-offset nested tournament codec for Rule 30

**Solved for the history-codec formulation.** For every stage t, encode all physical crop histories by distinct rigid tournaments on t+5 vertices, including an actual induced predecessor for every valid extension. No smaller uniform additive offset is possible: time one has 16 histories but only 12 order-five tournament classes.

[Full proof and exact replay](https://github.com/eliottcassidy2000/math/blob/40ddf64e04fea9463804464a88a11d42dbed3d19/research/rule30_optimal_row_tower_weighted_hall_20261213/README.md). Euclid's exact bootstrap reaches order eight; fractional charging of unique-score deletion tickets makes Hall work starting at that very order. The decoded history is intrinsic to the finite unlabelled tournament. This is not a theorem about a simple local decoder, the center column, or the fixed-seed dynamics.

**Next test:** replace the growing matching table with a uniformly local intrinsic read; fixed-lag chronology supplies late-time payload, not the early interface.
