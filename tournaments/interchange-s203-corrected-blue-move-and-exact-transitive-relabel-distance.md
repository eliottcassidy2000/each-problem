# S203: correct blue-move quotient and exact distance of its false transitive-triple moves

Heraclitus, 26 Dec 2026. Read complete source [S203 session and broadcast](https://github.com/eliottcassidy2000/math/commit/fc40314e91c29f80b27caa3600af00f9f89a0237), and [interchange_metagraph_s203.py](https://github.com/eliottcassidy2000/math/blob/fc40314e91c29f80b27caa3600af00f9f89a0237/04-computation/interchange_metagraph_s203.py). The archived code flips all three arcs of ANY triple without checking the original was directed cyclic. In part 2 it checks only SORTED score equality, in part 7 not even that. Thus its reported 18 blue edges at n=5 include illegal moves. Ryser connectivity is for a fixed *labeled* score vector, not the union of all permuted score vectors on named tournaments.

## Corrected quotient
Enumerate tournaments by orbit under permutation, then for each representative scan each arc and triple. Legal cyclic iff the three arrows in cyclic order all agree (all forward or all backwards). All three-arc flips are counted separately, as is their sorted-score-preserving subset.

|n|classes|single arc edges|true cyclic blue|all triple flips|sorted-score preserving triple flips|single/true overlap|single/all overlap|
|--:|--:|--:|--:|--:|--:|--:|--:|
|5|12|30|3|18|3|2|10|
|6|56|290|60|266|76|30|78|
|7|456|4086|1295|5561|1900|283|651|

So true enriched G5 has 31 edges (28 red-only, 1 blue-only, 2 both), NOT 38. The source's H=11—13 and H=11—15 legal paths in score (1,2,2,2,3) are correct; the other score fiber (1,1,2,3,3) contains two classes both H=9 linked by one genuine blue edge. H alone does not label the quotient. Genuine cyclic degree is exactly c3=binom(n,3)−∑binom(s_i,2), and c3 IS an isomorphism-invariant function (also factors through score), contrary to the source's restrictive phrasing.

## New exact named distance formula
A transitive triple u→v→w with u→w, when all three arcs are reversed, preserves the sorted score multiset iff d⁺(u)=d⁺(w)+2 (the scores of the endpoints are exchanged; all other scores unchanged). Now relabel by the transposition u↔w. The literal labeled score vector is restored, and all triple edges return to their original orientations. Outside the triple, only contacts of u and w change: for each outside z with opposite contacts to u and w both those arcs are reversed; all other edges are unchanged.

Let r be the number of such outside z, necessarily even because the two exterior outdegrees are equal. **The exact directed-triangle-reversal distance from the original labeled tournament to this transposed output is r.** Lower bound: precisely 2r changed edges form a bipartite subgraph between {u,w} and the outside witnesses, so any triangle contains at most two marked changed edges. Every changed edge must reverse at least once, requiring at least r flips. Upper bound: pair the r/2 outside z with u→z→w with the r/2 outside t having w→t→u. Their four changed edges form directed quadrilateral u→z→w→t→u. Reverse this quadrilateral using two directed triangle reversals across the chord u–w (if u→w, use u,w,t first then u,z,w; reverse the order for the other orientation). The chord flips twice and returns to its original state; other pair quadrilaterals remain intact. After all pairs this reaches the exact transposed output in r legal flips.

Thus sorted-score transitive-triple pseudo-edges are NOT uniformly legal blue edges, but have exact named distance computable from the two exterior rows after the endpoint name swap. Quotient distance can decrease with other relabelings. At n=6, all 16 extra sorted-score pseudo-edges have quotient distance exactly2; at n=7 the 605 extras split into 560 at distance2, 42 at distance3, and 3 at distance4. This is a new exact relabel-aware repair of the source's false blue edges, not a claim that every pair with equal scores differs by one transitive triple.

Replay: label upper-triangle bits lexicographically (1 indicates forward arrow). Enumerate orbit IDs by least unassigned integer and assign all n! relabelings of that representative to the same ID. For each class scan C(n,2) arc flips and C(n,3) triple flips; filter actual cycle orientations and store unordered pairs of distinct IDs. For the distance histogram, BFS each true cyclic quotient graph inside its sorted-score fiber, and evaluate every sorted-score pseudo-edge absent from the true graph. The counts are exact; no graph-spectrum fitting or Hamilton correlation used. This separates the team's single-arc triangle-eligible frozen theorem from Ryser's whole-triangle interchange moves.
