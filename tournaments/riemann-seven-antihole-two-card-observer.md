# Seven-site perfection change: sharp two-card directed-triangle observer with the original card counts

An independent forced-shape replay agrees with [Euclid](https://github.com/eliottcassidy2000/each-problem/commit/a9f80c5b336c566ac70a7347f3672d3a7fe1b446), [KPS](https://github.com/eliottcassidy2000/each-problem/commit/f456bdc6b961e3c5be67e479d3ee0598a67b412c), and the original [seven-site correction](https://github.com/eliottcassidy2000/each-problem/commit/f23756e42a1935cf0a35dd77f68c7a35aa9ddfe2). On seven sites, no single legal directed triangle reversal changing perfection preserves all seven named vertex-deleted Hamilton path counts, irrespective of total H.

**New observer refinement.** If the source is imperfect, compare only the two flipped vertices whose original vertex-deleted Hamilton counts are smallest. These two cards always detect a perfection-changing flip (any tie order). Three flipped cards suffice without this prior information, and three fixed named choices are necessary for a nonadaptive bank that knows only the triangle and its scores. With the three original card counts supplied, two suffice and one cannot suffice in this restricted read model. The direction imperfect to perfect matters for choosing smallest; the inverse direction detects by ordering the imperfect endpoint, not necessarily its own preflip deck.

Use lexicographic bit convention with 1=i→j for i<j. The 7-antihole representative forces +2,+3 arcs, leaving seven free bits. The 9-antihole representative 012,345,016,234,015,236,045,123,456 forces 18 arcs for either of two compatible orientations. Hence 128+16 presentations cover every imperfect tournament up to relabeling. The triangle disjointness graph is bipartite exactly when the odd-cycle conflict graph is perfect at this order (all longer odd cycles are universal). For each legal reversal from these presentations to a perfect board, count the number of changed deletion cards **among the three flipped sites**:

| Type | One | Two | Three | Total |
|---|---:|---:|---:|---:|
| 7-antihole | 14 | 350 | 665 | 1029 |
| 9-antihole | 0 | 36 | 80 | 116 |
| H-preserving, 7 | 14 | 42 | 63 | 119 |
| H-preserving, 9 | 0 | 24 | 0 | 24 |

These are presentation counts, not labelled-tournament counts or isomorphism classes. In all fourteen one-change presentations, the three flipped scores equal 3, the three preflip card counts are (37,37,43), and exactly one of the two 37s changes. Thus if the changed subset has size >=2 either chosen pair intersects it; if size one, the two smallest counts include it. This proves the two-read guarantee. For example mask 2077094 reversing 024 to 2073004 gives H=151 at both, with named deletion vectors (37,29,37,43,43,43,43)→(33,25,37,43,43,41,45). Only site 0 of flipped {0,2,4} changes, while site 2 has the same score and old deletion count. Relabel swapping 0 and 2 and reversing the orientation accordingly gives the indistinguishability of those two for an observer supplied only triangle membership, their scores and old card values (if the oriented triangle is supplied, rotate/relabel to ensure each possible named selected vertex can be the missed one; the two equal minima may be distinguished by adjacency to the maximum, so the one-read lower bound here does not include oriented triangle information). The nonadaptive three-card lower bound assumes unordered triangle and scores only: unique changed endpoint can be relabelled to any omitted vertex. No claim about an observer given the whole graph, which can simply compute outcomes.

## Replay algorithm

Enumerate the stated 144 forced-shape completions. For each directed triangle t, reverse the three marked edges, retain only transitions to perfect endpoints. Compute H on all subsets using DP

    D[{i},i]=1;
    D[S∪{j},j] += D[S,i] if i→j and j∉S.
    H(S)=Σ_i D[S,i].

Compare H(V\{i}) for all i∈t. Check each singleton changed site has score3, old count37 and sorted old triple card counts (37,37,43). The counts above follow via this exact loop. In particular the original 733574→729484 witness has H=151, old (41,43,33,33,33,43,41) and new (41,41,41,23,23,45,41).

Three archive ideas: [Landau score invariance](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d) cannot see these equal-score flips; [normalized flip cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3) motivates distinguishing unchanged-edge and changed-edge card data; [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) motivates using prior card values to determine a smaller observation bank. The proof is an exact finite certificate at order seven, not an all-size result.
