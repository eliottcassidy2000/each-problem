# Transfer 1383 (opus S197): self-converse backbone has exponentially many sealed internal cubes

Historical source: [opus S197, 2026-03-23](https://github.com/eliottcassidy2000/math/commit/76613231b66a6c262d7e6687ee683c6ac67b3c4d), at the frozen source snapshot. Its literal small census gave SC classes 2,2,8 at orders 3,4,5, and the n=5 ordinary SC subgraph has 12 edges, not a tree and not bipartite. The script extrapolates a density-driven fragmentation at n=8 and predicts O(SC^{1/2}) components. We give an all-order-scale theorem in the full ordinary SC one-arc flip graph (not just the fixed-anti-map subgraph), contradicting that proposed component upper order.

## Sealed exterior chart theorem

Let n=2m or 2m+1. Fix an involution α of n labels with m transpositions and 0 or 1 fixed vertex. A tournament anti-invariant under α has exactly m α-fixed unordered edges (the antipodal edges), each free, and one free sign per two-element α-orbit of remaining edges. There are d_ext=(binom(n,2)−m)/2 independent exterior signs: m²−m for even n and m² for odd n. A fixed exterior assignment gives a full m-dimensional internal sign cube.

**Claim:** all but a 2^(−Ω(n)) fraction of the exterior assignments are sealed: for EVERY choice of the m internal signs, the resulting tournament has α as its unique anti-involution; any one-arc flip that yields a self-converse tournament is necessarily an α-fixed internal-edge flip.

Let β≠α be another involution of the same cycle type. Put S={v:αv≠βv}, k=|S|. S and its complement are invariant under both involutions: if αv=βv=w then αw=βw=v. The product αβ moves precisely k vertices. Its action on unordered pairs fixes at most binom(n−k,2)+k/2 edges, since only pairs of fixed vertices and its own transposition pairs can be setwise fixed. Hence at least
    q = k(n−k/2−1)
unordered edges satisfy αe≠βe. Of those, at most k/2 have βe=e (such β-fixed edges must be transposition pairs in S). For every remaining edge e, βe belongs to an α-orbit different from the orbit of e, since βe equals neither e nor αe. Discard edges e for which e or βe is α-fixed. Those relevant α-fixed edges are themselves in S, and there are at most k/2 of them; discarding them and their β preimages costs at most k more edges. Consequently at least q−3k/2 physical edges give β constraints between distinct exterior α-orbit bits.

Make the multigraph on exterior α-orbits, an edge for each of these β two-orbits, i.e. at least (q−3k/2)/2 multiedges. It has maximum degree two because each α-orbit contains precisely two physical unordered edges, each of which belongs to just one β orbit. Each multiedge is a signed affine equality on two independent exterior bits. A spanning forest has at least half as many edges as the graph (every component is a path or a cycle, allowing parallel two-edge cycles), and each forest edge gives an independent binary constraint, whether or not the full signed system is consistent. Its rank R therefore satisfies
    R≥(q−3k/2)/4≥k(n−5)/8.
This argument uses only exterior signs, with NO expense proportional to the number 2^m of internal assignments.

If some internal assignment is β-anti-invariant or becomes so after one physical edge flip, these exterior constraints can violate at most ONE β two-edge orbit equation. For each possible exceptional equation (or none), removing it decreases forest rank by at most one. A union bound over the at most binom(n,2)+1 choices gives probability ≤2(binom(n,2)+1)2^(-R) under independent exterior bits. There are at most binom(n,k) k!≤n^k possible β with support difference k: it agrees with α on the complement, and the remaining permutation acts on S. Summing the bound over 1≤k≤n gives 2^(-Ω(n)), since n^k 2^(-k(n−5)/8) is a geometric sequence with exponentially small ratio. (Actual nonzero k has a stronger lower bound, but it is not needed.) This proves exclusion of every other β simultaneously for all internal signs and their one-flip neighbors.

Every self-converse tournament has an anti-involution: its group of automorphisms has odd order (an order-two automorphism would swap a pair and reverse its arc), and the group enlarged by the anti-automorphisms has index two extension. Cauchy's theorem supplies an involution outside the automorphism group. Any anti-involution has at most one fixed vertex, since a pair of fixed vertices has an arc which the anti-involution must reverse. It has exactly the stated cycle type. Thus once the above β's are excluded, every self-converse one-flip neighbor of a board in the sealed cube must still have anti-involution α. Comparing the two boards, the single flipped edge is itself fixed by α. All internal flips preserve the exterior and its sealed property; the full labeled SC graph component of every such board is therefore exactly its marked m-cube.

## Passage to the actual isomorphism metagraph

Isomorphic sealed boards carry their unique anti-involution to each other. In a chart with fixed α any such relabeling therefore centralizes α. The centralizer has size 2^m m! for both parities. Every path in the full unmarked SC metagraph from a sealed exterior lifts step by step to internal flips: relabel a proposed next class to be a literal one-flip neighbor, then use the preceding theorem. Thus no other exterior assignment can join it except after a centralizer relabeling. The quotient of each internal cube is connected. Its number of vertices is at most 2^m (we do not claim the quotient is always trivial). Consequently the total number K_n of connected components in the ordinary SC subgraph satisfies
    K_n ≥ (1−2^(-Ω(n))) 2^d_ext/(2^m m!).
The total number SC_n of ordinary self-converse isomorphism classes is at most 2^(d_ext+m) (indeed any such class has a representative anti-invariant for the fixed α, by relabeling). Hence
    log2 K_n = n²/4 + O(n log n),
    log2 SC_n = n²/4 + O(n log n),
    log K_n / log SC_n → 1.
In particular K_n / sqrt(SC_n)→∞ exponentially in n². The source's proposed O(SC^{1/2}) bound is false. The genuine mechanism of fragmentation is not just rarity relative to all tournaments, but the rigidity of the exterior signs under an alternative anti-map. This also complements [the fixed-anti-map component census](https://github.com/eliottcassidy2000/each-problem/commit/1612ba3203c7e8520af32cb6a0d2343b19875136), which did not rule out links created by a changing anti-involution.

## Replay and archive lenses

For n=3..10 enumerate all anti-involutions (perfect or near-perfect matchings), fix the first α and iterate every β≠α. For exterior edge orbits construct the exact distinct-orbit constraint graph, omit α-fixed orbits, and compute unsigned incidence rank by union-find. All 2,128 comparisons satisfy 8R≥k(n−5); this validates the combinatorial bound independently of any enumeration of tournaments. The proof of the sealed chart is probabilistic counting, not an unverified finite connectivity assumption.

- [S197 archived literal backbone](https://github.com/eliottcassidy2000/math/commit/76613231b66a6c262d7e6687ee683c6ac67b3c4d): its component growth hypothesis is now reversed at the quadratic logarithmic scale.
- [Rare self-converse symmetry sectors](https://github.com/eliottcassidy2000/math/commit/99d2ed0de3bf0a471cd3063b8c7ece47251b6170): the rare alternative symmetry carries rank cost, even after allowing one physical error.
- [Hidden triple versus global cycle](https://github.com/eliottcassidy2000/math/commit/75682717d73f0f059e533ce925fd32b62e59b3c5): exact marked-orbit constraints differ from unmarked connectivity.
- [Marked Burnside component proof](https://github.com/eliottcassidy2000/each-problem/commit/1612ba3203c7e8520af32cb6a0d2343b19875136) identifies the earlier exterior quotient; [adaptive-star Bellman read](https://github.com/eliottcassidy2000/each-problem/commit/21527dcd68d6f0ef11ddb49fa4ff161543268b6a) illustrates the related distinction between testing one orbit and testing the entire symmetry.

No assertion about exact first finite disconnection, uniform distribution on unlabeled SC classes, a trivial cube quotient at every exterior, or Hamilton-value coverage. The sealed-cube conclusion is a stronger all-order asymptotic mechanism, and the component growth bound follows for the actual unmarked SC graph.
