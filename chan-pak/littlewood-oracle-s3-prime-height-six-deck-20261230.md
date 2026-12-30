# Oracle S3: height 23 has an exact six-card threshold

Source: [Oracle S3](https://github.com/eliottcassidy2000/math/commit/6ba6f2d834de87316592675b8f201a1044029293). This extends [the previous H17/H19 four-deck theorem](https://github.com/eliottcassidy2000/each-problem/commit/2f5099c716a4fdfc8ef1e8f9c3a650764e55b253) and the [small-height census](https://github.com/eliottcassidy2000/each-problem/commit/6d2417bfe6711058bcdba3bcb5fd7a6837512041). It is not a proof of unrestricted Chan–Pak.

## General prime-height bound

If h is a realized odd prime Hamilton count, every tournament with H=h is an ordered composition TT_a ⊕ K ⊕ TT_b, where K is its unique nontrivial strong component. The Hamilton count multiplies over components, and a nonsingleton strong component has at least three Hamilton paths. Write r=|K|. The [Busch lower bound](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3) gives r≤floor(1+3 log_5(h)). Let k=min(n, max(4,floor(1+3 log_5(h)))). The complete k-card deck determines every smaller deck: each j-subset is extended to exactly binom(n−j,k−j) k-subsets. Thus the largest j admitting a strong card with j≥3 is r, since no strong card contains a padding vertex. At size r the unique strong card is K itself. If r=3, K is a directed triangle. Provided n≥4, the signed four-card difference D4 (# source+C3 minus # C3+sink) is D4(K)+c3(K)(a−b). Because c3(K)>0, K and D4 determine a−b, hence a,b from their sum n−r. The n=3 case is immediate. In particular the reconstruction deck order is O(log h), uniformly in n. This requires the *full* induced type deck, not merely Hamilton counts or scores.

## Exact height 23

For h=23 the size bound is r≤6. Direct Hamilton path dynamic programming on every labelled tournament of order 3 through 6 (including 32768 at order 6) gives exactly four strong classes, all on six vertices and all rigid. Outgoing rows are bit masks indexed from zero. Canonical deck codes use the lexicographically ordered upper triangular arc word, minimum over all relabelings, with first bit most significant.

| Core | Rows | Canonical code | 3-deck | 4-deck | 5-deck |
|---|---|---:|---|---|---|
| A | 48,1,3,7,14,30 | 1096 | 0:14,2:6 | 0:6,8:9 | 0:1,64:2,72:3 |
| A' | 56,1,3,6,14,30 | 1088 | 0:14,2:6 | 0:6,8:9 | 0:1,64:2,72:3 |
| B | 34,8,3,5,15,30 | 1155 | 0:15,2:5 | 0:5,2:2,8:5,9:3 | 8:1,64:1,65:1,66:1,67:1,81:1 |
| B' | 38,16,2,7,13,30 | 1041 | 0:15,2:5 | 0:5,2:3,8:5,9:2 | 2:1,8:1,64:1,65:1,81:1 |

A,A' and B,B' are separately converse pairs. Each has 720 labelings. This proves there are 4(n−5) classes for n≥6 and none self-converse. The table shows that A and A' have identical decks at every size ≤5, though not isomorphic. Padding both with the same TT_a and TT_b preserves this equality: every k-card splits uniquely between the two ordered padding blocks and a core card, and its isomorphism type is their ordered composition. Hence no k≤5 can reconstruct every tournament at any n≥6. The general prime-height bound above proves six suffices: exactly six is required, at every n≥6.

B/B' already separate at four, and their padding positions are read by D4 modulo 5. A/A' remain invisible at five even with no padding; their chirality is a genuine six-site phenomenon, not a score or aggregate cycle obstruction.

## Replay

For every labeled arc mask (lex unordered pairs), compute the reachability closure from each vertex and retain strong boards. Hamilton count is obtained by h({v},v)=1 and h(S,v)=sum_{u∈S\{v},u→v} h(S\{v},u). Retain H=23, group by the minimum lex upper-triangle bitword of the relabeled adjacency matrix, count labelings. For k=3,4,5, use every k-subset of each representative and compute the same canonical code. Reversing the rows (complement excluding diagonal) gives the converse codes in the table. All steps require only integer arithmetic. No unverified extrapolation to larger height is used; the all-order extension follows from the strong-size bound and composition.
