# S289: sharp simultaneous unit tests at every twin length

[Pinned joint-stability continuation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/joint_stability_forbidden_20261112/README.md). The manifest's S289 folder was unavailable at the pinned tree; this linked continuation contains the explicit J1 and J2 laws used here.

For J1 the deviation from one is −(2^a−2)(2^b−2). Every failed positive pair has valuation exactly 2 at the prime two, since for any a>1 the factor 2^a−2 is exactly twice an odd integer. Thus **modulo 8 certifies exact equality uniformly**, and modulo 4 cannot do so. This is a global test, not merely a test on the finite core search.

For J2 the deviation is (2^a−4)(2^b−4). Off the exact unit lines a=2 or b=2, each factor has valuation 1 at length one and 2 at every length at least three. The total valuation is therefore 2 at (1,1), 3 with exactly one length one, and 4 when both lengths are at least three. **Modulo 32 certifies exact equality uniformly** and is the least power of two that does; modulo 16 cannot detect any genuine double growth from (2,2).

These are also the smallest working moduli among all positive integers. At any odd modulus u choose an exponent a>max(1,j) congruent to j modulo the finite order of 2 modulo u, where j=1 for J1 and j=2 for J2. Then 2^a−2^j vanishes modulo u while it is nonzero in the integers. Use both lengths large if needed to keep the indicated exact even valuation. For a proposed modulus below 8 or 32 respectively, its two-primary exponent is below the necessary power, so CRT gives a failed pair passing that proposed test. No individual odd-prime precision replaces the necessary dyadic read.

The all-depth boundary merges S288's synchronized physical gate with S274's named charge: the two isolated stable axes miss a mixed term, but one sufficiently precise modulus sees every nonzero mixed deviation here. It does not assert a uniform rejection modulus for arbitrary marked seeds.
