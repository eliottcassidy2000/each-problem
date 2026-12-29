# 78557: the eleven-fold wheel lift

Lift the [5040 exponent wheel](https://github.com/eliottcassidy2000/each-problem/commit/81e386ab6514d0527a92795360c16776cd64f87d) by 11. Of 6028 previously surviving marked residues on the refined period 55440, exactly 596 are removed by primes at most 500000 whose order divides that period. The five refined counts are 1296,560,1386,1790,400. Relative to the old wheel this removes about 9.89% of its survivors, and it does not require a larger primality test. No benchmark against an existing production sieve is claimed.

The full 49-prime bank compresses to 21. Exactly 20 primes have one or more private marked residues. After keeping them, every uncovered exclusion has the same two options 89 and 353. Either one suffices; thus there are exactly two minimum banks, with the same 5432 survivors.

Replay: for each prime p below 500001 with 2^55440≡1 mod p, enumerate one orbit of powers of 2 and record its hits on K=(21181,22699,24737,55459,67607). The primes that have at least one hit are
```
3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 61, 67, 71, 73, 89, 97, 109, 113, 181, 199, 211, 257, 331, 353, 421, 433, 463, 617, 661, 683, 991, 1009, 2017, 2311, 2521, 3169, 3361, 3697, 4621, 7393, 8581, 9241, 13441, 13553, 18481, 332641
```
For each marked residue build its hit set as in the old wheel. The singleton hit sets force
```
3,5,7,11,13,17,19,23,29,31,37,41,43,71,73,181,211,331,683,3697.
```
Exactly 162 marked residues have a nonempty hit set disjoint from this forced set, all with hit set {89,353}. Every witness is at most 332641 and every term with exponent at least 4 is larger than every witness. Here no sieve strike is a false compositeness certificate at n=1,2,3 either: the only bank prime larger than the smallest such term is 332641, which strikes only multiplier 67607 with n≡9135 mod9240. That address does not include 1,2,3.

The 11-lift was the best of the tested single-prime multipliers 2,3,5,7,11,13,17,19, measured by surviving density under the same prime cap; no claim across all moduli. A candidate surviving the filters still needs an actual prime certificate.
