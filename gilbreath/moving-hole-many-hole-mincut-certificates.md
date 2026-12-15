# Sharp certificates for many moving holes and a higher hole threshold

Generalizes [the two-hole one-moving-hole theorem](https://github.com/eliottcassidy2000/each-problem/commit/c785ae5e9e37fb5e18f6089459dbf22dcd8297a2). Consider the Boolean cube on k≥3 changed coordinates. The two endpoint assignments each have H holes: c are common, and h=H−c are exclusive at each end. Assume the target for every proper nonempty mixture is t>H visible holes. A fixed site bank certifies the target by observing at least t holes at all those mixtures.

**The universal lower bound is c+2h+k(t−H), and it is sharp** in the unrestricted site-owner model. Equality has an exact min-cut test that avoids enumerating mixtures.

## Lower bound and forced owner data

A non-endpoint site without a common old/new owner is uncovered for a switch set S exactly when its old owners A are contained in S and its new owners B avoid S. It can contribute at most once among the singleton mixtures, and at most once among their complements. A common endpoint hole contributes k times to each layer. An exclusive old hole contributes at most k−1 times to the singleton layer and at most one to the co-singleton layer; an exclusive new hole has the reversed bounds.

If a bank uses c' common, x exclusive old, y exclusive new and N other sites, these two layer counts imply
```
c'+x+y+N >= tk -(k-1)c' -(k-2)min(x,y).
```
Indeed subtract kc' and the smaller of (k−1)x+y and x+(k−1)y from tk, then add the number of endpoint sites used. Since k≥3, equality in the universal bound requires all endpoint holes and saturation of every layer contribution. Each exclusive endpoint hole then has a single owner at the other endpoint. Every other selected site has one old and one new owner, necessarily different; orient its arrow old→new. Put r=t−H, and let b_i count exclusive old holes acquired by i, a_i exclusive new holes released by i.

## A flow certificate at equality

For S a proper nonempty switch set, the endpoint holes still visible are H−b(S)+a(S); the other visible sites are exactly the outgoing arrows. Thus the required inequality is
```
out(S) + a(S) - b(S) >= r.
```
Each singleton and co-singleton bound must be tight because there are kr arrows and both right-hand sides sum to kr. The forced degrees are out_i=r+b_i−a_i and in_i=r+a_i−b_i. To test all mixtures, add edges source→i of capacity b_i and i→sink of capacity a_i. Then a cut with switched set S has capacity h+out(S)+a(S)−b(S). Force an ordered pair i∈S,j∉S with sufficiently large arcs. The minimum over these k(k−1) ordinary min-cuts is exact. Parallel arrows count as separate sites. This algorithm tests a proposed equality witness, not the search for the smallest bank in a particular residue instance.

Sharpness: assign matching exclusive old/new holes to the same owners (a=b) and use r parallel copies of a directed spanning cycle. Every proper mixture witnesses at least r outgoing sites, plus exactly H endpoint holes. The endpoint hole sets may nevertheless differ on all 2h exclusive sites. For h=1 and distinct owners b,a, adding two arrows a→b balances the owner graph. The balanced graph must have cut size at least r everywhere and at least r+1 when the two owners are separated. At r=1 this is the original two-path case.

This is a finite owner model. It does not assert that a residue window realizes the extremal bank or that any corresponding gap window occurs among consecutive primes.
