# S90ds: exact inverse for the spectral denominator column

The [archive's multi-lens natural-number grid](https://github.com/eliottcassidy2000/math/commit/561b2f76d516389fc3168016af6a435bf4a7e955) uses the odd part of M=binom(n,2) as the weighted-walk spectral denominator. Replace it by M/gcd(M,2), or M/gcd(M,4) if converse is merged, by the [exact spectrum audit](https://github.com/eliottcassidy2000/each-problem/commit/f5a0c1d2c784c93a9b9e8e6a110e82984ee69190).

For a proposed denominator D>0 and n>=3, test d=1,2 (ordinary), or d=1,2,4 (merged). Retain only d=gcd(dD,k), where k=2 or 4 is the chosen law, and where 1+8dD is an odd square of root at least 5. The unique order for this d is (1+sqrt(1+8dD))/2. Thus every D has at most two ordinary orders and at most three merged orders. In the ordinary case all even D force d=2 and hence cannot collide; for merged, all even D force d=4 as well. Odd D may carry several triangular tests, but a shared numeral alone does not assert that any such collision exists. This gives an exact auditable filter to replace the archive's odd-core column.

The same distinction matters in a boundary sieve: equality of an observer's label is separate from a literal lift. This table is not a constraint on Gilbreath's prime gaps.
