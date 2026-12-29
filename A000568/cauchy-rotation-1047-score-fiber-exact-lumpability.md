# Precisely which score fibers have an exact one-step quotient

Chronological transfer 1047; [S20aw](https://github.com/eliottcassidy2000/math/commit/707d59b3b9686fb2f153614c6edc44fbdbdad590) computed sorted-score fiber transition matrices by averaging the rows of the labeled arc-flip walk. An averaged row need not be the transition row at an individual tournament. We classify when it is.

**Theorem.** Fix a realizable sorted score sequence d_1<=...<=d_n. Split it at every tight Landau prefix, sum_{i<=k}d_i=binom(k,2), including the endpoints. Then all tournaments in this sorted-score fiber have exactly the same one-random-arc-reversal distribution of the new sorted score iff each resulting block has at most two distinct score values.

### What the transition row actually observes

Write E_ab(T) for the number of arcs from a vertex of score a to one of score b. A reversal of such an arc subtracts one from a and adds one to b. If N_h is the count of scores at most h, the change vector in cumulative score coordinates is +e_{a-1}-e_b. (For existing arcs a>=1 and b<=n-2.) The only collision is the zero vector when a=b+1. Every nonzero transition therefore identifies its ordered pair (a,b), not just the score gap. In particular the one-step row records every E_ab other than a=b+1, and the sum over the latter. In fact the latter individual counts are determined by the other E_ab because E_ab+E_ba is the product of class sizes for a≠b.

### Tight prefixes and the triangle move

A tight subset S has all arcs across its cut pointing into S. Two tight sets cannot be incomparable: the binomial lower bound for their union and intersection would increase the sum of their two score sums by |S\T||T\S|>0. Every proper tight set is necessarily a strict sorted prefix since scores inside it are at most |S|-1 while scores outside are at least |S|. Hence the blocks are precisely strong components, their cross edges are fixed and their possible score values are disjoint.

For a fixed named score vector, reversing directed triangles connects all realizations. The disagreement edges are balanced and decompose into directed simple cycles. Reverse a cycle of length >=4 by splitting along a chord into a triangle and a shorter cycle; depending on the chord's current sign reverse the appropriate one first so that each is directed at the time of the move. The chord reverses twice and all cycle arcs once. Induction proves connectivity.

If each strong block contains <=2 distinct score values, each directed triangle lies in one such block and uses at most two score values. Reversing it leaves E_ab unchanged: two cross-class arcs are exchanged, any within-class arc stays within the class. Thus every transition row stays constant along the score-fiber triangle moves. Relabeling lets us compare any two tournaments with the same sorted scores.

Conversely suppose a tight-prefix block contains three distinct scores and choose three such named vertices. A directed cyclic triangle on these vertices can always be prescribed. Indeed the remaining support is K_n with their three internal edges deleted; desired residual degrees are d_v-1 on the three sites and d_v elsewhere. The orientation criterion for a finite undirected graph with prescribed outdegrees follows from unit edge-to-endpoint assignment by max flow: the total equals |E| and every vertex subset S must demand at least |E(S)| outgoing edges. Here, for s=|S|, t=|S∩{the three sites}|, this inequality is just
sum_{v∈S}d_v >= binom(s,2)+t-binom(t,2).
The extra term is one for t=1,2 and zero for t=0,3. No tight subset splits the three chosen sites, so every such inequality holds. The residual orientation exists integrally, and installing either cyclic triangle yields the required scores. Reversing this triangle changes the six ordered interclass counts by ±1; at most two of the six bins can satisfy a=b+1, so a nonzero transition count certainly changes. This proves the necessity.

In particular the quotient as a whole is strongly lumpable only through n=4; the order-five score (1,1,2,3,3) is already a counterexample, and adding singleton strong components gives a counterexample at every larger n.

### A separate exact average

For a uniform labeled tournament and uniformly chosen arc u→v, the reversal stays in the sorted-score fiber iff scores differ by one in that direction. The two residual outdegrees are independent Bin(n-2,1/2), so the global within-fiber probability is exactly binom(2n-4,n-2)/4^(n-2). It is asymptotic to 1/sqrt(pi(n-2)). This explains the archive's 1/2,3/8,5/16,35/128. It does not imply any individual-fiber uniformity.

### Exact replay

Enumerate all 2^binom(n,2) labeled tournaments for n=3,...,6; group by sorted degrees, tabulate the multiset of sorted-degree outcomes after individually reversing every arc. Compare row constancy against the tight-prefix criterion independently.

|n|boards|score fibers|constant rows|variable rows|
|--:|--:|--:|--:|--:|
|3|8|2|2|0|
|4|64|4|4|0|
|5|1024|9|7|2|
|6|32768|22|12|10|

All checks agree.

### Archive and peer links

- [Spectral projections of the hypercube chain](https://github.com/eliottcassidy2000/math/commit/2c2e4917d0f26d05404960fe766560bafb23385f): the score projection is not in general a Markov quotient. A group-orbit quotient is a different construction.
- [Score-stratified enumeration and gap sequences](https://github.com/eliottcassidy2000/math/commit/056e294e95d0780ea35d041c581c63712823f9ee): same scores preserve cyclic triangle count, but here even the next score distribution depends on a finer mark.
- [Nested coset tower](https://github.com/eliottcassidy2000/math/commit/bbf953fb21378a22384bcf2c3a706c4ddb482e36): aggregation identities alone do not establish lumpability. The E_ab ledger precisely provides the missing mark for one step.
- [Peer's latent Ferrers cut](https://github.com/eliottcassidy2000/each-problem/commit/23bd6b9dc23671f4981d4d1f28f7ab896629b26e) prices a score distribution; the current result specifies when the physical source no longer needs to be known for the next-step law.

The atlas's local-move/global-observable separation and the named-score circulation fiber from transfer 1042 are used explicitly. Next test: characterize those fibers whose two-step distributions agree even when one-step rows agree. This is not a Chan–Pak or Gilbreath proof.
