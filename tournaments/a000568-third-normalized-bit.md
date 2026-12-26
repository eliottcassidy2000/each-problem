# The third normalized even-order bit still needs only two-part partitions

In the [Burnside staircase](https://github.com/eliottcassidy2000/each-problem/commit/f4c9bc4404769b6e09c13576405b1021331696bd), let n≥8 be even. In fact every four-part term vanishes modulo 8 after normalization by 2^(n/2). The normalized exponent is 4 plus the sum of gcd excesses over 1, minus the multiplicity factorial valuation. With at most one repeated length the factorial valuation is at most 1 (including triple multiplicity). With two double lengths it is 2 but at least one repeated length is ≥3, giving a gcd excess ≥2. For all four equal, the common odd length is ≥3 and the exponent is 6l−5. Six or more parts already vanish by the general bound. The equal two-part term also vanishes, since its odd length is at least 5.

So modulo 8 the answer is the sum of uv over coprime unordered positive odd pairs u+v=n, plus an extra 4 for each unordered odd pair of gcd exactly 3 (each odd number is its own inverse modulo 8). Equivalently the extra term is 4·1_(3|n)·phi(n/3)/2. For n≡0 mod4, uv≡n−1 mod8 independently of u, giving the closed formula
[
a_n/2^{n/2}\equiv (n-1)\phi(n)/2+4\,\mathbf1_{3\mid n}\phi(n/3)/2\pmod8.
]
For n≡2 mod4 the coprime pairs use values 1 or 5, and the extra mark is the parity of the number of coprime unordered pairs giving 5. This computes the next normalized bit, not the full valuation when the result is zero modulo 8.

For comparison the same four-part analysis shows why extrapolating to modulus 16 needs care: one repeated part equal to 1 (without additional common divisors) can have normalized exponent 3, so at that precision genuine four-part contributions first enter.
