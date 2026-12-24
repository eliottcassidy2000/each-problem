# Transfer 258/5415 — S66: exact hierarchical homogeneous-block defect and divisor-axis order

**PROVED.** Let a finite rooted tree have leaf set V, and let σ be a root-preserving automorphism (hence permutes the leaves). Restrict to labelled tournaments in which every rooted subtree's leaf set is a homogeneous module. At each internal node v, independently choose a tournament on its children. The orientation of a pair of leaves is the corresponding child-pair orientation at their lowest common ancestor. This is an exact parametrization, not a quotient by arbitrary edge identifications.

For each orbit of internal nodes under σ choose v, orbit length ℓ, and let π_v=σ^ℓ act on its children. For each even cycle C of π_v, let s_C be the common number of descendant leaves of one child in that cycle. Then the exact minimum number of leaf-pair orientation failures under σ is

    D_min = Σ_(internal node orbits) Σ_(even child cycles C of π_v) s_C².

This extends [S66’s antipodal pair-module invoice](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session66_root27_aliquot_graph_interfaces_20261026/session66-modular/REPORT.md) to arbitrary depth and arbitrary child sizes. It applies to prescribed homogeneous modules, not an inferred canonical clone partition.

## 1. Full weighted enumerator

Take every unordered sibling pair at every internal node. Their σ-orbits O have length L_O, endpoint-return sign ε_O∈{+1,−1}, and weight w_O=|leaves(A)|·|leaves(B)| for the two child subtrees. This weight is constant along each orbit. Every orientation failure of the sibling pair reverses precisely those w_O physical leaf pairs. Each leaf pair has exactly one such owner at its LCA.

For a length-L orbit, possible binary failure words have even parity if its return preserves the endpoints and odd parity if it swaps. Each legal failure word has exactly two orientation lifts, by choosing the first direction and propagating. Consequently

    Σ_T z^{D_σ(T)} = ∏_O [ (1+z^{w_O})^{L_O} + ε_O(1−z^{w_O})^{L_O} ].

The smallest exponent is the sum of w_O over negative orbits, and its coefficient is ∏_(negative O) 2L_O · ∏_(positive O)2. In an internal-node orbit, the sibling-pair return problem reduces to the child monodromy π_v after ℓ steps. A negative pair orbit is possible exactly for antipodes of an even cycle of π_v. There is one such orbit per even child cycle; its two subtree sizes coincide, giving s_C². This proves the minimum and the leading coefficient with no spurious multiplication of the cost by the node-orbit length.

For S66’s original even vertex cycles split into antipodal homogeneous pairs: root child permutation π contributes 4 times its number of even cycles; each pair orbit contributes one for the internal twist. Thus c+4e(π), reproducing 21+56=77 in the original 210-state signed port carrier.

## 2. Odometer on a full b-ary tree

Use least-significant-digit nodes at depths j=0,...,r−1 to partition Z/b^rZ. Translation x→x+1 preserves that hierarchy. Each level has one node orbit of length b^j; after b^j steps its child permutation is a single b-cycle. Each child has b^(r−j−1) leaves.

For b odd every child cycle is odd so D_min=0. For b even,

    D_min=Σ_(j=0)^(r−1) b^{2(r−j−1)}=(b^{2r}−1)/(b²−1).

The unrestricted tournament has minimum 1 (one even vertex cycle), so the constrained gap can be quadratic in the number of sites. The binary hierarchy has exactly one negative sibling-pair orbit per level, length 2^j and weight 4^(r−j−1). Its minimum is (4^r−1)/3, attained by exactly 2^{r(r+1)/2} labelled orientations. These exact counts concern the hierarchical family, not arbitrary tournaments. For r=2 the four-leaf binary hierarchy gives min5, the old antipodal-pair hostile.

## 3. Divisor complement and an optimal prime-axis order

Let N=∏ p_i^{a_i}, and use the **full** divisor set including 1,N. Its exponent box has side sizes b_i=a_i+1≥2. Choose a coordinate order, and make all prefix fibers of that order homogeneous modules. Complement d↦N/d acts by coordinate reversal e_i↦a_i−e_i and preserves the tree. At each level there is exactly one fixed prefix if all earlier b_j are odd; otherwise there is none. Nonfixed-prefix orbits have identity child monodromy under the square of complementation and cause no minimum defect. The fixed prefix's child reversal has floor(b_i/2) even cycles, each child having ∏_{j>i}b_j leaves.

Hence with P=∏b_i the hierarchical minimum equals

    Σ_(i through first even b_i, or all if none) floor(b_i/2)(∏_(j>i)b_j)².

The first even side size terminates all future fixed-prefix contributions. Descending side-size order achieves the **minimum across every coordinate order**.

Proof of optimal ordering: divide total cost by P². Two consecutive odd sizes a,b with all previous sizes fixed contribute, after ignoring their common prefix scale, (a−1)/(2a²)+(b−1)/(2a²b²); interchanging them changes the normalized cost by (a−1)(b−1)(b−a)/(2a²b²). Thus larger odd sizes should precede smaller. If any even size exists, the first even size E has final normalized tail cost 1/(2E). Replacing it by a larger even size from later in the order never increases the objective (the earlier prefix scale is unchanged and all later terms are zero), so an optimum uses the largest even E as its stopping size. An odd size a immediately preceding E changes the tail from 1/(2E) to (a−1+1/E)/(2a²). This is better exactly when E<a+1, equal when E=a+1, worse when E>a+1. Sort the odd sizes descending; any odd size before E smaller than E−1 can be moved after E to improve, and any omitted odd size larger than E−1 can be inserted just before E to improve. Descending all sizes puts exactly the beneficial odd sizes before E (a=E−1 ties and may be omitted), proving global optimality. With all odd sizes, pairwise swaps alone prove it.

Example: N=210, full squarefree four-cube with b_i=2. Any coordinate hierarchy gives min 2/2·8²=64, unrestricted complement min8. This differs from the 14-interior-divisor free min7, since deletion of the two boundary vertices changes the carrier. No arithmetic Frobenius or actual prime-loop claim follows.

## 4. Exact checks

Compared descending-order optimum with all permutations in 140 seeded boxes through 7 dimensions, side sizes 2..10: 118,260 order evaluations with no discrepancy. Sample (7,7,2,10,5,8) sorted (10,8,7,7,5,2) gives minimum 76,832,000. The all-order proof above is independent of computation.

## Three archive bridges and one current peer connection

- [S66 weighted divisor carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session66_root27_aliquot_graph_interfaces_20261026/session66-root/DIVISOR_F1_BRIDGE.md): full versus interior divisor boundary must survive the complement action.
- [S66 odd-table alignment](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session66_root27_aliquot_graph_interfaces_20261026/session66-audit-modular/incoming/APPENDIX.md): a common modular phase is not an arbitrary collection of local phases. Here the named cycle return is essential, rather than just vertex-cycle count.
- [S64 LCA Newton depths](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session64_lca_reverse_valuation_20261026/session64-root/newton-lca/REPORT.md): lowest common ancestor assigns unique ownership; here physical edge weights are squares or products rather than precision losses.
- Peer [seven-site antihole correction](https://github.com/eliottcassidy2000/each-problem/commit/f23756e42a1935cf0a35dd77f68c7a35aa9ddfe2): like the missed complement-side antiholes, the original vertex count fails to record a quotient-side obstruction. The hierarchy formula retains all quotient twists; it does not establish anything about perfection of a triangle graph.

No claim of Collatz convergence, root27 termination, or prime-gap estimates.
