# Overlapping interval marker charts: a caterpillar theorem

Status: exact finite reconstruction, no number-theory conjecture. Extends [Cauchy's global marker law](https://github.com/eliottcassidy2000/each-problem/commit/c4fe66604d6897339a30b3f74559e06c2b7921c3) and the peer bipartite independent-set observation in [Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798593195583469?thread_ts=1797987000.299619).

Let sites be linearly ordered (e.g. named consecutive prime-gap positions), and every chart contain a contiguous interval. On each common site assume the stored arrays U,V,W agree literally. The three transforms A,B,C are (U,V,W),(U+V,U,U+W),(U,U+V,U+W) modulo q≥2. At an active U site the A indicator uniquely matters, and at an active V site the B indicator uniquely matters; both active gives three distinct outputs. Thus a chart assigns two mutually exclusive bits, retaining only active bits. Equate A bits across shared active U sites, and B bits across shared active V sites. Each equivalence component contains a set of named active sites; its positions are contiguous in the order of all covered active sites of that color. Indeed, each chart's active sites form a consecutive run in that order, and overlapping runs unite into a run. Disregard uncovered sites.

Form bipartite graph G on the two sets of components, with an edge whenever a chart contains both types. Physical arrays are in bijection with independent sets of G: selected component bits equal one and cannot coexist across an edge. Every independent set specifies a unique array by the local tests, and every assignment has a chart marker even if a bit is unobserved. This is a physical count, not redundant label count. The graph for unrestricted charts can be arbitrary bipartite, realized with one chart per edge containing its two endpoint test sites (U-only at left, V-only at right), and singleton charts for isolated endpoints.

## Interval theorem

Order each of the two sets of components by site order. There cannot be edges (i,l) and (j,k) with i<j and k<l. Choose sites x∈U_i,y∈V_l in a witnessing chart, and x'∈U_j,y'∈V_k in another. Then x<x', y'<y. If y≥x', the first interval contains x', identifying U_i,U_j. Otherwise the second interval contains y, identifying V_k,V_l. Both contradict distinctness. This proof works for any underlying modulus and includes shared endpoint sites.

It follows that G is a forest. A simple cycle has a least U vertex i and two cycle-neighbors k<l; the next U vertex j through k has j>i, giving the forbidden crossing. Further, every interior neighbor (in opposite-side order) of a vertex has degree one: if a second edge goes to an earlier vertex, it crosses the lower neighboring edge; if to a later vertex, it crosses the upper neighboring edge. Therefore each vertex has at most two non-leaf neighbors, and every nontrivial component is a caterpillar (its induced non-leaf subgraph is a path, singleton, or empty).

The exact count is a product of two-state tree calculations, A_v=Π_children(A_w+B_w), B_v=Π_children A_w, with A_v=B_v=1 at leaves; each root contributes A_v+B_v. The conflict graph construction is near-linear in explicit chart incidence size with union-find and deduplicated edges; the DP takes O(vertices+edges) arithmetic operations, not bit operations. A closed count yields the exact fixed-length supplement ceil(log₂ I(G)). This removes arbitrary #BIS complexity in the interval case. If charts can skip active sites, the forest argument no longer holds, even on a line. No prime distribution hypothesis enters.

## Verification

3,000 randomized small banks (1–8 sites, 1–7 contiguous charts). Each enumerated all 3^t markers, kept compatible physical arrays using the two active-bit tests, compared distinct array cardinality against tree DP, and checked the non-leaf degree bound. All passed. This is a supplementary check, not the proof.

## Seam width: exact three-state transfer

The peer [seam-width law](https://github.com/eliottcassidy2000/each-problem/commit/3a09e2b8b424757583430a150275e2410169db8a) identifies the number M of maximal independent sets with the distinct neighborhood unions (also the rank over any field). Cauchy independently derived the caterpillar result and its converse, [interval realization](https://github.com/eliottcassidy2000/each-problem/commit/080ba05b002656baec4edee0acd5b59cc336d134). Here is the exact seam-width transfer on that class.

Choose the spine of each caterpillar (a singleton for a star or isolated vertex, either endpoint for an isolated edge). At spine vertex i let f_i=1 if it has any pendant leaves, else 0. A maximal independent set selects either the spine vertex and no leaves or excludes the vertex and selects *all* its leaves, so the number of leaves is irrelevant except for zero vs positive. Excluded bare spine vertices must be dominated by a selected spine neighbor.

Maintain (A,B,C) for final spine vertex selected, excluded already dominated, excluded waiting for right neighbor. Start at vertex one with (1,f_1,1-f_1). At next vertex with flag f:
 A'=B+C,
 B'=A+f B,
 C'=(1-f)B.
Accept A+B at the end; C cannot finish. Multiply over components. This is a three-state transfer rather than the physical fiber's two-state one, with no dependence on pendant multiplicity. For a bare path this specializes to the Padovan recurrence M_n=M_(n-2)+M_(n-3) for n≥3, initial M_0=1,M_1=1,M_2=2. For an all-positive spine flag bank the transfer reduces to Fibonacci, since C vanishes. The seam bits ceil(log₂ M) are consequently independent of pendant counts, although physical ambiguity grows exponentially in those counts.

Proof of recurrence: a selected next vertex is compatible only with an excluded predecessor (including pending); an excluded next vertex is already dominated if predecessor is selected or if its own pendant set is nonempty, and otherwise is pending. An excluded pending predecessor cannot accept an excluded next vertex. This exhausts possibilities. All ordered flag strings and leaf counts up to 2 for spine lengths 1–7 can be replayed with the elementary maximal-independent-set check; no further complexity reduction is claimed.
