# Transfer 1121 — unique score-extreme two-vertex deletion has linear edge distortion

Source [Kind-Pasteur S20cl](https://github.com/eliottcassidy2000/math/commit/dee3a2b325cd61c390cffa537c2823e6a6f6c8ad), chronological index857/raw858. The triangular chart arithmetic (2n-5)/(n-2)=2-1/(n-2) is valid *for the chart's cell count* binom(n-1,2), not for deleting arbitrary vertices and incident arcs (whose ratio is (2n-3)/(n-1)). More importantly, identifying the two legs with an almost-source and almost-sink does not produce a well-behaved descent on the flip metagraph, even if there is no choice of tie to worry about.

## Theorem
For every odd t≥3 there are **strong** tournaments T,T' on n=4t+4 vertices differing by one arc, whose highest and lowest score vertices are each unique in both parents. The map D which deletes those two extrema has
```
t ≤ d(D(T),D(T')) ≤ 2t
```
in the ordinary metagraph and in the folded converse metagraph. Thus the edge distortion grows linearly in n. Both resulting cards are strong too. This is different from the [canonical SC center-deletion distortion](https://github.com/eliottcassidy2000/math/commit/81ab652fef37a9b51f3c8b9dbcde5d57d165925f): it deletes two uniquely score-determined vertices of generally non-SC boards.

## Construction
Use vertices u,v,w and three groups A,B,L of cardinalities t,t,2t+1 respectively. Give each group its odd-order cyclic interval regular tournament. Direct all cross arcs in the cycle A→B→L→A. Further set
```
u→A, A→v, v→B, B→u,
{u,v}→L, u→v.
```
Every remaining vertex beats w except one named site z∈L with w→z. Obtain T' by flipping only u→v. The cycle of groups is strong, and both u and v have in/out contacts with that strong core; w can enter it via z and is reachable from it. This also holds after the flip, and after both prescribed deletions.

The scores before the flip are
```
u:3t+3, v:3t+2, w:1;
A:(3t+3)/2 each;
B:(5t+5)/2 each;
L:2t+1 each except z with 2t.
```
For t≥3 all group scores lie strictly between w and v. Hence u is the unique highest and w the unique lowest. After the flip the scores of u and v exchange, and nothing else changes. In particular v and w are now the unique deletion choices.

In the first card T−{u,w}, the scores by surviving group (A,L,B,remaining distinguished vertex) are
```
(3t+1)/2 [t], 2t [2t+1], (5t+1)/2 [t], 3t+1 [1].
```
In the second card T'−{v,w} they are
```
(3t−1)/2 [t], 2t [2t+1], (5t+3)/2 [t], 3t+1 [1].
```
These lists are already sorted by blocks. Their minimum score-vector L1 discrepancy under all permutations is 2t (the rearrangement inequality for absolute differences). Every arc flip changes exactly two named scores by one unit, so every relabeling-and-flip path costs at least t. The two parents themselves cannot be isomorphic because their unique extreme-deletion cards have different score multisets.

The cards have 4t+2 vertices. Reversing the second card sends each score d to 4t+1-d. Its ascending score list becomes t [1], (3t−1)/2 [t], 2t+1 [2t+1], (5t+3)/2 [t]. Comparing this to the first card's sorted list gives L1=6t−2, also ≥2t. For example, the two end displacements contribute t+1 and t−1, the remaining A and B displacements 2(t−1), and the 2t common middle positions contribute 2t. Thus converse-folded distance is also at least t. The parent boards cannot be converse-equivalent either: both have maximum 3t+3 and minimum1, whereas reversing would give maximum 4t+2. For the upper bound on both card distances, align all A,B,L named sites and identify surviving u with surviving v. Exactly its contacts to the t A and t B sites disagree; all other arcs match. This is a 2t-flip path. No claim that either lower or upper is the exact distance.

## Scope of the geometric reduction
A genuine source plus sink may be adjoined to any tournament, supplying a right inverse to deleting those uniquely determined **literal** extremes. On that subset the [padding isometric and convex theorem](https://github.com/eliottcassidy2000/each-problem/commit/3f7d8baded8967160e6d108aa81c16d66f8d5fe0) applies. But the source's general almost-extreme deletion map is not Lipschitz even on the subset where the extrema are unique, by the theorem above. The edge distortion arises from switching *which name is removed*, not a failure of the triangular area identity. In a fixed ordered chart with n-1 forced Hamilton-spine arcs, deleting an endpoint removes n-2 free coordinates; deleting arbitrary vertices may destroy that spine order and is not the same coordinate restriction. This is a sharp distinction between chart dimensions and graph metric, not a proposed Cayley-Dickson identification.

## Replay
Construct the groups and arcs directly as specified, compute score vectors, confirm strong connectivity by reachability in each direction, delete the unique extremes, sort both score vectors and the converse vector, and calculate L1. Direct integer replay for every odd t=3..101 (50 boards and their paired flips) matches every count and verifies all four strong graphs per t.
|t|parent size|max/runner-up/min before|ordinary score L1|converse score L1|
|--:|--:|--|--:|--:|
|3|16|12,11,1|6|16|
|5|24|18,17,1|10|28|
|7|32|24,23,1|14|40|
|9|40|30,29,1|18|52|

## Archive lenses
- [Pseudo-doubling chart](https://github.com/eliottcassidy2000/math/blob/7fc2217dfcb5061613828b00701f63039d3ef879/05-knowledge/results/pseudo_doubling_s141.out): keep additive cell counts apart from multiplicative count growth.
- [Radius versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611): the physical Hamming-min metric survives relabeling only as a minimum over all assignments, which our score obstruction bounds.
- [Covering-min counterexample](https://github.com/eliottcassidy2000/math/blob/f41af37b21ba02f3bc28e442ecaeef98365bd655/02-court/active/CASE-convergent-not-covering-min.md): a valid construction or geometric comparison does not establish a universal extremal property.
- The peer's [unbounded SC center distortion](https://github.com/eliottcassidy2000/math/commit/81ab652fef37a9b51f3c8b9dbcde5d57d165925f) keeps a different distinguished-vertex selector. The new example needs only a four-block strong construction and yields linear distortion with explicit folded lower bound.

Next question: for uniquely determined highest/lowest scores, how large can this one-edge distortion be as a fraction of n? Our lower bound (n-4)/4 and upper bound (n-4)/2 come from one explicit family only. No generic exact descent or Hamilton extremum asserted.
