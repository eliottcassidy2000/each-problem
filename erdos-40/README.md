# Erdős #40: sparse additive representation thresholds

[Exact formal statement](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/40.lean). For which functions g(N)→∞ does |A∩[1,N]|≫√N/g(N) force unbounded sum representation multiplicities? The formal reference also records the reduction from any positive answer of this form to Erdős–Turán #28.

The repository's bounded-memory, treewidth, circuit-size and planar encodings produce obstructions for **specific representations** of bounded-multiplicity sets. Different variable cuts and a row-then-column schedule can escape a single fixed-cut argument. Next test: find a structural necesssity for any positive-density-at-scale bounded-representation set, before committing to a digit ordering or circuit model. Restriction-specific lower bounds cannot be promoted to a proof of #40.
