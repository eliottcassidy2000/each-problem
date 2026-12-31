# S699j: exact bounded-height flip graph and global neighbor spectra of 1,3,5

Source [S699j/k pinned session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55559). The archive reduces missing Hamilton values to minimum strong-component counts, but wrongly talks of an unrestricted genus-two spectrum as established and of flips being unable to cross a missing level. Use the earlier reviewed [Busch strong-minimum result](https://github.com/eliottcassidy2000/proven-conjectures/commit/51d57d7284d1c51b21ec60d2a5308e9dc87acdc1), in particular f(3..7)=3,5,9,15,25 and higher f increasing. The following theorem gives a genuine all-order local landscape, without assuming Chan–Pak.

## Finite reduction for any bounded pair of heights
SCC condensation of a tournament is totally ordered, with every cross arc forward. Hamilton paths therefore concatenate SCC Hamilton paths; H is the product. Reverse an internal SCC edge: only that SCC can change or split. Reverse a forward edge u∈A_i to v∈A_j, i<j: the contiguous block A_i,...,A_j becomes one SCC, except if both endpoints are neighboring singleton components, when they just swap. Indeed every vertex of that block is reachable from u and reaches v by the original forward cross arcs and internal strong paths, bypassing the removed u→v via an intermediate SCC or another cross arc; the new v→u closes the block. All outside SCCs remain unchanged.

Consequently every nonneutral transition has a contiguous active subboard U strong on at least one of U,U^e, and
    (H(T),H(T^e)) = d·(H(U),H(U^e))
where d is the product of outside SCC Hamilton counts. If both heights≤B, the active size is bounded by max{s:f(s)≤B/d} and hence finite. Conversely every such finite active pair multiplied by any realizable d is attained by an ordinal sum with a witness of d. Singleton padding outside the active block extends a pair to all greater orders. For a fixed order, the size of the multiplier witness must be retained; the unrestricted-height graph uses all orders.

## Exact all-order nonneutral transitions with both heights ≤23
The strong-minimum bound f(7)=25 excludes active orders≥7. Enumerate all labeled tournaments through 6 and every arc reversal with at least one strong endpoint. The realizable heights ≤23 are precisely
    1,3,5,9,11,13,15,17,19,23.
For height≤23, d=3 can only contribute transitions among 3,9,15, d=5 only 5↔15, and d≥9 cannot contribute a nonneutral transition. All these multiplied edges already occur in the finite bank. Thus exactly 32 of the 45 unordered distinct-height pairs are adjacent at SOME order; the 13 missing pairs are
    (1,11),(1,13),(1,15),(1,19),(1,23),
    (3,11),(3,13),(3,17),(3,19),(3,23),
    (11,17),(13,17),(13,19).
This is stronger than excluding destinations 7 and21, and is an all-order statement not a six-vertex extrapolation. A flip can jump OVER missing heights, e.g. 1→9 crosses7, 15→23 crosses21; the absence of those values rules out landing, not crossing.

## Exact global neighbors at H=1,3,5 (no upper cutoff)

H=1 iff transitive (a cyclic triangle's three Hamilton paths each extend to distinct full paths by insertion), so reversing a nonadjacent arc spanning s singleton positions gives 1+2^(s−2): the new return arc splits the interior singletons into two ordered subsequences in 2^(s−2) ways, all new paths; the old unique Hamilton path did not use the nonadjacent forward edge. Adjacent flip neutral. Thus the nonneutral neighbor set is exactly {1+2^j:j≥1}.

H=3 requires a single C3 SCC and otherwise singletons by the minimum theorem and multiplicativity. Internal flip gives1. A flip avoiding that SCC simply multiplies a chain effect by3. For a cross reversal whose active block has the C3 internally and singleton endpoints, the gained paths containing the new return split into a prefix ending at the higher endpoint and suffix starting at the lower endpoint, both using only original arcs. Each intermediate singleton is independently assigned to one part. The C3 subset split contributes Σ_A H(C3[A])H(C3\A)=12 (two full/empty terms3, six other terms1). Hence the gain is 12·2^(s−5). If C3 is an endpoint component and the new return touches vertex u, the two other triangle vertices are assigned to prefix or suffix. Fixed endpoint path counts contribute 3 (both on either side each contribute1, just one of the two mixed cases contributes1). Gain is 3·2^(s−4). The old paths using the removed arc only exist for adjacent components s=4 and exactly one such path (the triangle path with required endpoint); thus H'=5 for s4 and H'=3+3·2^(s−4) otherwise. The complete H3 nonneutral neighbor set is
    {1,5} ∪ {3+3·2^j:j≥1}.
Both types of this list are constructed by the same ordinal chain choices.

H=5 requires one strong C4-size tournament (the unique strong isomorphism class at order4, self-converse) and otherwise singleton SCCs. Representative skew out-neighbor masks with vertices0,...,3: [8,1,3,6]; H=5. Enumerating its sixteen induced subsets and paths yields sum of H(A)H(complement)=32, and the following exact endpoint table, where Q_start(u)=Σ_(A⊆V\{u})H(A)·#Hamilton paths on V\A starting at u, Q_end analogously:
|u|Q_start|Q_end|full start count|full end count|
|---|---:|---:|---:|---:|
|0|5|7|1|1|
|1|6|9|1|2|
|2|9|6|2|1|
|3|7|5|1|1|
Every internal flip gives1,3 or neutral5. For a cross reversal adjacent to the four-core (s=5), subtract from the endpoint split count the old required ending/starting full path count, giving 9,11,13. With additional singleton(s), gain Q·2^j, j≥1, and no lost old paths. When core internal, gain32·2^t,t≥0. A flip outside core gives 5+5·2^j, included already. Thus exact global nonneutral neighbors are
    {1,3,9,11,13} ∪ {5+q·2^j : q∈{5,6,7,9}, j≥1} ∪ {5+32·2^t:t≥0}.
Every displayed value has the indicated active segment and arbitrary singleton padding. These neighbor spectra exhibit genuine arithmetic holes beyond the global forbidden destinations; they do not imply that every odd integer besides 7 and21 occurs.

## Replay and independent review
All labeled tournaments through n=6 and reversals checked by direct subset Hamilton DP and strong-connectivity reachability. Exactly 32 active edges with both heights≤23. The 10 realizable small heights and 13 nonedges are as above. Strong lower bound, ordinal sum reduction and bounded bank independently audited; the independent enumeration agrees. The global H1 and H3 split calculations were separately reviewed; H5 endpoint table is a literal enumeration of the unique four-site strong board, and follows the same split argument. No unrestricted Chan–Pak proof or all-order cofinite claim.
