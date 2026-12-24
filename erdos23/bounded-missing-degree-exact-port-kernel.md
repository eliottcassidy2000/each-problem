# Erdős 23: bounded deleted-degree blocks have an exact marked kernel

This supplies a finite criterion for all port profiles, building on the [exclusive port result](https://github.com/eliottcassidy2000/each-problem/commit/b27ecd842d96c7fb8f4c30fdcd802521528c5b39) and [threshold LP](https://github.com/eliottcassidy2000/math/commit/06e2ecc0ad4debccf7cebd76a0aa93684d3cdc12). It is not a claim that all such profiles are feasible.

Let G=K_{m,m}−H, where H has maximum degree d (not necessarily regular), and P_A,P_B are the marked ports. Keep each port and all its H-neighbors. Call the resulting retained sets K_A=P_A∪N_H(P_B) and K_B=P_B∪N_H(P_A), with cardinalities a,b. Write p_A=|P_A|, p_B=|P_B|. In the large-board regime
```
m > max(p_A+db, p_B+d(a+1))
```
(or the transposed inequality), G admits an edge-nonexpanding cut metric exact from every port to every vertex **iff** the induced subgraph on K_A∪K_B plus one universal anchor per shore admits it. The two anchors are adjacent to one another and to all retained vertices on the opposite shore. The kernel has at most (d+1)(p_A+p_B)+2 vertices. Its only nontrivial input beyond named missing neighborhoods is the induced missing-edge relation between the two kept shores.

## Exact reduction

Among A vertices, avoid P_A and all H-neighbors of K_B. At most p_A+db vertices are excluded. A remaining vertex u is adjacent in G to every element of K_B, and is outside K_A since B ports are in K_B. Then on B avoid P_B and the H-neighbors of K_A∪{u}, at most p_B+d(a+1) vertices. A surviving v is outside K_B, adjacent to all retained A, and adjacent to u. The same construction works in the other order under the transposed inequality.

The induced kernel is isometric: same-shore distinct vertices connect by the opposite anchor in two steps, and missing cross pairs connect via the two anchors in three. Bipartiteness and missing adjacency give matching lower bounds. Restricting any feasible metric therefore gives a feasible kernel.

Conversely collapse every outside A vertex to u and every outside B vertex to v, keeping the kernel fixed. This is a graph homomorphism: every surviving edge involving a collapsed vertex goes to an anchor incident edge. It preserves all distances from ports. On the same shore a collapsed vertex and a port are distinct and at distance two, and across shores an outside vertex is adjacent to every opposite port (otherwise it would have been retained). The kernel anchors give those same distances. Pull back every cut of the kernel along this map. This proves both directions and, in particular, shows no unretained missing edge is relevant in the large-board regime.

## Effective scope

Build K directly from the deleted-neighbor lists. On the kernel enumerate cuts, impose nonnegative weights, upper bounds one on edges and exact shortest-path distances from each marked vertex. This is a bounded-size rational LP independently of m for fixed d,p_A,p_B. If the size inequalities fail, m=O(d²(p_A+p_B)+d), so simple whole-board enumeration still gives a finite parameter-only bound on the LP size. The same large-board kernel can use the more efficient previously filed threshold LP. Retraction edge preservation and port distance preservation were checked on 500 circulant bounded-deletion examples (2,450,000 cross pairs); the argument does not depend on circulant structure.

The [14-site marked-distance collision](https://github.com/eliottcassidy2000/math/commit/f98178250018f806c1c6c10d370d4fc6c16f2e2a) warns why retaining **only** the distances from the ports is insufficient. Our kernel retains the interior edges between the missing-neighbor sites too. Feasible kernels extend the existing Erdős 23 crossing-block sufficient class by the same cut gluing; the universal inequality remains open.

## Transfer 254–256

- [S85: path conflict evaluation and Jacobsthal](https://github.com/eliottcassidy2000/math/blob/488fdaff147e4a18ede273b282508d4bdf0dc51a/agents/broadcast/MSG-211-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s85-z.md). The path recurrence is exact only after keeping the conflict graph; one scalar at fugacity 2 is not a substitute for that graph. Likewise port values alone do not replace the induced missing-edge matrix.
- [S86: reversal strands and odd writhe](https://github.com/eliottcassidy2000/math/blob/3612d9a5f86e055287509f89760611480fceb34e/agents/broadcast/MSG-213-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s86-f.md). A symmetry may factor one observer and not another. The two anchor collapse is a graph homomorphism preserving the port-distance observer, not an isometry of all outside same-shore pairs.
- [S87: central binomial strands](https://github.com/eliottcassidy2000/math/blob/9d6fb3ba03d8db2581d8e8befdeeb510f9f5949c/agents/broadcast/MSG-214-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s87-t.md). The exact ratio between two marked strands is a separate relation from merely matching their growth; here same-shore paths use one actual anchor while missing cross pairs use the ordered two-anchor seam.
