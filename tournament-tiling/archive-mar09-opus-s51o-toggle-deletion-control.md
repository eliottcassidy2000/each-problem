# One-face surgery can turn three hidden cards into a class visible in every card
Archive pass opus:2026-03-09:S51o. The [archive marker](https://github.com/eliottcassidy2000/math/commit/13840285a6542f8937a3d1f17c6c7c17e093b728) only closes session state; this pass checks a concrete transition from its preceding deletion series.

Use the named order-five strong witness with outgoing masks (10,4,9,18,7), integral H₁=0 and card vector 11001. Flip each indicated unordered pair once in the original board. The following table records the parent rank and the card ranks in label order:

| Pair | Parent | Cards |
|---|---|---|
| 01 | 1 | 11101 |
| 02 | 0 | 11000 |
| 03 | 0 | 10001 |
| 04 | 1 | 11011 |
| 12 | 0 | 01000 |
| 13 | 1 | 11100 |
| 14 | 1 | 11111 |
| 23 | 0 | 01001 |
| 24 | 1 | 10011 |
| 34 | 0 | 00001 |

This is an exact finite check via the anchored-triangle decoder: enumerate all 3-subsets cyclic under the masks, connect them in pairs sharing two vertices, and discard components containing any triangle with a uniform exterior vertex. For the 14 flip explicitly, its new unanchored component contains 012,014,034,123,234. Not all these triangles use any one vertex. Thus every card contains a triangle from the parent component and every map from a card to the parent is an integral isomorphism in degree one. Before the flip all three nonzero card classes died in the parent. This says more than the two Betti vectors taken separately.

Every one of these parent/card tests can be extended by replacing any one vertex by a transitive chain: the parent Betti value remains, the duplicated label's single-card read is replaced by that parent value at each clone, and the other labels' card reads stay as in the table. This follows from naturality of the weighted quotient. In particular thicken label 2 before and after the 14 flip: the parent before still has exactly the three bad singleton sites, while the parent after has positive H₁ in every single card. The flip changes only one arc because neither of its endpoints was thickened, so the same sharp transition occurs at every order ≥5.
