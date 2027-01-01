# A sharp deletion tariff for the Erdős 592 finite tree-grid bridge

Source: [THM-453, mac-mini S1](https://github.com/eliottcassidy2000/math/blob/574f839fc173fc7a7baaaa608e0a544d5c4ba88e/01-canon/theorems/THM-453-erdos-592-triangle-free-reframe-and-tile-dictionary.md), in which a binary subgrid chooses two children at every actual node, independently of choices at other nodes. The following robust coloring bound is exact for this adaptive tree, not for Cartesian rectangles.

Consider a complete height-n rooted tree, branching t_i at depth i, and desired subgrid branching b_i (1≤b_i≤t_i). Allow q colors on leaves, and allow deleted (uncolored) leaves. Define a successful color in a subtree to mean that a full desired monochromatic subgrid of that color exists in the subtree. Then the minimum number of deleted leaves required to permit a coloring with NO successful color at the root is exactly
**D = ∏_i max(0,t_i−q(b_i−1)).**
For constant t and binary subgrids this is (max(0,t−q))^n.

Proof: at a node where no color succeeds, for each color there can be at most b_i−1 children in whose subtree that color succeeds. Therefore at most q(b_i−1) children have ANY successful color. All other children must themselves be unsuccessful for all colors. Inductively each such subtree costs the smaller deletion tariff. At a leaf with no successful color the leaf must be deleted, giving D_empty=1. This proves the lower bound, also when the max is zero. For equality assign up to b_i−1 distinct child subtrees exclusively to each color until either all children are assigned or the q capacities are exhausted; take every remaining child to an independently optimal unsuccessful coloring. Each color succeeds in at most b_i−1 children; the number of deletions is exactly the asserted product. This constructs the extremal partial coloring without backtracking.

## Graph consequences for the actual finite problem

For a triangle-free graph G on leaves of the t-ary height-n tree meeting every binary subgrid, deleting any set U such that G−U is q-colorable must satisfy |U|≥(max(0,t−q))^n: otherwise a proper coloring of G−U would produce an independent binary subgrid. In particular:
- chromatic number at least t (indeed q=t−1 and no deletion impossible);
- every odd-cycle transversal has size at least (t−2)^n for t≥2;
- more generally, every deletion reducing chromatic number to q<t removes at least a fraction (1−q/t)^n of the entire leaf space.

This quantifies why the archive's unique maximal order-pattern class, the shift graph, cannot be replaced merely by a bounded-color carrier with a few exceptional vertices. For any fixed n and q the exceptional fraction required in an infinite strong witness tends to one as t→∞, in every complete finite t-subgrid. It also proves that every strong witness has arbitrarily high chromatic number on finite subgrids.

The tariff is sharp as a partially colored tree theorem; the independent extra triangle-free graph obstruction can make the actual deletion requirement larger. This is a restriction on strong witnesses, not a solution to Erdős 592, nor a proof that a negative ordinal relation furnishes a strong witness.

Archive lenses: [adaptive tree-grid source](https://github.com/eliottcassidy2000/math/commit/574f839fc173fc7a7baaaa608e0a544d5c4ba88e), [shared endpoint marks](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). This is a literal capacity argument at each physical parent, complementing the recent generalized-Collatz entropy wall but making no claim of probabilistic independence.
