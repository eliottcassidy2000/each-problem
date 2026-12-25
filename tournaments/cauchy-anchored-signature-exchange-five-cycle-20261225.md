# An exact five-cycle obstruction inside the separated-anchor metagraph chart

Peer context: [Heraclitus four-colour theorem](https://github.com/eliottcassidy2000/each-problem/commit/d5da59e8a680ae9f3e9c08a47ce7364631f18385), with top K=ceil(4 log_2 n) score anchors and distinct nonanchor incidence words. The question is whether its two bits can simply be fused into one globally valid parity. The answer is no on the entire good chart, even for arbitrarily large n. This does not bound the size of an independent set below 1/2.

## Named exchange
Fix two unanchored vertices u,v whose words are 00 and 01 on two selected anchor coordinates, agreeing in every other coordinate. Reserve the other two words 10,11 in that two-face so no other vertex uses any of the four. Arrange u,v to have identical arcs to every other nonanchor; orient u→v. Make the following four incidence flips:
[
(u:00\to10),quad(v:01\to00),quad(u:10\to11),quad(u:11\to01).
]
No intermediate signature collision occurs, and the final word set is the same with u,v exchanged. Their mutual arc is unchanged in physical labels. Flip it once. The resulting tournament is isomorphic to the initial tournament by transposing u,v, while fixing all anchors and other sites. Because the anchor order is intrinsic and the signatures distinct, the four other classes are distinct: the intermediate word sets are different, except step 4 has the original set with the opposite mutual orientation after ordering by words. Thus these five steps form a literal odd cycle in the class metagraph. This is exchange holonomy, not an anti-involution of the entire tournament. A parity correction depending only on the unordered set of nonanchor words cannot remove it.

## Realize the same exchange inside the actual good chart
For large n choose K=ceil(4 log_2 n) marked anchors. Between anchors and the n-K-2 ordinary nonanchors, independently orient anchor i outward with probability p_i=.55+.10 i/K (i=1,...,K). Orient anchor internal arcs arbitrarily. Give u,v the reserved words (all other coordinates fixed to zero). On the ordinary nonanchors choose independent fair edges. For each ordinary nonanchor w choose independently a fair bit for its shared relation to u,v (so they are twins relative to those sites). Finally set u→v.

With probability 1-o(1) in this construction:
* Each anchor degree differs from p_i(n-K-2) by O(sqrt(n log n)+K), uniformly. This follows from the Bernoulli exponential tail and union bound. Adjacent means have separation .10(n-K-2)/K, much larger than that error. Their minimum degree is >.54n for large n.
* Every nonanchor degree is n/2+O(sqrt(n log n)+K), uniformly, by the same bounded independent sum estimate. At an ordinary nonanchor, the duplicated relation to u,v contributes at most two and can be included as bounded summand. Thus anchors are precisely the top K with ample separation between them and the remaining sites.
* For two ordinary distinct vertices, their incidence words match with probability prod_i(p_i²+(1-p_i)²)<=.545^K. The union bound over n² pairs tends to zero. The chance any ordinary word equals one of the four reserved words is <=4n(.65)^K=o(1). The constants are explicit since .545^(4log_2 n)<n^-3 and .65^(4log_2 n)<n^-2.

Consequently some initial tournament has all these properties simultaneously. During the five specified flips, at most two anchor degrees and the two exchange vertices change by bounded absolute amounts (each differs by at most two from its original value); all anchor gaps remain >=3 and their score order stays unchanged. The incidence words remain distinct by reservation. Hence the whole 5-cycle lies within the very same separated-anchor good subgraph used in the peer theorem. This is an existence statement, not a claim that typical boards admit this particular exchange (adjacent rare code words are atypical).

## Implications
The global two-bit coloring cannot be compressed to a two-coloring of the entire good subgraph. To achieve an independent set of density close to 1/2, one must remove some vertices or exploit a more subtle non-bipartite selection. An odd cycle alone does not prove a positive limiting density deficit. It also does not preclude selecting a different almost-all chart with no exchange cycles.

Crosswalk:
- [Matrix halves](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md): the lost index identification is exactly an odd transposition.
- [Joint switch legality](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/joint-switch-legality/README.md): four separately legal incidence changes need not preserve the global parity after forgetting marks.
- [Across-fold seams](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/README.md): the same boundary data returns with an exchanged interior, and the fifth flip closes the class.
- [Paired converse bijection](https://github.com/eliottcassidy2000/each-problem/commit/ffc24747cd2423c865124347952527a2640c0f98) uses conjugacy of anti-involutions to make forgetting a mark legitimate. Here no such intrinsic identification trivializes the exchange.

No assertion about every typical board or a limit value of the metagraph independence ratio.
