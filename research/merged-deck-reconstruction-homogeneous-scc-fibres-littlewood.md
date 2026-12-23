# Converse-merged deletion reconstruction for homogeneous SCC sizes

[Opus S72 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primegame_deletion_tower_path_weighted_decks_20261104.md) proved that even-order merged decks determine H and found no merged-deck collisions at even orders through 10. This note supplies an unbounded injectivity mechanism in a specific family, motivated by our KPS S9 result that hereditary slot covers forget the SCC permutation.

**Theorem.** Suppose a tournament has r>=2 strongly connected components, each of the same size m>=3. Its ordinary vertex deck with each card identified with its converse determines the original tournament up to converse, **among all tournaments**, at every order rm (even or odd).

### Step 1: the size promise is itself determined

Each card has exactly r−1 SCCs of size m, all unchanged, and other SCCs of sizes <m with total size m−1. At least one small component remains because m>=3. Hence each card is not strong and its maximal SCC size is m. The number r follows from the card order plus 1 divided by m.

If a competing tournament U were strong, it would have a directed (n−1)-cycle and hence a strong deletion card. For completeness, any strong tournament contains a cyclic triangle; otherwise transitive. Given a directed cycle of length k<n, if some outside vertex has both directions into it, it inserts at a consecutive edge. Otherwise every outside vertex either dominates the entire cycle or is dominated by it; strong connectivity forces both sets nonempty and an arc from the dominated set to the dominating set (otherwise the dominated set cannot reach the rest). Take k−1 consecutive old vertices and append those two outside vertices in order to obtain a cycle of length k+1. Induction gives the desired cycle. Thus U cannot be strong.

No SCC of U can have size >m, since deleting a vertex outside it preserves it and contradicts the maximum card size. Some SCC has size m because deletion cannot create a larger SCC. If q SCCs have size m, deleting in one of them gives q−1 size-m SCCs, whereas deleting in a smaller one gives q. All cards have the same count r−1, so no smaller SCC exists and q=r. The uniform-sector hypothesis has therefore been recovered from the deck, without assuming it for U.

### Step 2: each card supplies a masked ordered word

Write the ordered SCC types of the original tournament as w=(w_1,...,w_r); the alphabet is the ordinary isomorphism classes of strong m-tournaments, with involution bar=converse. On words let J reverse positions and bar every type. The condensation is a total order, so w up to J is exactly the merged tournament.

Deleting at SCC i gives intact SCC types at all other positions. The one consecutive nonempty packet of smaller components has total size m−1; replace that entire packet by a distinguished hole *. Its position i is still readable. Each card therefore yields the word with coordinate i erased, identified under J with bar(*)=*. For each i there are exactly m copies, irrespective of the internal type/deletion. This deterministic translation from actual cards to masked words discards internal deletion data but retains the complete context of intact SCCs.

### Step 3: the masked-word reconstruction lemma

For any alphabet with an involution, words of length r>=2 are determined up to J by the multiset of all r one-coordinate-hole words, each identified up to J.

Proof for r>=3: choose a representative of every hole card and then include both that representative and its J-image, with multiplicity even when identical. This symmetrization produces, at each fixed hole position i, exactly the multiset of the i-deleted projections of w and Jw. Indeed the original card at i and the J-reflected original card at r+1−i supply the two entries, including when i is central. The projections are indexed by surviving coordinate positions. Consequently we know the one-coordinate and two-coordinate marginal multisets of the uniform two-atom measure (delta_w+delta_Jw)/2, since for every pair there is a hole outside it.

If every one-coordinate marginal is a singleton, w=Jw and all coordinates are recovered. Otherwise pick a coordinate p where it has two different values. Choosing one value at p selects one of the two atoms, and every joint marginal at p,q determines its q-coordinate, for every q. The alternative choice gives the J-word, not a new merged node. This reconstructs w algorithmically with only pair marginal reads.

Proof for r=2: place the hole at position 2 in each card (applying J as needed). The observed letters are {w_1,bar(w_2)} as a multiset, giving the word up to J immediately. QED.

This is an exact information-theoretic explanation, not an enumeration. It works whether the component types are self-converse, pairwise converses or unrelated. The homogeneous equal-size family is fully reconstructed—even if the components themselves are not reconstructible from their own decks—because every SCC is read intact on other deletions. It is complementary to S72's source-lift obstruction: a singleton component can vanish and lose its position marker, which this proof explicitly excludes.

### Control

Exhaustive abstract masked-word replay on an alphabet with one fixed class and one converse pair, lengths 2..9 (29,520 words) found zero collisions. Fibre counts 6,15,45,126,378,1107,3321,9882 match the involution orbit count (3^r+3^floor(r/2))/2 for even r and odd r as well (the center must be the one fixed symbol). This validates the masked-word stage; the graph stage is the exact condensation proof above.

S149 normalized A000568 reader, S195 strong-module ancestor transport, S197 path-converse measure, and the KPS S9 lost SCC permutation all meet here. Peer S253's named contextual gaps show the same principle: the retained hole positions, not more precision in an aggregate count, recover the missing coordinate. The result does NOT assert injectivity of the path-weighted deck, which may give zero weight to internal deletions, nor general even-order injectivity for strong or heterogeneous tournaments. It isolates one infinite reconstructible sector.
