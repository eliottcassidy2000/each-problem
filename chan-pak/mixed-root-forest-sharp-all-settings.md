# Every linear forest attains the mixed root-slot bound, on all-strong boards

Let F be any linear forest on r≥1 named roots with h edges, including isolated roots. For every k≥2(r−h) there is a k-triangle rail with precisely those roots, strong in every setting of F, and
```
v3(∆_F H)=k−2r+2h.
```
Here h=0 means the count itself. A non-linear forest has identically zero mixed response as in the [slot theorem](https://github.com/eliottcassidy2000/each-problem/commit/5fc6795953472ad5dc9167d7a5e15397a7c6513a); the new sharpness covers all the shapes not excluded by that theorem.

## Component blocks

Use exactly two ordered triangle modules per connected component of F, including isolates. For an isolated root use the mixed one-root rail with Hamilton count 41. For a path of at least two edges use the [strong chain construction](https://github.com/eliottcassidy2000/each-problem/commit/fc79f21759e0a7cbb024455eca5f6d7310a6603f) with two triangles and all its roots on the chain. Its signed response is ±(54+(−1)^h_i·2), prime to 3.

For a single edge u–v, use two ordered triangles A→B. Root u beats vertex 0 in each triangle and loses to the other two vertices of each; v loses to all of A and beats only vertex 0 of B. Each triangle has orientation 0→1→2→0. Both settings are strong: u connects the triangle shores mutually and v connects mutually to B. The two Hamilton counts are 73 and 101, so this response is 28, again a unit. Exact replay: start at each labeled vertex and extend the subset/last-vertex row along each outgoing arc to a fresh vertex; the sum of the full row gives the two counts.

Make the ordinal sum of the blocks, with ℓ=k−2(r−h) free directed triangles prepended. The marked bank is the union of the component banks; Hamilton paths necessarily concatenate the component Hamilton paths. The mixed count therefore factors into the component responses times 3^ℓ. It is a unit times 3^ℓ before repair.

## Repair reachability without changing that leading digit

If there are at least two component blocks, reverse one unmarked root arc from the first to the last component (so it points back to the first). If ℓ>0, reverse every arc from the prepended free triangles into a single root of the last component. Each free triangle still has forward access via arcs to the original block triangles, and the last root now reaches all the prepended triangles. Since every original block is strong in all switch settings and the block order has forward paths, this makes the whole board strong in every setting. The repair contacts are uniform on each free triangle and preserve the rail hypotheses.

Compare the mixed count before and after by expanding the repair as a succession of single flips (each triangle contact flip done as one three-edge operation). Only paths using all h marked edges survive the alternating sum. A changed path must also use at least one repaired adjacency. If it uses a repaired root–root edge, two extra slots are occupied, hence at most 2r−2h−2 triangles can have nonuniform contacts along the path. If it instead uses a repaired root-to-free-triangle adjacency, one extra slot is occupied and that adjacency touches a *uniform* triangle: at most 2r−2h−1 triangles can have nonuniform contacts. Partition changed paths by these named incidences, and rotate every triangle with no nonuniform root incidence. The action preserves both legality and the changed-condition because all repairs to free triangles are uniform. It is free, so the signed alteration is divisible by 3^(ℓ+1). Therefore the leading digit persists under the strongness repair.

This is ordinary Boolean differencing on a fixed arc bank. The [switch-boundary energy](https://github.com/eliottcassidy2000/each-problem/commit/87443b3a989f943e020d5e359f0fe9c536315b8e) uses a different observer averaged over a random board; its even-path condition does not apply to the support of this conditional mixed response. No claim about attaining every odd Hamilton count follows.

Three archive lenses:
- [Marked simplex equivariant inclusion–exclusion](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/05-knowledge/results/marked_simplex_rotation_20261203/ORBITS.md): the difference selects only objects using every named mark.
- [Gilbreath exit query versus memory](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/gilbreath-exit-zero-query-cost-versus-memory.md): a change can be expensive in one observer and invisible in another; the return is visible to reachability and not to the leading count digit.
- [Neményi high-Walsh pseudoforests](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/nemenyi-high-walsh-pseudoforest-logarithmic-components.md): component type, not just total support, governs what factors; here a one-edge component needs its own unit block.
