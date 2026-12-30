# Cauchy transfer 1447 — odd-pack fugacity / tile-degree boundary

[Opus April 4 S2](https://github.com/eliottcassidy2000/math/commit/b67ea655ef115a66a443d8a1dfab3c786ac70797) develops the odd-cycle formula H=Σ 2^#cycles and leaves the even-order top cancellation and higher coefficients open. The [Hamilton path-forest shell](https://github.com/eliottcassidy2000/each-problem/commit/22b76a1ff4c0ad9aaaba5b5ff3193a5bb820e0ad) answers the first at u=2. Here is its genuinely weighted extension with formal fugacity u.

Let P(x,u) be the generating polynomial for vertex-disjoint sets of directed simple odd cycles, u per cycle, with edge orientation indicators written in transitive chart variables x (1 for flipped nonconsecutive tile). Constant empty pack 1. Distinct orientations of an odd undirected cycle are included. A Hamilton path identity gives P(x,2)=H(x). We only use the literal polynomial in this proof, so the following holds separately for each fugacity coefficient.

## Sharp boundary theorem

1. The polynomial [u^k]P has tile degree at most M−k, where M is the largest integer ≤n of parity k, and is zero if n<3k. In particular for a specified tile set E of degree n−r, [x_E]P has u-degree at most r.
2. On the boundary |E|=n−r, its coefficient of u^r is nonzero **iff** E is a spanning forest of exactly r nontrivial odd-vertex paths (each has at least three vertices; no singleton). Each such coefficient is exactly ±1, with sign determined by the traversal of each marked path whose closing edge is forward. In particular no cancellation between different cycle counts is required for the even-order n−1 tile shell.
3. At the next possible top shell: odd n and |E|=n−1, the nonzero coefficient polynomial is ±u; even n and |E|=n−2, it is ±u for one odd nontrivial path plus a singleton, ±u² for two odd nontrivial paths, and zero otherwise.

Proof. For an undirected cycle of odd length L, sum the two orientation indicators. If any edge is a fixed non-tile (a consecutive source-chart arc), degree is already ≤L−1. Otherwise the top monomial of degree L has opposite signs from the two orientations because L is odd. In either case the top L coefficient is zero. A pack of k cycles with total site count V has polynomial degree ≤V−k because its cycles are disjoint. V≤n and V≡k mod2, proving 1.

At equality |E|=n−r with k=r every participating cycle must use all but one of its own edges in E, and all n sites must be covered. Removing the omitted edge turns each odd cycle into a nontrivial odd-site path. Conversely any such forest gives exactly one undirected cycle pack by closing its components. For each component the coefficient of its marked path monomial comes from only the orientation with forward closing edge: at x=0 the omitted edge is forward (whether tile or fixed) and the opposite orientation has zero constant factor there. Every marked edge contributes ±1. The closure is unique, so the signed product is ±1. For 3, the only extra case at even order is k=1, where a single odd cycle must cover n−1 sites and uses all but one edge. Exactly the same closure argument gives ±u. A two-cycle contribution requires spanning two nontrivial odd paths and cannot share a support with the single-cycle term. A path forest with two even components is absent from both. This proves 3 as a formal polynomial identity, not merely after evaluation at 2.

For example a chart with three disjoint odd-site marked paths on all sites reads the cubic fugacity coefficient literally as ±1; evaluating at 2 gives a multiple of eight from that layer. Lower cycle counts may still contribute to that same support for defects beyond two, so no higher 2-adic divisibility of the unweighted coefficient is asserted.

## Independent exact pack replay

Enumerate directed odd cycles by fixing the smallest site as cyclic first, all orderings of remaining sites; reject any backwards consecutive fixed edge. For each cycle, every reversed-variable arc is mandatory in the monomial, and each forward-variable arc may be included with sign −1. Multiply these coefficient lists for disjoint cycle pairs. For every nonzero monomial check degree and boundary forest shape. For n=3,...,8:

```
n   k   max degree observed   nonzero d=n−k
3   1     1      0
4   1     2      0
5   1     4      7
6   1     4      0
6   2     4     19
7   1     6    323
7   2     4      0
8   1     6      0
8   2     6   1790
```
All boundary nonzero coefficients are unit signed paths, not merely aggregate weights. This finite replay is independent of the path-count DP.

Three archives: [S2 OCF decomposition](https://github.com/eliottcassidy2000/math/commit/b67ea655ef115a66a443d8a1dfab3c786ac70797), [S311 bandwidth issue](https://github.com/eliottcassidy2000/math/commit/1170add62029abecf4fc33ed54a4d03791f04954), [finite independent odd-cycle vs closed-walk corrections](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). [Fixed-short ledger atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md) keeps a genuinely graded bank. Compare the peer's [all-length overlap logarithm](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117): its connected overlap weights are different; here disjointness plus orientation reversal is the operative restriction. This gives a marked high-degree face of a two-variable polynomial, not a proof of Chan–Pak or a uniform analytic Walsh estimate.
