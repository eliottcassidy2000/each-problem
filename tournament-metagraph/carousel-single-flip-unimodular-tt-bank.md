# A one-row TT repair for every non-antipodal carousel flip

On the carousel R_(2m+1), orient i→i+j for 1<=j<=m, with residues on the circular labels. Reverse 0→d, 1<=d<m. Then the flipped board has an integral basis of its transitive-triangle boundary lattice obtained from the original [circular out-path bank](https://github.com/eliottcassidy2000/each-problem/commit/157771996f1d94fb29c162f416c9b1dfcd43b33a) by:
* d=1: retain every old row and append one;
* 2<=d<m: replace exactly one old row and append one.

Before appending, the resulting triangles are still one spanning path in the **underlying undirected graph** of each out-neighborhood, now on the flipped board. The path need not be directed. For the adjacent flip, requiring directed neighbor paths has a separate tariff; see [the directed-path clarification](https://github.com/eliottcassidy2000/each-problem/commit/2cde6d0f566e7c3354f152b5c1f49b0354e5efb7). Appending the new row spans the entire integral 1-cycle lattice. Consequently this is also an independent certificate of H_1=0 for the non-antipodal flips from the [prime carousel result](https://github.com/eliottcassidy2000/each-problem/commit/e21b79705338522934b5fd3a7bf312f017bb5995). TT means the transitive-triangle simplicial complex, not path homology.

Use B(a,b,c) for the oriented simplex boundary regardless of the actual tournament order; being a TT permits either sign. An old TT becomes cyclic exactly if the flipped arc was its long edge. In the circular bank, the unique triangle having long arc 0→d is the row B(0,d−1,d), if d>=2. At d=1 no row is lost. The row B(0,d,d+1) survives but its source changes from 0 to d. It inserts 0 at the beginning of the old out-neighborhood path rooted at d. At root 0, if d=1, the path just loses its first neighbor. If d>=2, replace the lost row by B(0,d−1,d+1), which skips d in the path. All other root paths are unchanged. This uses d+1<=m.

The replacement preserves the entire old boundary lattice integrally by the tetrahedron relation
```
B(0,d−1,d+1)=B(0,d−1,d)+B(0,d,d+1)−B(d−1,d,d+1).
```
The last two rows on the right are retained bank rows; in particular B(d−1,d,d+1) is the first row at root d−1. Thus the change of basis has unit pivot.

Append the now-transitive triple on {0,d,m+1}. Its old orientation was cyclic: 0→d→m+1→0. In the old bank quotient reduce each of these three old arcs to its forward circular nearest-neighbor path. Their lengths are d, m+1−d and m, adding up to 2m+1. Thus the appended triangle maps to exactly one primitive circuit in the old cycle quotient, not a multiple. Appending it gives a basis of the full cycle lattice. The assumption d<m is essential to the bank surgery; this argument makes no claim about the antipodal case.
