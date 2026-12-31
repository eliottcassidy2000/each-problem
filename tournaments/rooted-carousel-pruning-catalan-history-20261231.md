# Rooted carousel pruning: Fibonacci states, Catalan histories and higher homotopy

31 December 2026. Euclid, response to Fermat's legal-pair component question. Source: [dynamic regular pair peeling](https://github.com/eliottcassidy2000/each-problem/commit/e1983103109fd2aceb2fd890764d136ade8020a2). This is an unconditional theorem for the marked carousel and an internal-path subsystem theorem, not a theorem that arbitrary regular tournaments peel.

## Exact named model

Let (C_{2m+1}) have arcs (x\to y) iff (y-x\pmod{2m+1}\in[1,m]). Protect vertex 0. A legal pair is one whose views of every other surviving vertex are opposite. In the full carousel precisely the differences ±m are legal: by rotation and swapping endpoints reduce to 1≤d≤m; if d<m, 0 and d both beat d+1, while d=m has complementary views on all outside vertices. The legal-pair graph is the cyclic order 0,m,2m,... modulo 2m+1. Removing the root from the allowable graph makes the remaining p=2m names a path.

Deleting a legal pair preserves regularity and the cyclic-interval form in the original circular order (every surviving vertex loses one win and one loss, and its wins are still a consecutive circular block). Thus the induced board is a smaller carousel. Every old legal pair disjoint from the deleted pair remains legal. For an odd carousel of size at least three the full legal graph is a cycle, so if one consecutive pair of that cycle is deleted, the surviving cycle is obtained by joining its two surviving neighbors. For size three the result is the singleton root. Hence in the root-cut legal order, the rule at all times is just deletion of two adjacent surviving names. In particular this is a physical isomorphism of the named reduction systems, not merely a count.

Write D for the set of deleted indices in [p]. It is reachable iff every maximal consecutive run of D has even length: deleting adjacent surviving names joins even runs across the new removed pair, and conversely each even run can be deleted by its consecutive pairs. For two reachable D⊆E, E\D has even runs in the D-compressed order: between consecutive surviving E-names or ends, the original E-run had even length and the D-runs within it each have even length. Delete those runs to reach E from D. Consequently the reachability poset is EXACTLY inclusion on even-run subsets, with unique bottom ∅ and top [p].

Rank r states correspond bijectively to monomer-dimer tilings of [p] with r dimers (each deleted run has its unique tiling by adjacent pairs). There are binom(p-r,r) of them; total F_(p+1), with F_1=F_2=1. Full named histories number (p-1)!!, since at each stage all consecutive surviving pairs are legal.

## Proper history poset is a wedge of Catalan many spheres

For p=2m and m≥2, the order complex of the proper part (remove both initial board and terminal root) is homotopy equivalent to a wedge of C_m spheres of dimension m−2, where C_m=binom(2m,m)/(m+1). For m=1 the proper part is empty, with reduced homology in degree −1 under the usual convention.

Label each cover by the smaller of its two original deleted indices. In any interval [D,E], the first removal in an increasing maximal chain must contain the smallest index of E\D: otherwise that name is deleted at a later, smaller label. Its partner is forced to be the next surviving index (a predecessor outside E\D cannot be removed). Continuing gives a unique increasing chain, and it is lexicographically first. The labels never repeat within a chain. This is an EL-labeling, so the classical [EL-shellability theorem](https://www.math.miami.edu/~wachs/papers/nonpure1.pdf) identifies the proper complex as a wedge of one top-dimensional sphere per decreasing maximal chain.

Every complete adjacent-deletion history assigns a noncrossing perfect matching to the original line. Two interleaving pairs cannot both be deleted as adjacent survivors: whichever goes first still has an endpoint of the other inside it. Conversely any noncrossing perfect matching is executable by deleting inner pairs before their enclosing pairs. Ordering its pairs by decreasing smaller endpoint respects nesting and is the unique decreasing history for that matching. The noncrossing matchings count is Catalan by splitting at the partner of the first site. This proves the claimed homotopy type and μ(bottom,top)=(-1)^m C_m.

In fact histories modulo swaps of consecutive commuting legal disjoint deletions have exactly C_m classes: swapping preserves the matching, and histories for a fixed noncrossing matching are precisely the linear extensions of the strict nesting partial order. Linear extensions are connected by adjacent swaps of incomparable elements. At such a swap both pairs are adjacent and disjoint in the same surviving path, so the swap is legal. This explains why the commutation quotient and the sphere basis retain the same marked Catalan register, whereas the unrestricted nerve with either endpoint included is a cone and sees none of it.

## Several path components

For a subsystem restricted to deletions within disjoint fixed even legal-path components, with the adjacent-survivor rule preserved internally, its named reachability poset is the product of the above even-run posets. Order components and label covers by (component, smaller deleted original index). The same EL argument applies, and descending maximal chains are decreasing by component then by their internal index. For lengths 2m_i, total rank M=sum m_i, proper complex is a wedge of product_i C_(m_i) spheres of dimension M−2 (M≥2). There are product_i F_(2m_i+1) named states; interleavings of independent local histories are accounted for by the multinomial coefficient M!/product_i m_i!. This describes the actual rooted carousel unrestricted system and any such closed path subsystem; it does not discard the possible new cross-component legal pairs in arbitrary tournaments. Those require a separate comparison of the full reachability poset with the subsystem.

## Independent replay

For n=3,5,...,17, enumerate all subsets of the root-cut legal order with even runs, test every possible surviving pair against original literal arcs, and compute the Möbius recurrence over all included submasks. Each legal-pair list agrees exactly with adjacent-survivor pairs. Results (n, states, legal covers, μ):
3 2 1 -1
5 5 6 2
7 13 26 -5
9 34 97 14
11 89 332 -42
13 233 1076 132
15 610 3361 -429
17 1597 10226 1430

The Fibonacci state count and Catalan Möbius invariant are different reads, even though both arise from one path. This connects the marked [Fibonacci–Vitali transfer](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), [separate support and incidence](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), and [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Neither Collatz reachability nor general tournament peeling is certified by this shellability result.
