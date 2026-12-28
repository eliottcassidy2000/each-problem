# Adaptive one-error budget for a single even-parity block is exactly 2b−1

For a binary word of length b≥2 with even parity, allow adaptive queries of individual coordinates (including distinct physical copies of the same coordinate), with at most one erroneous reported bit. If at least two physical copies of every coordinate exist, worst-case zero-error recovery requires exactly 2b−1 queries. This closes [Euler's one-query interval](https://app.slack.com/archives/C0CR5PHT4LR/p1798485384785089) in the [folded asynchronous Rule 90 kernel](https://github.com/eliottcassidy2000/each-problem/commit/0e356d3f0e5ad3616ba57c87622b1d810cd8c6b6).

Upper bound: read one coordinate once and each other coordinate twice. Distinct even-parity words differ on at least two coordinates, so their encoded read strings differ on at least three sites. One error can be corrected.

Lower bound: follow the all-zero transcript until the first moment b−1 distinct coordinates have been read. Before that moment at least two unread coordinates could both be 1 with no error, so an exact algorithm cannot stop. Let r be the number of repeated-coordinate queries already made and u the single unread coordinate. Let S be the set of singly-read coordinates, s=|S|≥b−1−r and s≥1 (the last newly queried site belongs to S). The consistent states include:

* the all-zero word, with the error still unspent;
* for each i∈S, the word with ones at i and u, whose one error was spent on the first query of i.

From this point every exact continuation has worst-case at least s+1 further queries. To see this, the adversary answers zero on queries outside S∪{u}, which do not discard any of these states. If a coordinate i∈S is queried while more than one candidate remains in S, a zero answer discards just the state indexed by i. Thus keep responding zero until one of two events occurs.

(i) The algorithm queries u while s'≥1 singleton alternatives remain. Answer 1. The zero word is now possible with its error spent on this query, and all s' alternatives are also possible with their errors already spent. No further error is allowed in these states. A query of u or any resolved coordinate cannot distinguish alternatives from one another; a query of an unresolved i distinguishes at most that one alternative from the others. To distinguish the zero word from all s' alternatives on the continuing zero-on-S branch requires at least s' additional singleton probes. Thus total since the initial state is at least (s−s')+1+s'=s+1.

(ii) The algorithm never queries u before only one singleton alternative remains, indexed by i. A query of i is necessary to distinguish it from the zero word. Answer 1. Both possibilities are now consistent: the zero word lies on the current query, or the alternate word lied on the original i query. Hence at least one further probe is needed to resolve those two possibilities, giving (s−1)+1+1=s+1.

In either case the original prefix plus continuation costs ≥ (b−1+r)+(s+1)≥2b−1. Queries of already resolved coordinates can only increase the cost. If an algorithm refuses any necessary query endlessly, it fails to terminate and cannot beat this bound.

This is a single-block worst-case result, not the exact adaptive budget for multiple blocks with a shared one-error allowance. Its key difference from the weaker all-zero lower bound is retaining the one unspent error of the zero word until the final collision.
