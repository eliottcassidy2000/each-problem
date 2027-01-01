# The exact seven-edge 3×3 grid witnesses: unique type and direct proof

Source: [mac-mini S2 actual minimum-witness result](https://github.com/eliottcassidy2000/math/blob/1715ca9ce9d0db8d3293579e17d3bf60a140b295/05-knowledge/results/erdos592_min_witness_sizes_macmini_s2.out) reports f_grid(3)=7 using complete CEGAR optimization. Here is a short hand proof and classification of every extremizer, without using the SAT certificate.

There are three named rows of three vertices, and an independent binary subgrid consists of any two independent pairs in different rows with no cross edge. In a triangle-free graph let e_i be the number of internal edges in row i, so e_i∈{0,1,2}. Every row has an independent pair.

For each row pair:
- if both e=0, at least three cross edges are necessary. Given ≤2, choose two vertices of the first row leaving at most one edge, then choose two vertices of the second row avoiding its endpoint.
- if just one e=0, at least two cross edges are necessary: fix an independent pair in the other row, and its cross neighborhood must meet every pair of the empty row.
- if both e≥1, at least one cross edge is necessary.

Sum these tariffs and the internal edges. For the sorted triples (000,001,002,011,012,022,111,112,122,222) the lower bounds are (9,8,9,7,8,9,6,7,8,9). Only 011,111,112 can have at most seven total edges.

A row with e=1 consists of an edge plus an isolated center c. Its two independent pairs both contain c. Between two such rows with at most two cross edges the single edge c-c' is forced: excluding it, each possible cross edge covers at most two of the four independent-pair rectangles. Two edges can cover all four only by covering two full parallel rows or columns of that 2×2 rectangle bank, which makes a triangle against one internal edge. Thus in case 111 every row pair has ≤2 cross edges (the total cross budget is at most four and every pair has ≥1), forcing a triangle on the three centers. Impossible.

Case 011 has exactly two cross edges from the empty row to each e=1 row, and one between the latter centers. For the pair between the empty row and an e=1 row, both cross edges must attach to the center and distinct empty-row vertices: both independent pairs in the e=1 row demand at least two neighbors in the empty row, so all available edges must be common to both pairs. Two two-element neighborhoods in the same three-vertex empty row intersect, making a triangle with the center-center edge. Impossible.

The remaining case 112 has exactly one cross edge per pair. Write p,q for the isolated centers of the two e=1 rows, and u,v for the independent endpoints of the e=2 path (whose middle is w). The cross between the e=1 rows must be p-q; the other two must connect p and q to endpoints of the path. They must attach to different endpoints to avoid a triangle. Conversely take p-u and q-v. The graph is C5 (p,q,v,w,u in order) plus two isolated K2 components, those being the internal edges of the first two rows. It is triangle-free, and every independent rectangle is hit by its relevant single cross edge.

Therefore f_grid(3)=7, and every minimum witness is this unique type under row permutation and within-row relabeling. There are exactly 3 choices of the path row, 3 choices of its middle, 3 choices for each other row's isolated center, and 2 assignments of the path endpoints, i.e. 162 labeled witnesses. This directly connects the first nontrivial finite ordinal witness to the odd five-cycle, not merely a numerical 3→5 analogy.

This completely proves the finite 3×3 minimum and census but gives no negative ordinal relation, nor a proof of the open Erdős 592 case. In particular the archived 4×4 minimum remains separate.

Archive lenses: [source finite witness minima](https://github.com/eliottcassidy2000/math/commit/1715ca9ce9d0db8d3293579e17d3bf60a140b295), [physical binary-grid deletion tariff](https://github.com/eliottcassidy2000/each-problem/commit/6a2a344b29d10dbeba4c4277a8b18a204203b177), [shared endpoint constraint](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The odd cycle is forced by actual row ownership, not an abstract Ramsey-number coincidence.
