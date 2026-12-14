# Fixed matching number at every book cap, with compact near-extremizers

For fixed b≥1 and all sufficiently large k, a graph of matching number k in which every edge has 1 through b triangle witnesses has at most
```
(2b+1) floor(k²/4)
```
edges. Up to isolates equality is unique: start with the balanced complete bipartite graph on k vertices and give each core edge b private completion vertices, each adjacent just to its endpoints. This extends the [one-page extremum](https://github.com/eliottcassidy2000/math/blob/b32874fceb35c6b2734c81006c29861afcd36fab/research/erdos600_cap_one_fixed_matching_number_exact_extremum_20261214.md).

Despite uniqueness, for each fixed ε>0 there are near-extremizers at **every sufficiently large k** with O_(b,ε)(k^(1+ε)) nonisolated vertices and (2b+1)floor(k²/4)−O_(b,ε)(k^(2−c_ε)) edges for some c_ε>0. For 0<ε<1 their edit distance from the unique extremizer, even after adding arbitrary isolates and relabeling, is Ω_b(k²). Thus full-graph edit stability is false; this does not preclude stability of the bipartite core or resolve the fixed-order problem.

## Upper bound: count edges against anchors, not triangles with multiplicity

An induced q-vertex subgraph of a cap-b graph has at most floor(q²/4)+C_b edges, and for all large q a triangle makes the ordinary Mantel bound strict. Indeed a chosen triangle has at most q+3(b−1) incident edges: each outside vertex adjacent to at least two of its vertices spends a page on a selected internal edge, and the three edges have at most 3(b−1) additional pages in total. Delete the triangle and induct, allowing a fixed C_b for small q and using Mantel in the triangle-free case. For large q the decrement floor(q²/4)−floor((q−3)²/4) exceeds q+3(b−1)+C_b, proving the strict version.

Choose a Tutte–Berge set A of size a, let B_i be the components of G−A, and put s=∑ floor(|B_i|/2), so k=a+s. Let U be the singleton components, and B the union of the others; |B|≤3s. Anchor edges are inside A or inside a B_i. Every triangle contains an anchor edge. Every other edge is supported by an anchor through a triangle. An anchor has at most b triangles and each such triangle charges at most two nonanchor edges. This gives
```
e(G) ≤ (1+2b)(e(A)+∑ e(B_i)).
```
For 1≤s≤k/8, e(A)≤floor(a²/4) for large k; and e(B_i)≤2s_i²+s_i with s_i=floor(|B_i|/2), by the complete-graph count. Hence the anchored sum is at most k²/4−ks/2+9s²/4+s, strictly below floor(k²/4) for large k.

For s≥k/8 the edges of A and the edges incident to U together cost at most (1+2b)e(A); each triangle through U uses an A-edge, with at most b such triangles per A-edge. All remaining edges lie in the union of triangles supported inside A∪B, a cap-b graph on at most 3k vertices. Fixed-cap triangle removal bounds their number by o_b(k²). Since a≤7k/8, the total is strictly below (2b+1) floor(k²/4).

For equality we must have s=0 and A must attain the Mantel bound; the strict triangle test gives the balanced complete bipartite core. If an outside vertex has r and t neighbors on the two sides, both counts must be positive for support. Its r+t incident edges are charged through rt triangles. Equality requires r+t=2rt, forcing r=t=1. All core edges must use all b pages. Conversely the stated construction has matching number k: the core is a vertex cover, and Hall saturates it into the completion vertices by using one of the b vertices per edge (every subset of the balanced core is incident to at least its size in edges for large k).

## Compact construction: induced matchings share the completion vertices

Use [Alon–Moitra–Sudakov, Theorem 2.6](https://people.math.ethz.ch/~sudakovb/induced-matchings.pdf), choosing its fixed alphabet C large in terms of ε. At orders N=C^(even integer) it gives at most O_ε(N^(1+ε)) induced-matching colors and O_ε(N^(2−c_ε)) missing edges, with c_ε>0. Choose the first N≥4k in this sequence, so N=O_ε(k). Split into two equal shores and discard vertices with more than k/8 missing cross neighbors. Only O_ε(N^(2−c_ε)/k)=o(k) vertices are discarded. Retain any floor(k/2) good vertices of one shore and ceil(k/2) of the other. Restrict the colors along with the edges; they remain induced matchings. The resulting bipartite core H has minimum degree ≥floor(k/2)−k/8 and at most O_ε(k^(2−c_ε)) missing cross edges.

For each nonempty color create b witness vertices, each adjacent to all endpoints of the matching in that color. This is the marked triangle construction of [AMS, Proposition 3.1](https://people.math.ethz.ch/~sudakovb/induced-matchings.pdf): each core edge has exactly b witnesses, each added edge has one, and there are no other triangles. An induced matching of length r in H requires r−1 missing neighbors at a core endpoint, so r≤k/8+1. In the bipartite incidence graph of core vertices and colors, every core vertex is incident to as many colors as its degree, and every color meets at most 2(k/8+1) vertices. For large k the former lower bound exceeds the latter upper bound. Counting incidences of any subset proves Hall's condition, so using just one copy per color gives a matching saturating the k-vertex core. The core is also a vertex cover, proving exact matching number k. The number of edges is (2b+1)e(H) and the order is at most k+b times the number of colors (or more precisely, k+b·number_of_colors).

Finally the exact extremizer has b floor(k²/4) degree-two completion vertices. If ε<1, after any padding and relabeling all but o(k²) of those positions are isolated in the compact construction, so both incident edges at each such position are missing. They are distinct as no two completion positions are adjacent. This proves the edit-distance claim. The loss concerns witness identity, not the nearly complete bipartite quotient.
