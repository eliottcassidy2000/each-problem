# Transfer 407 — S51m: complete positive-parent deletion spectrum and sharp conditional bound

Source [S51m](https://github.com/eliottcassidy2000/math/commit/93373ec23f27eeed7aee592b05b03947e73443b8) sampled that H1-positive parents have #positive children at least n−2, up to n; the proposed 3+β1 bound is false. We now prove the exact all-order spectrum and identify the exceptional vertices.

Let H1(T;Z)=Z and L be the 3-uniform hypergraph of live directed triangles, as in the [integral presentation](https://github.com/eliottcassidy2000/each-problem/commit/9f59104a0c8f39e96f1e5be18bce28c764b383a9). The [Boolean support upset](https://github.com/eliottcassidy2000/each-problem/commit/bb00d6f28a4bd304f6343dd98e134a4fed5c6518) gives a nonzero inclusion from a child exactly when it contains a live triangle. [Positive-parent deletion law](https://github.com/eliottcassidy2000/each-problem/commit/84b6fa4183905239337b00abaf2125cd0b0d5404) says any H1-positive single child has primitive nonzero inclusion. Hence
 {v:H1(T−v)=0} = intersection_{τ∈L} τ.
Every live triangle component meets every vertex, and |L|≥n−2 by edge-sharing connectivity. At n≥4 there are at least two distinct live triangles, so their intersection has size≤2. Thus n−2≤#positive children≤n.

## Exact geometry of the lost sites
If one vertex v lies in the intersection, T−v is nonstrong; the deletion theorem forces T=v→O→I→v with the two nonempty entire shores O and I and all O→I. Interior shore cycles have uniform cone apex v and are dead. Every triple {v,o,i}, o∈O,i∈I, is live: use the primitive cochain f(v,o)=1, f(v,i)=0, f on the shore union zero; it vanishes on all transitive triples and reads1 on each cyclic transversal. Thus L is exactly this complete two-legged star, and its total number of live triangles is |O||I|. Its common intersection is v alone when both shores have ≥2 vertices, and additionally the unique vertex of a singleton shore when either has size1. At n≥4 both shores cannot simultaneously be singleton. Therefore loss of two sites occurs EXACTLY in a cyclic join with two singleton modules; loss of one occurs EXACTLY in a singleton-apex cyclic join with both other shores nonsingleton. Loss of zero means every single-deletion card is strong, i.e. 2-vertex-strong in the directed sense.

For every n≥5 all three counts n−2,n−1,n occur:
- cyclic join with module sizes (1,1,n−2) gives n−2;
- module sizes (1,2,n−3) gives n−1;
- cyclic join (2,2,n−4) gives n when n≥6, and the cyclic interval tournament of order5 gives n at n=5.
At n=4 every positive parent has exactly two live cyclic triangles (unique edge-sharing component), hence exactly two lost vertices and two positive children. At n=3 the directed triangle has zero positive children, a necessary small-order exception.

## Sharp unified conditional bound
Combine with [the H1-zero parent bound](https://github.com/eliottcassidy2000/each-problem/commit/2653689fb4025522cb7ab12d45c3eca827a1c6f8). For n≥5 and either integral or field Betti number β1 (always 0 or1),
 (n−2)β1 ≤ Σ_v β1(T−v) ≤ 3+(n−3)β1.
The upper coefficients are sharp for both parent types: H1-zero three-bank examples have three lost-child generators, while positive parents may have every child positive. The lower bound at H1-zero is attained by transitive tournaments. This replaces the false 3+β1 formula by the exact-size dependence rather than invoking a fixed-dimensional ambient read.

Roots: S51m false compatibility bound; [live-cycle extension and support upset](https://github.com/eliottcassidy2000/each-problem/commit/bb00d6f28a4bd304f6343dd98e134a4fed5c6518); [S51l exact harmonic module rank](https://github.com/eliottcassidy2000/each-problem/commit/26f8f7afffe80293c2aa141d2fc58496d4eeda20). The same module classification controls the positive-parent observer but the rank of that observer can be smaller than the count of live children, as the previous transfer shows. This closes the stated deletion spectrum; unrestricted H2 remains a separate problem.
