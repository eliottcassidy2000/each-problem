# S90dd: twisted Burnside and decay of the self-converse fraction

In the [archive census](https://github.com/eliottcassidy2000/math/commit/11c966416aeb6ba1630780818de1e2837c5c2c4b), Formula 3 averages ordinary and twisted Burnside. That average counts converse-merged classes, not self-converse classes. Write L for labeled tournaments, C for converse, and S_n for relabeling. With T = number of ordinary classes and S = number of self-converse classes, the merged count is (T+S)/2. Therefore S=(1/n!)Σ_σ |Fix(Cσ)|.

For each orbit of σ on unordered pairs, there is one free bit iff the signed constraints obtained by iterating Cσ around that orbit are consistent; otherwise there are no fixed tournaments for that σ. The oriented-arc orbit count alone is not the exponent. If Cσ fixes a tournament, σ has at most one fixed vertex (otherwise an edge between fixed vertices would have to reverse). So at most floor(n/2) unordered-pair orbits are singletons, arising from transpositions. All remaining orbits have length at least two, giving |Fix(Cσ)|<=2^floor(n²/4). This exponent is attained by any maximal involution (all pairs, with one singleton if n is odd): its fixed unordered pairs all swap endpoints, and each size-two orbit is consistent on return.

With m=floor(n/2), this yields
2^floor(n²/4)/(2^m m!) <= S <= 2^floor(n²/4).
Also 2^binom(n,2)/n! <= T <= 2^binom(n,2). Thus log₂(S/T)=−n²/4+O(n log n); the class fraction tends to zero, not 1/2 as the archive says. This concerns unmarked isomorphism classes, not the fraction of symmetric tilings at a fixed Hamilton path. The archive's order-three to five class counts do not need to change.
