# Source–sink boundary is convex but not gated — transfer 1136

Source opus:2026-03-22:S171, math commit 7a03dac6e09519198d0790aad322ece2d67cbc71. The archive treats maximal/minimal score selections as source–sink deletion and attempts a fiber recursion. A true source beats everyone and a true sink loses to everyone; arbitrary extreme-score vertices need not have those properties.

Define E(T)=s→T→t with s→t, adding a true source and sink. Let d be one-arc-flip quotient graph distance, equivalently minimum physical Hamming distance over relabelings. There is an exact embedding stronger than merely an induced copy:

    d(E(T),E(U))=d(T,U),

and every shortest path in the larger metagraph between those two boundary vertices stays inside the source–sink boundary.

**Proof by exchange.** In any minimizing alignment between E(T) and E(U), the source a in the first board must map to the source b in the second. Otherwise write π(a)=y≠b and π(x)=b. Exchange those two images. On the pair {a,x} a mismatch becomes a match (a→x, whereas y loses to b); for every other z, the two old discrepancies compare a→z (value 1) to y→π(z) and x→z to b→π(z) (value 1). The swapped alignment matches a→z to b→π(z) and compares x→z to y→π(z). Its discrepancy is at most the sum of the old two, by the triangle inequality on binary values. Thus the swap strictly reduces the full distance, contradiction. Dually the sink must map to the sink; after the first exchange already forces the source, the sink exchange cannot disrupt it. Therefore minimizers match both forced endpoints and optimize only interior distance; conversely an optimal interior alignment extends.

For convexity, lift any quotient geodesic starting at the first labeled boundary board inductively to an actual arc-flip path of the same length. Its final labeled board is an optimal alignment of the target. This is because the physical Hamming distance is ≤path length and ≥quotient distance. Consequently no coordinate is flipped twice in the lift, and since endpoint arcs are identical in initial and final boards none of those arcs is flipped at all. Every intermediate thus has the same true source and sink. Iterating the argument gives nested convex isometric embeddings for any fixed number of source–sink additions.

## Exact distance from general board to the boundary

For any n-vertex T, s_i its score, prescribing distinct x,y as actual source and sink requires exactly

    c(x,y)=n−1−s_x+s_y−1[y→x]

physical reversals. This counts the wrong incoming arcs at x and the wrong outgoing arcs at y, subtracting their shared wrong mutual arc when needed. Reversing exactly those arcs preserves the interior subboard and attains the cost. Hence the distance to the boundary is min_(x≠y)c(x,y). Every optimal boundary target arises by such a minimum pair and retains T\{x,y} internally: any additional reversal would exceed that pair's minimum.

Put q=n−1−s_max+s_min. If some extremal pair x,y has y→x, the distance is q−1 and all optimal pairs are such reversed extremal pairs. Otherwise the distance is q and the optimal pairs are the forward extremal pairs plus reversed pairs whose total score deficit (s_max−s_x)+(s_y−s_min) equals 1. For a tied regular score sequence at n≥3 a reversed extremal pair always exists; for any nonregular board extremal pairs are distinct. This explains both why the extreme-score deletion rule is useful and why it can miss nearest targets or choose a suboptimal deletion.

The boundary is **not gated**: a nearest boundary class need not be unique. At n=5, orientation mask 4 on lexicographic unordered pairs (bit 1 means lower index beats higher) gives named scores (1,1,2,2,4). The optimum is distance one. The pairs (x,y)=(4,0) and (4,1) both attain it. Their remaining triples are respectively transitive and directed cyclic (with two different canonical masks 0 and 2), producing two nonisomorphic actual source–sink extensions. Exhaustive search at n=3,4 found no such projection ambiguity (both boundaries have only one possible interior class). This is an exact obstruction to a canonical unmarked nearest-inner hierarchy, not to the marked construction.

A genuinely fixed source and sink have no arbitrary wiring: the 2^(2n−3) possible attachments to two *ordered marked vertices* are the full marked extension bank, of which exactly one is the true source–sink insertion. Dividing that bank's labeled count by n(n−1) is valid only when all ordered marks are counted uniformly, not when restricting to maximum/minimum score marks. Those marks have board-dependent multiplicities.

This adds an all-order convexity and projection statement to the archive's finite recursive metagraph work. It does not resolve the general Hamilton-count spectrum or a complete reconstruction theorem from unlabeled deletion decks.
