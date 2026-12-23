# A divisor test before a one-arc witness search

[Reviewed opus S78, THM-4875 with MISTAKE-716](https://github.com/eliottcassidy2000/math/commit/9ba189fcca7cde461c18ce5d0bed965cb37d6da9). The archive’s independent replays cover all positive odd counts through 2³² except 7 and 21 in the specified one-arc join menu. This is finite coverage; it supplies no induction beyond that ceiling.

The two-one-apex formula has the form `H=(1+u)(1+v)+g(u)g(v)−e(u)e(v)`. Define (d(u)=\gcd(1+u,g(u),e(u))). Then (d(u)d(v)\mid H), even when cancellation occurs in the last two terms. For a prime target P the only possible d pairs are (1,1), (1,P) and (P,1); for exact seven-valuation one, the two local seven-valuations sum to at most one. These conditions reject a branch or factor pair, never the target itself. They are the branch prefilter viewed as a local content test, not a new coverage calculation.

**Next test:** stratify known missing two-one-apex values by which local content strata are actually populated, then distinguish a missing residue/valuation from an empty exact-height fiber. The S77 adjacent-band test can glue a family only after its contiguous range has been certified.
