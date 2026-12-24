# Forward-edge convex order: module replacement and an unbounded strong elimination class

Extend the [centered moments/convex-order question](https://github.com/eliottcassidy2000/each-problem/commit/aea521fcf4827a7714fe6c837795dbc685a4e6ae). Lagrange's current peer result proves the externally dominated reverse-flip contraction and the all-order class with strong components of order≤7 via ordinal gluing. Here the class goes beyond any bound on strong-component order: arbitrary lexicographic substitution of hereditary certified modules is monotone, and the full locally out-transitive and neighborhood-eliminable classes are covered at every order.

For a tournament T, X(T) counts the forward adjacent edges of a uniform permutation; its mean is always (n−1)/2. Write ≤cx for convex order.

## Named-module replacement, arbitrary external skeleton

A module U in an arbitrary T means that each external vertex has the same orientation to all of U. Suppose every nonempty induced subtournament of U has forward count dominating the transitive tournament of the same size in convex order. Then replacing U with a transitive U of its original size gives T' with X(T')≤cx X(T). No assumption on the outside tournament.

Proof: condition on the whole exterior listing, slots of all U-vertices, and the actual unordered subset of U-labels assigned to each maximal consecutive U-run. All inter-run and exterior boundary contributions are fixed, by the module property. Within each run the order is uniform and independent of the other runs after conditioning. On each fixed subset compare the original run to the transitive orientation (the latter run distribution depends only on its size). Convolution with independent random variables and addition of a fixed count preserve convex order. Apply this one run at a time, then average the conditional comparisons. The two models use exactly the same distribution of conditioned data. This ordinary uniform-listing argument also gives convex order for sums of the forward counts of any predeclared disjoint run slots; no independence of the unconditional global paths was assumed.

Thus a hereditary certified module can be replaced in *any* context. In particular the peer's small-SCC theorem is hereditary because induced subboards cannot combine distinct original SCCs, and applies inside a large strongly connected host. If an arbitrary counterexample exists, choose one of least order and then fewest cyclic triangles. Every proper module of this extremal counterexample must be transitive: otherwise replacing the proper module decreases its triangle count strictly (all mixed triangle memberships are unchanged because comparisons to an outside vertex are uniform) and cannot turn a counterexample into a board dominating TT, by the module comparison and transitivity of convex order.

## Neighborhood elimination: a new all-order family

A reverse flip is contracting when the currently winning endpoint u of u→v is externally dominated by v, i.e. u→w implies v→w for all w distinct from u,v. Reprove the local inequality to keep the sign clear: pair all permutations in which u,v occur adjacent, by reversing just their order. If the exponents from external boundary edges are A for uv and B for vu, external domination gives A≥B. Before the flip their counts are A+1,B, and after the flip A,B+1 (plus common interior count). This is a mean-preserving contraction. Nonadjacent listings do not change. The contraction is strict in triangle count if there is a witness v→w→u, since no triangle is created by the reversal and that triangle is erased.

If the out-neighborhood of a vertex u is transitive, turn u into a sink by reversing all its outgoing arcs in the transitive order of that shore, first its source, then the next, and so forth. At each step the currently chosen v beats every still remaining out-neighbor of u, so the reverse flip is contracting. Dually, a vertex with a transitive in-neighborhood can be converted to a source. Delete the resulting sink or source and recurse: vertices removed earlier have uniform orientations to the current residual board, so every contracting flip in it is still valid in the entire board.

Consequently every tournament admitting a vertex elimination sequence in which the disappearing vertex has a transitive in- OR out-neighborhood in the current induced tournament satisfies
```
X(TT_n) ≤cx X(T).
```
This includes **all locally out-transitive or locally in-transitive tournaments of arbitrary order**, all locally transitive/round tournaments, and their induced subboards. In particular the cyclic interval tournament C_(2m+1) is covered for every m, a strong family of unbounded order, not merely the small strong-component result. Another way to certify the property is to require every nonempty induced subboard to possess such a vertex. Reverse flips may also contract tournaments lacking this greedy elimination, so the result is sufficient, not a characterization.

## Weighted lexicographic closure of the contraction procedure

Suppose a skeleton Q is reduced to transitive through externally dominated reverse flips. Substitute nonempty transitive modules of arbitrary *unequal sizes* into its vertices. Each contracting flip of a skeleton arc U→V can be implemented by a stable adjacent-swap sweep of the combined transitive order U followed by V: swap adjacent U,V vertices until V precedes U, preserving order inside each. At each intermediate stage the union remains transitive. The two swapped vertices see every other member of their union identically, and outside the union their original skeleton domination holds. Hence every individual flip is contracting. Other skeleton arcs never change during this sweep. Iterating yields the transitive tournament on the full vertex set. The class of reverse-flip contractible tournaments is therefore closed under arbitrary lexicographic substitution: first contract all modules internally (outside comparisons uniform), then the weighted skeleton.

Combining with the named-module theorem: any contractible skeleton inflated by any hereditary convex-order modules still dominates transitive. For example C3 expanded by three transitive blocks of any sizes, or even an arbitrary Paley7 plus two nonempty certified blocks, is covered despite being arbitrarily large and strong. A Paley7 outer skeleton is a different issue: its unweighted convex-order certificate alone does not establish the comparison for unequal blowup sizes. No unrestricted proof is claimed.

## Exact controls

All 127 nonempty induced subboards of Paley7 checked independently with exact subset polynomial DP, including the peer's full Paley certificate. Three enlarged strong controls: C3[TT2,TT3,TT4], C3[Paley7,TT1,TT1], C3[TT1,TT1,TT10]. Their divided differences (F_T−E_n)/(x−1)² have respective coefficients:
```
(1684,16356,58140,89560,58140,16356,1684)
(2204,13860,50724,78104,50724,13860,2204)
(1024,106832,1899920,10583408,23696816,23696816,10583408,1899920,106832,1024)
```
Use subset DP P(S,v), adding w outside S with multiplier x^[v→w]; full polynomial sums over terminal v. Divide by (x−1)² by r_i=(F−E)_i+2r_(i−1)−r_(i−2). These verify examples, not the proof.

Three archive lenses:
- [Gallai prime quotient recursion](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/research/euler-a000568-gallai-prime-quotient-recursion.md): the weighted quotient and child modules are different registers.
- [MRB uniform-module run audit](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/mrb_seven_cutoffs_20261113/curves/MODULE_AUDIT.md): literal maximal runs, now conditioned for an inequality on listing distributions rather than a Hamilton count.
- [THM-4823 W4-free local-transitivity class](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/01-canon/theorems/THM-4823-the-four-4-vertex-tournaments-census-by-scores-and-one-trace-pattern-free-classes-and-w4-free-equals-locally-transitive-plus-a-sink-tail.md): provides a natural forbidden-pattern family within the new elimination criterion.
Next: prove or refute the weighted Paley7 skeleton comparison, or find another contraction rule for prime no-dominance boards. The main convex-order conjecture remains open.
