# Exact rooted cycle-bouquet polynomial for uniform substitution

**Status:** all-order positive coefficient identity and sharper size-dependent surcharge from the [S299 two-hole / triangle substitution packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session299_three_and_two_holes_20261113/README.md). Not a proof of Chan–Pak.

Let T have a marked vertex v, S its strong component, P the product of Hamilton counts of all other SCCs. Write a_k for the coefficient of the ordered k-run module cover F_k(C) in the exact inherited uniform substitution H(T[v←C]). Define a **rooted bouquet of size r** to be an unordered set of r distinct simple directed cycles through v, internally vertex-disjoint (their only common vertex is v). For such a bouquet B put R_B equal to S minus all nonroot vertices of its cycles, keeping v. Then

 a_(r+1) = P r! sum_{B of size r} H(S[R_B]).

The empty bouquet gives the inherited a_1=H(T). This formula includes cycles of both parities, not only the odd-cycle conflict polynomial, and it retains the actual weighted remaining rooted tournament.

## Bijection: every excursion is a cycle, not just a matching edge

In a repeated-slot word with r+1 slots replacing v, each of its r nonempty internal excursions is a directed path starting at a vertex beaten by v and ending at a vertex beating v. Closing its two ends at v produces a directed cycle through v. The excursions lie in S by strong condensation and are internally disjoint, giving a bouquet and an order of its r cycles. Conversely, from a bouquet, the orientation and marked vertex identify exactly one excursion word per cycle. Choose any one of the r! orders of these words.

The remaining prefix and suffix inside S join the first and last root slots. On identifying those two slots with the single original vertex v, these prefix and suffix words are exactly a Hamilton path on S[R_B], with v appearing once. This works if either or both are empty, since the remaining tournament still contains v. Expanding all other SCCs independently contributes P. All choices are recovered from the repeated-slot word, so the correspondence is a bijection. In particular the exact quotient a_(r+1)/(Pr!) is a positive integer weighted bouquet count.

The matching lower bound in S299 embeds the bouquets in which each cycle is a triangle through v; each such set is a matching of out-to-in crossing arcs. All longer cycles and all residual paths are the additional positive contributions. Conversely no larger bouquet exists than its matching capacity since every rooted cycle contains an out-to-in crossing and disjointness persists. Thus this is an exact lift of the matching support with all omitted weights made explicit.

For C=C3, the exact triangle-replacement surcharge is

 H(T[v←C3])−3H(T)
   =6P [sum_(one rooted cycle D) H(S−(V(D)−{v}))
       +2 sum_(two-cycle bouquets B) H(S[R_B])].

The factor two in the second term is the ordering of the two excursions. In particular pure times three still occurs exactly at singleton SCCs; no cancellation occurs among the displayed corrections.

## Strong size supplies more than the triangle and spanning cycle

For every v in a strong tournament S of size s>=3, there is a directed cycle through v at each length 3,...,s. Here is the short elementary insertion proof. Start from a triangle through v (the source's return-edge proof). If a shorter cycle fails to span S, and some outside vertex has both directions to its vertices, there is a consecutive cycle edge across which it can be inserted, extending by one and retaining v. Otherwise every outside vertex either beats the whole cycle or loses to the whole cycle. Both classes must be nonempty (strong connectivity), and there must be an arc x→y from a vertex losing to the whole cycle to one beating the whole cycle: otherwise no path can cross the resulting one-way cut. Replace any cycle vertex other than v by the ordered pair x,y. The predecessor beats x, x beats y, y beats the successor, so this again extends by one while retaining v. Induction proves the cycle length assertion.

Consequently a_2>=P(s−2), since every residual Hamilton count is at least one and these s−2 cycles are distinct. For any nonempty module C of size m>=2,

 H(T[v←C]) >= H(T) H(C) + P(s−2)(2^m−2).

For triangle substitution the excess is at least 6P(s−2). This refines the weaker bound that uses only a triangle and a spanning cycle. It is sharp in s=3,4,5 for the two-run coefficient: take the tournament on 0,...,s−1 with every consecutive edge forwards and all other arcs backwards, v=0. Root0 lies in exactly one cycle of each length, forced to advance by one until the return; the remaining vertices induce the same pattern of size at most2 for s<=5, hence all residual counts equal1. Its out-neighborhood has size one, so a_3 and all higher vanish. For larger s this example gives an explicit sum of smaller path counts as a2, not a claim of universal sharpness at every s.

## Check and archive links

329 exact tests against literal repeated-slot permutation enumeration for every labelled tournament through order4 and a 17-strided sample of order5, all attainable slot orders. The bouquet formula follows from the bijection even in nonstrong parents; SCC factorization accounts for all earlier/later SCC paths.

- [S179](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S179.md): phase-corrected local energies need an actual surviving history, here the residual path through v.
- [S197](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S197.md): paired ternary fans and native root return channels; the bouquet formula explains their full surplus in named cycle terms.
- [S151](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S151.md): ordinal-pair insertion distinguishes the easy multiplicative reverse from loss of rooted response.
- [Peer named-triangle realization](https://github.com/eliottcassidy2000/each-problem/commit/ca8a844d494676617480da541c34f341aee60b2e): exact physical overlap sites rather than just a conflict graph are crucial. Here the cycles share exactly a named root, so their bouquet packing and leftover rooted path are different from disjoint odd-cycle packings. [Peer Petersen-star repair tariff](https://github.com/eliottcassidy2000/each-problem/commit/abda0778e382cfbe2290c9d4e2d4a72106e367c2) is a complementary module-boundary situation.

Next: optimize the bouquet-weighted coefficient at a fixed strong order and marked outdegree, rather than optimizing only the number of rooted cycles. It is the surplus this substitution can actually consume.
