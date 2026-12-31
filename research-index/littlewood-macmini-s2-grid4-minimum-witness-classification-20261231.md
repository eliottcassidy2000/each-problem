# June 9 mac-mini S2: exact f_grid(4)=30 and all minimal witnesses

[Archived source](https://github.com/eliottcassidy2000/math/commit/1715ca9ce9d0db8d3293579e17d3bf60a140b295) gives f_grid(2)=1, f_grid(3)=7 and f_grid(4)<=30 (search timed out before proving optimality). This closes the finite minimum and classifies every optimal witness.

On the height-two 4-ary tree, vertices are (row,column) in [4]^2. A binary subgrid consists of two distinct rows with two leaves chosen independently in each. A witness is a triangle-free simple graph meeting every such four-set in an edge. Let f_grid(4) be its minimum edge count.

**Theorem.** f_grid(4)=30. Every minimum witness has a 3-star in each row; each pair of rows is joined by a perfect matching on their three leaves, with no other cross edges. The six matchings must have no triangle across three rows. The total number of labeled minimum witnesses (named rows and columns) is 4^4 * 6^4 =331,776.

## Exact seven-type pair tariff
Every induced row is a triangle-free graph on four vertices. The seven unlabeled types with lex upper-triangle edge masks are 0 (empty), 1 (one edge), 3 (P3 + isolated), 7 (star), 12 (two independent edges), 13 (P4), 30 (C4). Denote the type index 0..6 in that order. For types i,j, let m_ij be the minimum number of cross edges such that their union is triangle-free and has no independent pair in each row jointly independent. The tariff is:
[[7,6,6,5,8,6,"impossible"],[6,4,4,4,8,4,"impossible"],[6,4,4,4,"impossible",4,"impossible"],[5,4,4,3,5,4,"impossible"],[8,8,"impossible",5,8,"impossible",4],[6,4,4,4,"impossible",4,4],["impossible","impossible","impossible","impossible",4,4,4]]
The diagonal and symmetric entries are in the same type order. This is a finite exact 16-bit check, not a SAT verdict. To replay: for each representative row mask, compute its edge list and independent-pair list. Enumerate all 2^16 cross masks with bit (4u+v) meaning the edge from the u-th first-row vertex to v-th second-row vertex. Reject if (i) an internal row edge has a common neighbor in the other row; (ii) some independent pair from each row has no cross edge. Among survivors take the minimum popcount (or impossible). This enumerates all possibilities because relabeling within each row is independent. Exact minimum counts for each type pair are
[[96,16,128,72,24,40,0],[16,1,4,9,8,1,0],[128,4,16,36,0,8,0],[72,9,36,6,24,21,0],[24,8,0,24,8,0,8],[40,1,8,21,0,7,8],[0,0,0,0,8,8,16]]
and the row types themselves can be checked by exhaustive canonicalization of the 64 labeled row masks under S4.

The total graph edge count is at least sum of row-edge counts plus sum of the six tariffs. For sorted profiles of four row types, the only ones with lower bound <=30 are:
- [1,1,1,1]:28,
- [1,1,1,2]:29,
- [1,1,1,3], [1,1,1,5], [1,1,2,2], [3,3,3,3]:30.
These follow by enumerating just binom(10,4)=210 sorted profiles (repetition allowed).

For two type-1 rows, the unique minimum four-edge cross pattern is the K2,2 on their two isolated vertices. All twelve feasible five-edge patterns still contain that same K2,2. These statements are directly checked by the same 16-bit replay. Thus if all four rows have type1 and total <=30, there is at most one row pair of cost >=6. Every other pair joins its two isolates completely. K4 minus at most one edge contains a triangle of rows, whose isolate sets give an actual triangle. Impossible. If three rows have type1, [1,1,1,2] has only one spare edge under the budget, and [1,1,1,3], [1,1,1,5] have none, so all three type1 pairs again contain K2,2 and force a triangle.

For profile [1,1,2,2] every tariff must attain minimum at a 30-edge budget. The type1/type2 cross pattern has exactly four feasible four-edge masks (43520,44032,51712,52224); in each the two isolated vertices of the type1 row are both adjacent to the isolated vertex (index3) of the P3 row. Two type1 rows have their isolate pairs completely joined, so either type2 row gives a triangle. Thus that profile is impossible too.

The only survivors are four claws. Their mutual minimum cross masks are exactly the six perfect matchings between the three leaves (also follows directly because all independent pairs are leaf pairs, and hitting every 2-by-2 rectangle with three edges requires one edge in each row and column of the 3x3 leaf matrix). This proves the minimum-witness structure and lower bound30.

## Construction and full count
Label leaves in each row by F3, centers separately. For rows i<j join leaf x in i to leaf x+1 in j. With internal spokes only, triangles cannot use any center across rows. For three different rows, a triangle would require 1+1=1 mod3, impossible. Each pair of independent two-leaf subsets is joined by some matching edge because two 2-subsets of a 3-set intersect. So 12 spokes +18 matching edges=30, giving equality.

Count all minimizers: choose each row center (4^4). For the matchings among the leaves, choose the first row's three outgoing matchings independently (6^3 possibilities). Permute leaves on rows 1,2,3 to normalize these three matchings to identity while retaining row0 labels. The remaining three matchings must be derangements to avoid a triangle with row0, hence shifts by +1 or -1 in F3. A triangle on rows1,2,3 occurs iff d12+d23=d13 mod3; precisely two of the eight shift choices satisfy this, leaving six. Hence total 4^4 * 6^3 * 6 =331,776. No assumptions of invariance under row translations are required; this is the full labeled optimum. 

## Scope
The proof concerns the exact finite grid game, not the transfinite ordinal relation. Current #592 classification was read in the preceding transfer; this closes a previously unproved finite optimization side problem and identifies its extremizers rather than claiming to resolve the ordinal theorem independently.

Archive lenses: [Petersen finite-cycle coverage](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), [degree versus complement cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4), [named endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). This is a pairwise tariff plus a genuinely three-row holonomy obstruction, much like the finite ternary shadow gap.
