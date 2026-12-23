# S265: cycle-paid spectral and tree bounds for the path shadow

[Pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session265_converse_dyadic_20261111/SYNTHESIS.md).

Let T have n≥3 vertices, H directed Hamilton paths and C directed Hamilton cycles up to rotation. Let L_W be the sum of the undirected Laplacians of all H paths. A cycle gives n different paths by deleting one arc. The resulting sets of paths are disjoint across the cycles, since a given path has a unique possible closing arc. Each cycle group contributes (n−1)L_cycle. The remaining H−nC paths are exactly those without a closing arc.

**Proved.** Define a=2−2cos(π/n), b=2−2cos(2π/n). The cycle-aware bounds are
```
λ₂(L_W) ≥ (H−nC)a + (n−1)Cb,
τ(W)^(1/(n−1)) ≥ H−nC + (n−1)C·n^(1/(n−1)).
```
The first holds by restricting all matrices to the all-ones orthogonal complement and adding their Rayleigh lower bounds. For the second, restrict to the same space and apply the Minkowski determinant inequality, using det of the restricted Laplacian = nτ. A path has one spanning tree; a cycle has n; the multiplier (n−1) scales a determinant root by (n−1). In both inequalities the improvement over treating all nC paths separately is strictly positive if C>0: b/a=4cos²(π/(2n))≥3, and (n−1)^(n−1)>n^(n−2) follows equivalently from (1+1/(n−1))^(n−1)<n (by the exponential bound for n≥3). Both bounds are attained for the directed triangle; the tree bound is also exact when T is transitive.

A stronger pairwise resistance upper bound comes from the same grouping. If the cycle's two u–v arc lengths are d,n−d, its contribution to the bound H²R_W(u,v) is at most n²d(n−d)/(n(n−1)), instead of d(n−d)+d(n−d)=2d(n−d). Send one unit of current by averaging the H unit path flows, except that each full cycle group uses the energy-minimizing electrical flow on (n−1)L_cycle with total input n. Combine the group currents and divide by H. The energy of the sum is at most the sum of constituent energies on their separate parallel edge copies; identifying identical edges can only decrease energy by Cauchy–Schwarz. The unclosable paths keep their old distances. This rescales precisely the part of the old resistance bound coming from cycles by n/[2(n−1)].

The mark here is closability, not just path length. This complements S263's omitted-endpoint test: one looks for the obligation to append a missing last vertex, the other for the obligation to close a full route. Neither reconstructs the directions of all arcs from the converse-even shadow, nor supplies exact Chan–Pak coverage.
