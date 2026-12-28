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

The single-block argument extends to equally sized independent blocks, as follows.  Its key difference from the weaker all-zero lower bound is retaining the one unspent error of the zero word until the final collision.


## Equal-sized blocks and one shared lie

For a independent even-parity blocks each of size b≥2, with at least two physical copies per site, the exact worst-case adaptive recovery budget for ONE lie globally is **ab+b−1**, not a(2b−1).

Upper bound: read every site once. If every block has even reported parity, there was no error. Otherwise precisely one block has odd reported parity and the shared lie has been spent there. Re-read b−1 of that block's coordinates; infer its last coordinate by parity. All other blocks are already correct.

Lower bound: on the all-zero branch, a block first becomes fully certified (no alternate block word consistent with at most one lie) when either all b sites have been read, or b−1 distinct sites have each been read at least twice. This equivalence follows from the minimum nonzero even word of weight two: its query distance from zero is the sum of the query multiplicities of any selected two sites. Thus all a blocks must certify before the algorithm can terminate, and each certified block has cost at least b.

Choose the LAST block B to become certified on the all-zero branch, and change precisely the answer at its certification query from zero to one. All other blocks have already been certified, which costs at least (a−1)b. Just before B certifies it has b−1 distinct sites read; otherwise two unread sites would still remain after any repeated-coordinate query, or one unread and a newly singly-read site after a first-time query, so it could not certify. Write r for its prior repeats and s for its singly-read sites, with s≥b−1−r. If certification was by reading the last unread site u, the new answer one leaves zero (lie at u) and all s alternatives with ones at i,u (lie at i), all with lie spent. The zero branch of additional singleton queries requires s further reads. If s=0, the previous state would already certify, contrary to first certification. The cost inside B is therefore at least b−1+r+1+s≥2b−1. If certification was by repeating a last singly-read site, necessarily s=1 and r≥b−2. The changed answer leaves two candidates with lie spent, so at least one additional query is necessary; block cost ≥b−1+r+1+1≥2b−1. Add the cost already spent on the other blocks to obtain ab+b−1.

For the Rule 90 folded kernel with L=a b, d=L−a, where a is a power of two, this is L+L/a−1. The fixed-bank cost for one lie was 2L−a. Adaptivity saves (a−1)(b−1) exactly. If physical multiplicity is only one, one-error correction is impossible even with all sites (two codewords differ on two sites), so the same existence threshold of two copies holds.
