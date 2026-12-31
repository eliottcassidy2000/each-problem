# Regular completion is a rooted inverse, not Hamilton-maximizer heredity

Transfer 809/5415 (frozen index41), kind-pasteur S18f. Read both [main receipt](https://github.com/eliottcassidy2000/math/commit/f5aa6ac484ded0a0aac675ac4b4744418b7bae98) and [grouped hereditary/spectral source](https://github.com/eliottcassidy2000/math/commit/6584a95759f82d90c6f0a8956e7c8df88981b81b), including the deletion/path overlap and SL analysis. T104's parity assertion conflates a chosen maximizer, EVERY maximizer, EVERY deletion, and existence of some deletion. Below are exact distinctions and an all-order rooted reconstruction proof.

## 1. Exact regular-completion theorem
Let U have 2m sites, with m scores m and m scores m−1 (near regular). Adjoin a named vertex v, with v beating all score-m vertices and losing to all score-(m−1) vertices. Then R is regular on 2m+1 sites, and this is the UNIQUE regular completion of U with that named apex, since every low score needs precisely one additional outgoing arc. Conversely deleting any vertex of a regular tournament gives this score multiset and recovers the original via this operation.

This establishes an isomorphism-class bijection:
    near-regular even tournament classes  <->  rooted regular odd tournament classes.
Every isomorphism U→U' preserves scores, so extends uniquely to the completion by mapping the roots. In particular Aut(U)≅Aut(R)_v. For a fixed regular R, its deletion cards R−v,R−w are isomorphic iff v,w lie in the same Aut(R)-orbit (the card isomorphism extends by the unique completion). Thus the number of distinct card classes is exactly the vertex-orbit count. All cards are isomorphic iff R is vertex-transitive. One unmarked near-regular card determines the entire regular founder; its root orbit is also determined. The ordinary tournament case is very different because the missing arcs cannot generally be forced from scores. For even boards, equality of all deletion cards does NOT imply vertex transitivity (explicit six-site maximizers below).

## 2. Reverse direction: at most two regular deletion sites
If T itself is near regular on 2m vertices, a deletion that is regular on 2m−1 requires every other high-score vertex to beat the deleted site, and the deleted site to beat every other low-score vertex. Thus at most ONE high-score deletion (sink in the high shore), and ONE low-score deletion (source in the low shore). Both exist iff those two vertices are adjacent twins with their directed arc high→low: every other high beats both and every other low loses to both. In that case the two cards are isomorphic, and T comes from splitting a vertex of the regular card into adjacent twins. Indeed split with other adjacencies unchanged gives the two correct scores and both deletions. This explains why all-order even heredity to an odd REGULAR maximizer is impossible for m≥2, but does NOT preclude one or two good deletions. The archived claim that NO even deletion can be maximal is already false at order4.

## 3. Complete finite census and exact inverse-parent classification
Independently enumerate all isomorphism classes by the Hamilton-spine orbit scan of transfer804 (mark all chart masks obtained by all Hamilton paths of each new representative). Score, H, and H of every induced card by endpoint DP. Global maxima through n8 agree with [OEIS A038375](https://oeis.org/A038375) and [Littlewood's six-class n8 census](https://github.com/eliottcassidy2000/each-problem/commit/1fbef054e0937a91527733242cfdac38254b9f0b). The table enumerates every maximizing class, not just selected representative:
| n | H | spine mask | single-deleted H multiset (sorted) | number of maximal single cards | number of maximal two-deletion cards |
|---:|---:|---:|---|---:|---:|
| 4 | 5 | 2 | 1,1,3,3 | 2 | 6 |
| 5 | 15 | 12 | 3,3,5,5,5 | 3 | 4 |
| 5 | 15 | 22 | 5,5,5,5,5 | 5 | 5 |
| 6 | 45 | 108 | 11,11,11,11,11,11 | 0 | 12 |
| 6 | 45 | 220 | 13,13,13,13,13,13 | 0 | 9 |
| 7 | 189 | 7059 | 45,45,45,45,45,45,45 | 7 | 0 |
| 8 | 661 | 22072 | 131,131,133,133,151,151,151,151 | 0 | 2 |
| 8 | 661 | 53042 | 129,131,135,145,151,159,159,159 | 0 | 3 |
| 8 | 661 | 85297 | 127,139,141,151,153,159,159,159 | 0 | 3 |
| 8 | 661 | 85299 | 127,139,141,151,153,159,159,159 | 0 | 3 |
| 8 | 661 | 87473 | 129,131,135,145,151,159,159,159 | 0 | 3 |
| 8 | 661 | 87736 | 137,137,141,141,153,153,159,159 | 0 | 4 |
At four the unique maximum has TWO maximal 3-cards, not zero. At five there are TWO H15 classes, only one regular; the irregular one has score (1,2,2,2,3) and exactly three maximal 4-cards rather than all five. Thus universal odd heredity breaks sharply at five (n3 trivially holds), while existence of an all-good odd maximizer does hold at five and seven. At six the two H45 classes have all deletion cards of H11 and H13 respectively, and in fact their cards are isomorphic within each deck (lex canonical masks 12 and 41 at n5). They are NOT vertex-transitive, because their scores are 2,2,2,3,3,3. Thus even isomorphism of all unmarked cards need not imply vertex transitivity for a nonregular founder. Complete both six-maximizers to the unique regular seven-parent: their H values are 171 and 189, respectively. The H171 parent is already a suboptimal regular parent supplying an optimal even card.

Exactly 85 near-regular eight-card classes arise from 15 regular nine-parent classes, verified by completion and exact score/common-neighbor constrained isomorphism (then literal backtracking). The complete regular-nine table:
| parent H | class count at that H represented by row | number of deletion-card isomorphism types | H values of these card types |
|---:|---:|---:|---|
| 3357 | 1 | 1 | 661 |
| 3333 | 1 | 3 | 657,659,659 |
| 3303 | 1 | 5 | 651,651,657,657,657 |
| 3299 | 1 | 9 | 649,649,653,657,657,661,661,661,661 |
| 3297 | 1 | 9 | 651,651,653,653,657,657,657,657,657 |
| 3281 | 1 | 9 | 645,645,649,649,651,651,653,653,657 |
| 3279 | 1 | 3 | 641,641,661 |
| 3275 | 1 | 9 | 637,653,653,653,653,653,653,657,657 |
| 3267 | 1 | 1 | 629 |
| 3255 | 1 | 9 | 627,627,631,631,643,643,643,643,653 |
| 3255 | 1 | 9 | 631,631,639,639,641,641,657,659,659 |
| 3255 | 1 | 3 | 641,651,651 |
| 3249 | 1 | 9 | 639,639,641,643,643,645,645,651,651 |
| 3243 | 1 | 5 | 621,633,633,641,641 |
| 3159 | 1 | 1 | 621 |
Exactly one of the 15 regular parent classes attains H3357 (the known global value from OEIS and [published computational discussion](https://mathoverflow.net/questions/415359/maximum-number-of-hamilton-paths-in-a-tournament-on-n-vertices)). It is the circulant with steps 8,2,3,4 mod9 and all nine cards H661. Conversely, there are six H661 eight-card classes: their unique regular completions split 1,4,1 among three parents with H=3357,3299,3279 respectively. The marked deletion decks:
- H=3357, outneighbor bitmasks [30,300,344,432,226,197,139,263,113], deck [661,661,661,661,661,661,661,661,661]; 9 named maximal cards in 1 unmarked card classes
- H=3299, outneighbor bitmasks [58,308,105,210,228,456,387,263,29], deck [661,657,653,657,661,649,661,661,649]; 4 named maximal cards in 4 unmarked card classes
- H=3279, outneighbor bitmasks [298,60,89,240,225,452,387,263,30], deck [661,641,661,641,641,661,641,641,641]; 3 named maximal cards in 1 unmarked card classes
Thus FIVE of the six globally optimal eight-site classes cannot be extended to an optimal REGULAR nine-site parent. Moreover suboptimal regular parents can possess as many as four distinct optimal cards. This is exact reverse-heredity failure and a literal obstruction to deriving global optimality from individual optimal subgrids. The known nine-parent maximum is cited; the computation here enumerates all REGULAR nine-parents, not every nonregular nine-board.

## 4. Actual path-grid lift counts
For a named omitted vertex v and directed Hamilton path P=(w_1,...,w_(n−1)) on T−v, write b_i=1 iff v→w_i. The number of positions to insert v keeping a directed full path is
    b_1 + (1−b_(n−1)) + # transitions 0→1
    = 1 + # transitions 1→0.
The equality follows by telescoping b_(n−1)−b_1. Thus every deleted path has at least one lift, at most 1+floor((n−1)/2) (both attained by constant/alternating choices), not “at most two” in general. The full paths absent from these lift fibers are exactly those in which v is interior with neighbors (a,b) satisfying a→v→b→a, i.e. a consecutive directed triangle with failed shortcut. Consequently
    H(T)−H(T−v) = Σ_(P in H(T−v)) #10(P) + # full paths with cyclic shortcut through v.
Summing over v gives the exact grid discrepancy; no double-counting because a full path admits at most one deletion of the fixed v. The terms are named path counts and can be computed by two-endpoint block DP, not recoverable merely from the sizes of the overlapping triangular cell sets. This answers a source calculation that alternately assumed restriction is always a path and that only two lifts exist.

## 5. Spectral caveat (T105)
For any d-regular tournament A, A1=d1 and A^T1=d1. Hence ||A||op=d by row/column norm bound and the constant vector, so the top eigenvalue of AA^T is exactly d², independent of the tournament. The 15 regular nine-site classes in the table all have leading eigenvalue16 but H ranges 3159–3357. The strong small-board correlation over mixed score classes cannot rank regular boards. A real skew-symmetric S has zero trace of ODD powers only; e.g. tr(S²)=−n(n−1). T105's adjacent Cayley claims are thus neither a maximum criterion nor an OCF substitute.

Three archive lenses: [marked class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe), [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76), [named cycle supports](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391). Shannon's [marked deletion tomography](https://github.com/eliottcassidy2000/each-problem/commit/d63bdbbd0ff8431511c0e263c347c8ff00ed6ea3) similarly retains the named occupied support, while Littlewood's [Paley distance census](https://github.com/eliottcassidy2000/each-problem/commit/1fbef054e0937a91527733242cfdac38254b9f0b) retains the actual card. These are finite census and structural reconstruction results, not a global even/odd extremal conjecture proof or Chan–Pak.
