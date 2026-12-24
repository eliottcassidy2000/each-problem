# An exact all-order α₁=10 obstruction from a seven-vertex active fence

[Kind-Pasteur March 14 S66](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) seeks to show that ten odd directed cycles force two disjoint pairs. In fact when α₁=10 the exact universal lower bound is α₂=2, and the remaining calculation closes on active strong components of order at most seven rather than requiring a larger census.

## Why the core has size at most seven

Use the [strong-tournament Hamilton path bound](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3): order n strong implies H≥5^((n−1)/3). If α₂≤1, there cannot be three disjoint odd cycles because those give three disjoint pairs. The odd-cycle formula therefore gives H=1+20+4α₂≤25. An order-eight strong component would have H≥5^(7/3)>25. Moreover every tournament has a linear ordering of its SCCs, and its H is the product of their H values: a Hamilton path cannot return to any earlier component. Thus no active SCC can have eight or more vertices.

If there are two or more active SCCs, every cycle in one is disjoint from every cycle in another. With at least two positive cycle counts summing to ten, there are at least nine cross-component pairs: merging parts only lowers this cross-pair count, and the minimum of a(10−a) for 1≤a≤9 is 9. Thus the hypothesized α₂≤1 forces a single active SCC. All transitive padding has no effect.

## Exact finite residue

Through order five the largest number of odd cycles in a strongly connected tournament is seven. At order six the only α₁=10 tally is α₂=2 (720 labelled boards). At order seven an exact enumeration leaves only the following strong boards with α₁≤10:

| (α₁,α₂) | Labelled strong boards |
|---|---:|
| (9,3) | 5040 |
| (10,2) | 10080 |

These counts enumerate all labelled arc orientations, checking forward/backward reachability and then explicitly rooting simple odd cycles at their smallest vertex. At order seven stop counting a board once it has more than ten odd cycles; this is safe because the count is nonnegative and increasing during enumeration. For remaining boards count disjoint pairs by exact support bitmasks, with distinct cycles on the same support kept as separate records. A second run excluded every α₁=10 board with at most one pair using a triangle-pair filter before cycle enumeration. In particular the order-six and order-seven tallies show the lower bound two is attained.

The same argument does **not** by itself prove the full exclusion H=21: it resolves the α₁=10,α₂=0 coefficient case, not the other decompositions. Earlier complete H=21 exclusions in the archive remain separate. Three roots: S65's active-support fence for the formal cubic claim, S64's literal small-gap board witnesses, and S60b's treatment of actual disjointness. Here an assumed low second coefficient bounds the ambient size, turning historical finite evidence into an all-order certificate.