# S222 transfer: the eight-site cut-vertex bug and exponentially many genuine self-converse components

Source: [Opus S222](https://github.com/eliottcassidy2000/math/commit/cd7cf2a5bac82bdf54e2c13001ac107c73f505a8). SC means self-converse. The archived backbone is already disconnected at order eight, and its cut-vertex test erroneously tests connectedness after deletion rather than an increase in component count. Corrected exact census below. The claimed asymptotic halo and odd/even zero-halo pattern are not consequences of this finite table.

## 1. Corrected exact backbone

At n=8, the 176 SC vertices and 319 edges form seven components. The component sizes, edge counts, true cut-vertex counts, and true edge-bridge counts, sorted by size, are:

    8   12  0  0
    8   12  0  0
    16  32  0  0
    16  32  0  0
    24  34  6  8
    32  52  0  0
    72 145  2  0

Thus there are **eight** articulation vertices, not 176, and eight edge bridges. The archive's 176 statistic is vacuous because a disconnected graph with seven nonempty components remains disconnected after deleting any one vertex in this example. The first Betti number 319−176+7=150 is correct. The earlier V,E,components,articulations,bridges for n=3..7 are (2,1,1,0,1),(2,1,1,0,1),(8,12,1,0,0),(12,13,1,5,5),(88,174,1,5,6).

The enumeration can be carried out without general tournament isomorphism scans. An ordinary tournament automorphism group has odd order: an involution would reverse the arc on a transposed pair. The extended self-converse group has twice that order; consequently any SC tournament admits an involutory anti-automorphism, and all its involutory anti-automorphisms are conjugate by an ordinary automorphism, by Sylow 2 conjugacy (if a conjugator is anti, compose with the source anti-involution). An anti-involution fixes at most one site. Fix the standard involution a=(01)(23)... and, on odd n, its final fixed point. Every SC class has a board in the a-anti chart. Two such boards are isomorphic iff they are related by the centralizer of a: adjust an isomorphism by the ordinary conjugacy of anti-involutions in its target. Each unordered pair orbit of a has one independently chosen orientation bit, with anti signs imposed on its other edge. Enumerate 4,16,64,512,4096,65536 charts at n=3..8 respectively; quotient by the centralizer of size 2^floor(n/2) floor(n/2)!. From each representative flip every named arc, then test all perfect matchings (odd case: one fixed site too), transporting a successful anti chart back to the standard one. Construct simple distinct adjacency and count connected components before and after each deletion. An edge is a bridge exactly when removing it separates its two endpoints. This exact replay yields all the stated values.

The archived greedy H-monotone path at n=8 is also only a feasible path, not a proven longest one. A strictly H-increasing directed orientation is automatically acyclic, irrespective of the ordering of class IDs.

## 2. An actual asymptotic fragmentation mechanism

For n=2r even and sufficiently large, the number of connected components of the SC-induced metagraph is at least

    (1−o(1)) 2^(r²−2r)/r!.

In particular fragmentation is unbounded, indeed exponential on the n² scale. More concretely a proportion 1−o(1) of external bit charts of a fixed perfect matching define closed SC components, each a quotient of the r-dimensional cube of orientations of the internal matching arcs. This is not a claim that all components are cubes, nor that all large-order SC classes are uniformly distributed over them.

Proof. Fix a as above. The a-anti orientations have r free bits on the internal matching arcs and r(r−1) free bits on the other a-orbits (each has size two). Choose the latter, called the external chart, independently uniformly. Allow the internal r bits to vary arbitrarily.

For any different perfect matching involution b, let S be the k≥4 sites where b and a differ. The set S is invariant under both a,b (it is a union of nontrivial alternating matching components). Consider b-anti comparisons on the unordered edges touching S, of which there are k(n−k)+binom(k,2). Discard an edge e if b(e)=e, b(e)=a(e), or either e or b(e) is an a-fixed unordered edge. At most k/2 are b-fixed; at most k/2 have b(e)=a(e), because the permutation ab moves every site in S and would have to transpose the two endpoints. At most k/2 are a-fixed and at most k/2 map to a-fixed edges. At least

    M=k(n−k)+binom(k,2)−2k

comparisons remain. Each now joins *distinct* external bit orbits of a. In particular none depends on any of the r variable matching arcs. Construct the constraint multigraph on these independent external bits, with one signed equality per retained comparison. A bit appears as source in at most two comparisons and as target in at most two comparisons, so the graph has incidence degree at most four, counting multiplicities. Its nontrivial components have at least two vertices each. If there are V' such vertices, the binary constraint rank is V'−number_of_components≥V'/2≥M/4. (Choose a spanning tree in each component; inconsistent signs only reduce feasibility.) Even allowing two violated comparisons, the probability is at most (1+M+binom(M,2))2^(-M/4). This is a simultaneous bound over *every* choice of internal bits, since the tests explicitly discard them.

There are at most n^k competing matchings differing on k sites. For k≤n/2, M/4≥k(3n/16−5/8); summing n^k times the polynomial factor over k≥4 tends to zero exponentially. For k>n/2, M=Ω(n²) and multiplying by n! still tends to zero. Thus, for 1−o(1) of external charts, no b≠a can be anti on any board in the internal cube or on a one-arc neighbor of any board in it: one arc flip changes at most two comparisons. Every chart board has unique involutory anti-automorphism a; every SC-preserving arc flip must therefore preserve a, and hence flip only an internal pair arc. All r such flips are allowed.

The image of that internal cube is connected and closed under every SC neighbor, so it is a whole connected component. Any isomorphism of two boards there intertwines their unique a and thus lies in its centralizer. On the chosen external chart the relevant subgroup is exactly its centralizer stabilizer, acting on the r internal bits by coordinate permutation and sign change. Hence the component is literally the simple quotient of the r-cube by this subgroup. There are (1−o(1))2^(r²) labeled boards in robust cubes; each isomorphism class has at most 2^r r! representatives in the fixed a chart, and one closed component has at most 2^r classes. This yields the claimed lower bound. The probability proof is independent of any assumed asymptotic distribution of SC types or the finite order-eight cutoff.

## Three source lenses and peer link

- [Interleaved staircase binary grid](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/interleaved-staircase-binary-grid.md) fixes crossing bits and varies matching bits, but only in a special orientation family. Here crossing constraints determine whether the entire variable cube is sealed in the SC graph.
- [Geometric alignment of the merged metagraph](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/geometric-alignment-of-merged-metagraph.md) proposes a spine and halo; the component test must precede any single-spine interpretation.
- [Nearest-SC support bound](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/tournament-nearest-self-converse-logarithmic-automorphism-support.md) uses named signed orbits; here the relevant rank comparison is between two anti-matchings, not a closest-chart optimization.
- [Peer deletion gluing ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/27f29406862e77f590e1f9217ac73e65f96c1193) retains the actual endpoint stabilizers; the centralizer stabilizer similarly controls a genuine quotient, rather than estimating orbit size by a factorial alone.

Next: show whether a typical robust external chart has trivial centralizer stabilizer and hence a full r-cube component, or determine the first correction from nontrivial stabilizers. Neither the result nor the audit is a general Hamilton-path extremum.
