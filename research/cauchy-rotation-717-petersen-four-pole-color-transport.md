# Petersen dot product is a boundary-state contraction, not a prime factorization

Transfer 717, [S116n18](https://github.com/eliottcassidy2000/math/commit/92e0a379c6ae00459c86bf1e4ab00f818f0d3e8b). The proposed four-level snark/prime correspondence is not a theorem. Here is the literal local obstruction carried by the Petersen dot product, including the crossed-wire cases and arbitrary aligned chains.

Use the Petersen graph with outer cycle on 0..4, spokes i--(i+5), and inner edges (i+5)--((i+2 mod5)+5). A cubic four-pole has four loose half-edges, ordered into two named pairs, whose colors also contribute to the requirement of three different incident colors at every original vertex. Type G cuts two vertex-disjoint edges, retaining both endpoints and pairing the loose ends of each deleted edge. Type H deletes two adjacent vertices, pairing the two exterior loose ends from each deleted vertex.

**Exact color tensors.** For every G cut and every H cut in Petersen, the number of proper labeled 3-edge-colorings extending a specified ordered four-color assignment is:
- G: 2 if each pair is mixed and the two pairs have the same unordered color set; otherwise 0.
- H: 2 if each pair is monochromatic (the two colors may coincide); otherwise 0.

The support necessity is the parity lemma: every color occurs once at every internal cubic vertex, so its number of loose ends is congruent to the number of vertices modulo two. Both poles have even order. On four ends this forces the multiplicities either 4 or 2+2. A G coloring with both pairs monochromatic would reassemble a proper coloring of Petersen; impossible. Thus both pairs are mixed with the same unordered palette. An H coloring with both pairs mixed would let the two removed vertices be restored, joining them with the third color, also impossible. This argument only gives support restrictions, not the positive multiplicities. The exact positive counts are obtained by the following independent literal finite certificate, also checking Petersen itself has zero colorings.

## Complete finite replay

Use the following recurrence with a 3-bit used-color mask at each vertex. Choose an uncolored internal edge whose endpoints have the smallest number of available common colors (any tie order); for every bit outside the union of its two endpoint masks, set it in both, recurse, then unset it. If no color is possible reject. At a leaf each stub vertex has exactly two colored internal incidences; assign its unique unused bit to the ordered stub and increment that boundary entry. Check all 75 unordered independent-edge pairs of G (60 have a cross adjacency among the four endpoints, 15 do not) and all 15 adjacent-vertex deletions of H. Every G tensor has 12 nonzero assignments, each multiplicity 2; every H tensor has 9, each multiplicity 2. Example G cuts 01,57 and 01,79 give the two edge types; example H deletes vertices 0,1 with ordered endpoints (4,5),(2,6). Run the same recurrence with no deletions and no stubs: zero leaves survive. This is an actual edge-coloring enumeration, not the 120 proper **vertex** colorings.

## Crossing the four physical wires

Glue two poles using any bijection of their four loose ends. Of the 24 bijections, exactly 8 preserve the unordered partition into pairs (aligned); 16 cross it. Sum products of local multiplicities on matched assignments. The exact number of proper labeled edge colorings of each glued graph is

| pole types | aligned (8 bijections) | crossed (16 bijections) |
|---|---:|---:|
| G,H | 0 | 24 |
| G,G | 48 | 24 |
| H,H | 36 | 12 |

For G,H aligned constraints are disjoint; crossed, H's two monochromatic colors must be distinct, giving six assignments and multiplicity 4 each. On four ends with exactly two colors appearing twice, exactly one of the three pair partitions is monochromatic, the other two mixed. This gives the G,G crossed count 6·4. H,H crossed requires all four colors equal, giving 3·4. Aligned G,G and H,H have respectively 12 and 9 common assignments. All 24 permutations replayed against the two G types and H. Thus switching only the wiring can change uncolorability into exactly four colorings modulo global permutation of the three colors (24/6); this shows why contraction must retain the boundary names. No claim every wiring satisfies snark girth or cyclic-connectivity conventions.

## Arbitrarily long aligned products

A pair state is one of 9 ordered colors; the 3 equal states and 6 mixed states are disjoint. Regard the boundary tensors as 9×9 matrices from one pair to the other. H is a 3×3 block 2J on equal states, zero elsewhere. G is three 2×2 blocks 2J on the two orderings of each unordered mixed pair, zero elsewhere. They have respective nonzero eigenvalues 6 (multiplicity1) and 4 (multiplicity3); GH=HG=0. Gluing along ordered pair seams is ordinary matrix multiplication. For any aligned chain containing both types the full boundary tensor is zero. Closing an aligned chain of k identical poles into a ring sums diagonal entries, giving 6^k for H and 3·4^k for G; mixed chains give zero. Swapping the two ends within any pair does not change these formulas. For k≥2 the circular concatenations are cubic graphs with the actual prescribed cuts; no primeness, irreducibility, absence of additional small cuts, or four-level cutoff follows. This explains the uncolorability mechanism via orthogonal boundary supports, rather than an arithmetic analogy.

Archive: [Mondrian–Petersen seam holonomy](https://github.com/eliottcassidy2000/math/commit/74be0401adb3ef08340f8192294ddaa424631c39) keeps the actual translations at the seam; [four terminal words](https://github.com/eliottcassidy2000/math/commit/765d52b045cc9e72c3211d043621e2fe5add0cdd) keeps two named terminal coordinates before contraction; [p-color rooted gauge transfer](https://github.com/eliottcassidy2000/math/commit/9f9b43d69ce6673c48a20dba99057923287380e8) distinguishes changes of origin from the physical edge palette. Compare the peer's [Petersen 120 vertex-coloring register](https://github.com/eliottcassidy2000/each-problem/commit/06cd9afbadc8b67aa3c9e326ff2acedcff7ecdde): that counts vertex independent sets, whereas the present tensor counts proper edge assignments through four half-edges. The sharp zero is a named support mismatch, not a theorem about prime snarks or Moore57.
