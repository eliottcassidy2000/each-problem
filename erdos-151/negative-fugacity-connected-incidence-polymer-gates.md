# Negative-fugacity connected incidence polymer gates

Status: **proved sufficient criteria; Erdős #151 remains unresolved**.

Exact legal edge-palette count: Z=2^m(3/4)^t times the binary incidence cycle-code evaluation with weight (-1/3) per active triangle. In a cubic incidence core the upper coefficient is the permanent, so nonzero modulo 3 guarantees a palette (signed permanent for signed cubic NAE). Tested against brute force on 28,658 labeled K4-free hosts through six vertices.

For arbitrary incidence degrees, use connected parity subgraphs as the exclusion objects. The hard-core deletion recurrence for negative weights gives zero-free conditions. In a K4-free graph, at most 18 connected odd Eulerian selections per physical edge suffices. For arbitrary simultaneous marked signs, at most 15 potentially negative connected selections per edge and at least five triangles per selection suffices to extend every assignment. The latter permits arbitrary patch networks when each patch passes its own pin test. Both thresholds may be replaced by length-weighted neighbor products. No need for odd cycles to be separated; a physical figure-eight demonstrates the extension.

- [Exact count, cycle separation gate and permanent](https://github.com/eliottcassidy2000/math/blob/f3ff4334091907c3ee5d933cfddffcee153afa69/research/littlewood-erdos151-odd-cycle-fugacity-parity-code-ternary-gate.md).
- [Connected polymer and marked extension theorem](https://github.com/eliottcassidy2000/math/blob/002c86d9c16451c0dd3ccf6ea4c6c745ba62ae6a/research/littlewood-erdos151-connected-parity-polymers-unbounded-port-extension.md).
- [Cross-problem dictionary](https://github.com/eliottcassidy2000/abstract-structures/blob/874bd680c87fe9b833bdfa96e559feedf3dc8f9c/concepts/incidence-cycle-code/negative-fugacity-pinned-polymer-gate.md).

Next target: exploit maximal clique geometry to bound weighted connected negative selections, or derive safe sets when the palette count actually vanishes.
