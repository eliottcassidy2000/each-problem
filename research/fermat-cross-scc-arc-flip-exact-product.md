# S6097 — exact cross-component arc-flip product and an improved height jump

**Proved, all orders.** Let T have ordered SCCs C_1→…→C_q. Reverse one cross arc a→b, a∈C_i, b∈C_j, i<j. Define L±=Σ_{S⊆C_i} (±1)^|S| H_start(a)(C_i[S]) H(C_i−S), with endpoint read zero if a∉S; define R± likewise using paths ending at b on C_j[S]. Put F=∏_(t outside [i,j]) H(C_t). Then the ordinary Hamilton-count increase is
ΔH= F [L+ R+ ∏_(i<t<j) Z_(C_t)(2) − L− R− · 1[j=i+1]].
In particular if the arc skips any SCC, all signed factors disappear exactly, and
ΔH ≥ H(T) ∏_(i<t<j)(|C_t|+1).
This improves the earlier lower bound for skipped directed triangles from 2H to 4H, and gives the actual exact product of marked endpoint and unmarked interior reads. The formula does not apply to a reversal inside one SCC.

Sources: [November 23 Collatz edge buckets and SCC core locality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_collatz_edge_buckets_20261123/README.md), [S6090 odd-cycle packing slot identity](https://github.com/eliottcassidy2000/each-problem/commit/288846d90a7717b018eb193bd1162b5ca92746d2).

## Exact new-pack decomposition

No old directed cycle uses the forward cross arc, as SCCs can only be visited in increasing order, so no old odd-cycle packing is lost. Every new odd-cycle packing contains exactly one new directed simple cycle (every new cycle must use b→a). Removing that edge yields a path from a to b in the old board, with an odd number of vertices (at least three). Its weight in the packing formula is 2 times the ordinary count on the complementary vertices. The a→b path runs through an initial subset of C_i starting at a, then optional subsets of each interior C_t, then a terminal subset of C_j ending at b. Every such tuple concatenates uniquely. Complementary components multiply their ordinary counts. Filtering total path vertices to be odd gives the difference between the positive product and the parity-signed product; the factor 2 cancels the halving from the odd parity filter.

For any nonempty component C the signed interior read Σ_(S⊆C)(−1)^|S| H(C[S])H(C−S) vanishes. Indeed expand both H's by the directed odd-cycle packing identity. Each global packing has independently assigned cycles to the two slots, and uncovered vertices assigned independently as well. An odd cycle in the first slot introduces a sign −1 versus +1 in the second; an uncovered vertex likewise. At least one such item exists when C is nonempty, so the assignment sum is zero. This proves the exact formula.

## Lower bound and sharp examples

L+≥H(C_i) by splitting any full path immediately before a, allowing an empty prefix; its second path starts at a. The split map is injective because concatenation recovers the path. R+≥H(C_j) by splitting immediately after b. For any nonempty C, Z_C(2)≥(|C|+1)H(C) by taking every possible split of every full path, including empty ends; path and split index are recovered from the ordered pair. Multiplying yields the claimed bound. For transitive T all SCCs are singletons, and if c interior vertices are skipped, exact increase is 2^c, so the coefficient is sharp. For singleton→C3→singleton, reversing the arc skipping C3 gives Δ=Z_C3(2)=12, old H=3, so the factor four also occurs exactly. The signed product for neighboring SCCs must be retained and cannot be dropped by treating the boundary as an interior slot.

## Replay

Exhausted all labeled tournaments n=2..5, plus every 13th orientation mask at n=6. SCCs obtained by reachability closure, exact start/end subset path DPs on every crossed interval and recount after each reversal. All 8,953 cross arcs agree, including 2,501 skipping at least one SCC satisfying the product bound. Reproduce by enumerating consecutive component intervals and filtering local subsets as in the formula.

Three roots: the broken 63–65 staircase, the ordinal triangle's sharp 2h gap, and the two-slot cover read. [Shannon's finite-colour infinite-hole ideal](https://github.com/eliottcassidy2000/each-problem/commit/1c510e0a1b67534da282f1c13fa4e6a098c45ed6) separates actual prime-power occupancy from scalar Ω; the exact product here likewise assigns a physical factor to each skipped component. His [multiport tariff](https://github.com/eliottcassidy2000/each-problem/commit/56b298b282998209dc0412c999a8d02bce3e0110) is a related marked positive split law. No arithmetic unit path or Chan–Pak coverage follows.
