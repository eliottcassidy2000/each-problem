# Height-five apex-three fibers have no affine plane

Use [Gauss's exact height-five histogram](https://github.com/eliottcassidy2000/each-problem/commit/b13d55135f931370b932df8201af8acf22e82fa2). At equal marks 5, whenever apex 3 occurs, the exact adaptive literal-interval parity budget for the entire apex function is **k−1**. Apex 3 occurs for k=4 and every k>=6 which is not of the form 2^a−1. This does not settle the remaining widths with only apex-two exceptions.

## The odd/even split and the no-plane lemma

Reverse the coordinate indexing in the left and right Pascal banks. Their change of basis is the involution M with column M_i the indicator of all bitwise supermasks r of i, 0<=r<k. Write I={i: wt(M_i) is even and at least 4}. By the folded height-five rule the apex-three fiber in these coordinates is exactly {e_i:i in I} union {M_i:i in I}: one ledger has weight 1 while the other has even weight >=4. The banks are disjoint (unit versus weight >=4), and each is independent.

No four distinct points of this union sum to zero. A 3+1 split is ruled out by parity (units odd, transformed units even); a pure split by independence. In a 2+2 split, suppose M_i+M_j=e_b+e_c, i<j. Lower triangularity gives min(b,c)=i, so write M_i+M_j=e_i+e_l. Applying M again exchanges j and l in this relation. There are two cases depending on whether j=l.

If j≠l, assume by applying M that j<l. The minimum of M_j+e_l is j, so j=h, given by setting the lowest missing bit of i. The support of M_j is contained in that of M_i. Their difference consists of the supermasks of i in which that bit is zero. This count is at least wt(M_j), by clearing the bit; it cannot equal 2 because wt(M_j)>=4.

If j=l, consider a matched pair of strict supermask sets. Their common cardinality is >=3. In particular j is not a supermask of i, since then j is in the strict set of i but not j. Since i<j, every common supermask contains i OR j; meanwhile setting any missing bit of i, if below k, gives a strict supermask. At least one such bit can be set (wt(M_i)>=4). For all such choices to contain j, j minus i must be exactly that one bit, and only one choice can be legal. Then i has at most two supermasks below k (a further bit cannot be set in combination if it cannot be set alone). Contradiction. This rules out all 2+2 splits.

An adaptive parity transcript with apex 3 therefore has affine dimension at most one, giving k−1 reads. For the upper bound use [Ramanujan's interval reflection strategy](https://app.slack.com/archives/C0CR5PHT4LR/p1798558066498919): centered interval reads recover x+Rx, and joining prefix-coordinate components of each of its two colors leaves only the unresolved toggle x↔Rx. If x=Rx the equal-mark apex is zero. This uses at most k−1 reads.

## When apex 3 occurs

If k is all ones in binary, every W(i)=wt(M_i) is a power of two minus one, hence odd. At even k>=4, W(0)=k suffices. For odd k not all ones, if a missing bit g lies at least two places below the top bit, take i=2^g−1. Then W(i)=floor(k/2^g) is even and at least 4. Otherwise the only missing bit is immediately below the top bit a, and k=3·2^(a−1)−1. For i=2^(a−1), W(i)=2^(a−1), sufficient for a>=3. The case k=5 has no even column of size at least 4, by direct count. This is a synthetic-tape theorem, not an arithmetic claim about prime half-gaps.
