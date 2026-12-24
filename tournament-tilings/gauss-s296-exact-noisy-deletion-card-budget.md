# Exact noisy and adaptive-erasure budgets for oriented internal deletion cards

**Status:** all-order coding result for the literal marked frame line family of [S296](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session296_multicore_metagraph_20261113/metagraph/PROOF.md). It is not a decoder for converse-merged class nodes, nor a Hamilton count classifier.

Fix n>=4, free chord coordinates E_n (nonconsecutive pairs), and identify a free-bit word with its complement to obtain a line. Normalize its corner 1n to zero. An internal deletion j in {2,...,n−1} has one shortcut, so exactly one genuine endpoint card exists. An **oriented card** retains that lower Hamilton frame, not merely the complement line. From it one recovers the normalized original bits on P_j={e in E_n:j notin e}: insert the forced shortcut bit1 and complement the whole recovered set if its corner1n is1. Thus this is a punctured binary observation of the normalized word, with one whole card treated as one alphabet symbol. Every P_j contains the corner.

## Exact minimum distance of any fixed set of distinct internal cards

Let J be a nonempty set of queried internal deletions and b=|J|. Define

 d(J)=b−max_(e in E_n, e≠1n) |J intersect e|.

This is exactly the Hamming minimum distance between complete card-answer words for distinct upper lines, treating each oriented card as one symbol (including zero distance if the bank is noninjective).

Proof: two normalized lines differ on a nonempty set of free chords excluding the corner. Card j distinguishes them iff it contains at least one differing chord. For any one differing chord e, all cards except its queried endpoints distinguish; this is at least the displayed quantity. Conversely choose a chord attaining the maximum and toggle just it in the normalized line, giving exactly that distance. All these line words are legitimate marked Hamilton-frame presentations.

Consequences:
- b=1: distance0, because the omitted internal vertex has some free incident chord.
- b=2 adjacent: distance1; nonadjacent: distance0.
- b>=3: distance b−2, since three distinct vertices contain a nonadjacent pair, while no chord has more than two endpoints.

For e adversarial erroneous cards and s announced erased cards, unique recovery is therefore possible exactly when d(J)>2e+s (the usual Hamming ball intersection criterion, applied to entire legal card alphabets). With no corruption two adjacent cards are optimal. When 2e+s>=1, the minimum fixed bank size is exactly 2e+s+3, provided that many distinct internal positions exist; otherwise this restricted fixed-read model cannot provide the guarantee. This formula does not require computing the codebook or unmarked isomorphism.

## Adaptive disjoint queries with erasures, no lies

Allow a later deletion index to depend on earlier cards or announced erasures, with no physical card reread and an adversary erasing at most s. For n large enough to accommodate a proposed bank:

- s=0: optimum2 (adjacent internal positions).
- s=1: optimum3 for n>=6, whereas no strategy at n=4 or5 can guarantee recovery against one erasure.
- s>=2: optimum s+3, if n−2>=s+3; otherwise impossible.

Proof for one erasure: choose an internal index j having both internal neighbors and leave an adjacent pair after removing j; e.g. j=3 for n>=6. If the first card erases, query that remaining adjacent pair. If it passes, query one neighbor, then the other if erased. The two successful cards are adjacent; source gluing recovers the line. Two total reads cannot survive one erasure. For n=5 the three internal positions form a path of length three; starting at its center can be answered by erasure leaving two nonadjacent indices, while starting at an endpoint can be answered by pass and erasure of its only neighbor. At most all available cards are read, and the remaining two are nonadjacent. Smaller n is immediate.

For s>=2, suppose a strategy has at most s+2 queries. Answer the first query with its true card for an arbitrary fixed line. Erase each attempted neighbor of that first index until the second successful read; at most two such neighbors exist. The second success, if any, is nonadjacent to the first. After that, erase all remaining queries within the budget (there are at most s erasures in total by the s+2 assumption). If no second success occurs the transcript is already insufficient. Otherwise flip the free chord joining the two successful indices. Both successful cards are unchanged, including their phases, and all other answers were erasures. The strategy follows the identical adaptive trajectory and cannot distinguish these two legitimate lines. In particular s+2 or fewer reads fail, even if an early stopping rule depends on received data. The fixed bank of s+3 from the preceding result provides the matching upper bound. If fewer positions exist, any strategy uses at most s+2 legal queries and falls to this adversary.

This allocates the information loss to the exact omitted chord, not to a generic cardinality bound or a single inferior decoding algorithm.

## Cross-archive lenses

- [S131](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S131.md): a canonical reflection gauge is retained before parity gluing; here normalization at corner1n makes different card phases commensurable.
- [S261](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S261.md): actual two-port module kernels retain the named resource rather than only a difference rank. The invisible chord is a literal obstruction.
- [S120](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S120.md): adaptive fees and common-fiber clocks motivate the one-erasure improvement, with the two-neighbor barrier separating it from all later s.
- [Peer level-11 Hecke shift code](https://github.com/eliottcassidy2000/each-problem/commit/9a07b3bd960aeccdfce524a606b7d04b6c378a82): exact minimum distance comes from the largest shared residue class in a different observer. Here at most two actual deletions hide a chord, yielding an exact whole-card noise tariff; adaptive reads improve only the first erasure budget.

Next: add adversarial lies to adaptive querying, or classify noisy lower-line-only masks where the normalization information is deliberately absent. The whole-card oriented result must not be transferred unchanged to those different observers.
