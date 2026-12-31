# S270: infinite counterfamily to "only transitive fibers are connected"

[Archive S270](https://github.com/eliottcassidy2000/math/commit/dde9558ab1b6eb534fc9d0b7c09531e181f0517d) extrapolated from order five that the graph of labeled copies of a tournament, with isomorphism-preserving single-arc reversals as edges, is connected only for transitive tournaments. In fact a strongly connected counterfamily exists at *every even order ≥4*, and its fiber is an exact cubic Cayley graph of S_n.

## General subgroup criterion
Fix a tournament T on n named vertices. Let A=Aut(T) and let P be the permutations p with pT differing from T in exactly one arc. The connected component of T in its neutral fiber is precisely {gT:g∈⟨A,P⟩}. A path step from gT has the form gpT because relabeling is an isometry. Conversely each such p is a legal move and elements of A leave T fixed. The full fiber is S_n/A, so the number of components is [S_n:⟨A,P⟩]; all components have the same size. In particular raw neutral degree alone cannot certify connectivity.

## Even carousel
Take n=2m, m≥2, vertices 0,…,2m−1, and for i<j put i→j iff j−i≤m. This is the odd cyclic interval tournament of order 2m+1 with one vertex removed, in a consecutive chart. The +1 cyclic edges include the directed n-cycle, hence it is strong and nontransitive. The score shores are H=[0,m−1] (outdegree m) and L=[m,2m−1] (outdegree m−1). Each is transitive in increasing order, so A=1.

Let σ=(0 1 … n−1) and τ=(m−1,m). Under σ all nonantipodal arcs are preserved; of the m antipodal arcs, exactly one changes, {0,m}. Under σ⁻¹ exactly the antipodals {m−1,2m−1} change (one edge). The vertices m−1,m have identical orientations to every other vertex, so τ changes exactly their connecting arc. Conjugating τ by σ yields every adjacent transposition of the circular vertex order; hence ⟨σ,τ⟩=S_n. The neutral fiber is connected on exactly n! labeled vertices.

**No other moves.** A neutral flip must preserve the score multiset. It must therefore reverse an arc i→m+l from H to L, with i≥l, swapping their shore membership. The new high shore must be transitive. In the surviving increasing high list the incoming neighbors of the new vertex m+l are the suffix k≥l with k≠i, and outgoing neighbors are the prefix k<l. A transitive insertion requires incoming sites to be a prefix, so one of these sets must be empty. Under i≥l this means l=0, or l=m−1=i. The new low shore similarly requires one side of the prefix k≤i versus suffix k>i in the surviving low index list k≠l to be empty. When l=0 this forces i=0 or i=m−1. When l=m−1=i it holds. Exactly three candidate flips remain, already realized by σ,σ⁻¹,τ. Thus the entire neutral fiber is the undirected right Cayley graph Cay(S_n,{σ,σ⁻¹,τ}), cubic for n≥4.

Its diameter is Θ(n²). For the lower bound consider the cyclic order of labels in the permutation list. Right multiplication by σ is a rotation of the list and changes no oriented cyclic order of a triple. Right multiplication by τ swaps two adjacent labels, changing exactly n−2 triple orientations. Reversing the entire cyclic order changes all binom(n,3), so some distance is at least n(n−1)/6. For the upper bound bubble-sort with a rotating pointer: each complete pass of adjacent comparisons uses O(n) rotations/swaps and returns the pointer to its starting position. At most n passes give O(n²).

## Exact decomposition for nonstrong fibers
Write the SCCs in their invariant linear order. Group consecutive singleton SCCs into runs. A reversed arc between distinct SCCs creates a directed cycle unless it joins two adjacent singleton SCCs: if one endpoint lies in a nontrivial SCC, use an internal directed path of positive length and the unchanged cross arcs to get a return path of length≥2; if an intervening SCC exists use any intervening vertex. In each case reversal merges SCCs, strictly decreasing their number. A reversal within a SCC that splits it increases their number; hence neither change can be neutral. The only neutral cross-SCC moves swap adjacent singleton SCCs. Thus each component preserves the actual named vertex sets of every cyclic SCC and each singleton run. Within such an assignment the graph is a Cartesian product of the SCC neutral fibers and the singleton-run permutohedra (the latter connected).

If strong SCC sizes are m_i with respective component counts c_i, and singleton-run lengths are r_j, the exact total number of neutral components is
n!/(∏_i m_i! ∏_j r_j!) · ∏_i c_i.
The transitive case is a single run. Every nonstrong, nontransitive board has >1 component. This does not classify all strong boards.

## Independent exact replay
For n=3,…,7 enumerated every labeled mask and assigned ordinary isomorphism classes by BFS under adjacent label transpositions. A second BFS used exactly the single-bit flips that stay in the class. The connected classes are:
|n|ordinary classes|canonical representatives of connected classes|
|---|---:|---|
|3|2|0|
|4|4|0,4|
|5|12|0|
|6|56|0,280|
|7|456|0|

Masks use lexicographic unordered pairs, bit 1 for smaller→larger. At n=6 mask280 is rigid, has exactly three neutral transporters (2 3), (0 1 2 3 4 5), its inverse; the corresponding flip pairs are {2,3},{0,3},{2,5}. This gives an independently checkable minimal-sized generator certificate; n=4 is the first failure. At n=7 two nontransitive fibers with seven components of 720 vertices are precisely a six-site connected strong carousel plus a source or sink, agreeing with the SCC product. The order-seven result does not imply all odd orders.

Three lenses: [path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [Moore/Pythagorean gluing](https://github.com/eliottcassidy2000/math/commit/098fffc807ebc2d7f8c5d31e499bd79d9bbebfb7). Here the cycle and transposition generate the full label group despite the nontransitive carrier.
