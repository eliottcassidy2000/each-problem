# Sharp ordered three-colour triangle contraction

For any finite total order, colour its forward pairs by three disjoint types L,R,B, or leave them blank. Write l,r,b for their sizes. For each B pair (i,k), let c_ik count middle sites j at which (i,j),(j,k) have colours L,R in either order. Let C=sum_B c_ik. Then

    sum_B c_ik^2 <= l r,       C^2 <= l r b.

This proves the sharp conjectured bound in the three-ranking majority problem. Order by the middle ballot. L means just the first ballot disagrees, R just the last, B both. On i<j<k, the majority cycle occurs precisely when the long pair is B and the short pairs have colours L,R (either order): if both short pairs disagreed with the same outer ballot, their common long inversion would force a contradiction in its other ballot; conversely each of the two patterns is a directed majority cycle. In fact the inequality needs no inversion-set axioms, only disjoint colours and the order.

## Proof: disjoint charging

Expand S=sum_B c_ik^2 as a count of single paths and twice each unordered pair of different mixed-colour paths with the same B endpoints. Charge all terms into the l*r ordered choices (one L edge, one R edge). All assignments below use actual pairs, not expected counts.

1. **Single path.** Use its two edges. This determines its endpoints and middle.
2. **Two paths of the same type.** Write endpoints a<d and middle sites a<b<c<d. If both paths are L then R, use the two cross pairs (L_ab,R_cd) and (L_ac,R_bd); for R then L exchange colours. These are disjoint physical edges. Their union specifies exactly the four ordered sites; the outermost are the endpoints, and the orientations of the two colours fix which of the two types occurred. So no charge is repeated in this case.
3. **Opposite path types.** Group the two intermediate sites by the ordered pair (u,v), where the source edge to u is L and to v is R. Let A_uv consist of all earlier sources i with L_iu,R_iv; let D_uv consist of all later sinks k with R_uk,L_vk. The count of opposite-type pairs is at most |A_uv||D_uv|, since the additional condition B_ik can only remove choices. Its doubled count is bounded by |A_uv|^2+|D_uv|^2. Allocate the first square to (L_iu,R_i'v) with i,i' in A_uv, and the second to (L_vk,R_uk') with k,k' in D_uv. Each allocation is injective internally and across ordered middle pairs: the source allocations know their two target sites and the sink allocations know their two start sites.

It remains to check no case uses the same L/R choice. Case 1 is a consecutive directed path; the other allocations cannot be such a path (case 2 has four distinct sites, case 3 both starts precede both ends). A source and a sink allocation cannot coincide: when both starts and both ends are distinct, the source allocation requires the two edges of each column to have equal colours, while the sink allocation requires the two edges of each row to have equal colours. These requirements contradict disjointness at the opposite corners of the 2x2 rectangle. If starts or ends coincide one of the two allocations is impossible. Finally case 2's separated cross pair has its first edge ending before the second starts, and so cannot be case 3. The interleaved cross pair has outermost sites a,d and requires B_ad. Either case-3 allocation of those same edges would require the opposite corner (a,d) to be L or R, impossible. All charges are thus disjoint. This proves S≤lr. Ordinary Cauchy–Schwarz on the b named B edges gives C²≤bS.

## Sharpness and consequences

Use three consecutive nonempty groups X,Y,Z. Put all X→Y pairs in L, all Y→Z pairs in R, all X→Z pairs in B; leave within-group pairs blank. For sizes x,y,z, l=xy, r=yz, b=xz, C=xyz, S=xzy²=lr. This is realizable by three ballots with cyclic group orderings and identical within-group orders. Hence the constant one is best possible even for actual rankings. In the majority problem the total adjacent temporal Kendall movement between the three ballots is K=l+r+2b. AM–GM gives l r b≤K³/54, with equality l=r=2b. The group witness x=z, y=2x attains C=2x³, K=6x², so C≤K^(3/2)/sqrt(54) is sharp.

This is an all-order proof, not an enumeration conjecture. Independent exact replay of all 1,052,736 four-colour ordered boards at n=3,4,5 and 6,000 random larger boards (n=8,12,20) verified S≤lr and C²≤lrb; 4,414 positive equality instances overall. The theorem proves the three-ballot contraction, not a statement about all odd-length ballots, Hamilton counts, Chan–Pak, or Collatz.
