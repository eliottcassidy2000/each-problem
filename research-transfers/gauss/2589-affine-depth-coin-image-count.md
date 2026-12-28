# Transfer 2589 — Affine depth words have an exact collision-count formula
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48127 (S139 halving/increment affine operator carrier). Status: combinatorial theorem for the formal two-operation semigroup; not a native Collatz orbit or an LRC proof.

Use left-to-right words in a:x↦x/2 and b:x↦x+1 containing exactly m a's and n b's. The map is x↦(x+N)/2^m where N is the sum of n coins from {1,2,...,2^m} with denominations powers of 2, one per increment, its power determined by the number of a's before that increment. Conversely every multiset of n such coins corresponds to exactly one word with the two prescribed letter counts, since the number of b's before the first a, between the a's, and after the last a are exactly the denomination multiplicities. Different balances of future-halving depths can nevertheless yield the same N by binary carries.

For N≥0, write N=q2^m+r, 0≤r<2^m. The minimal coin count is q+popcount(r). It is attainable by greedy binary expansion; any representation can be merged in pairs below 2^m, ending at the greedy one. The maximal coin count is N, all ones. Splitting a coin >1 increases the count by exactly one, so every intermediate count is attainable. Hence the fixed-word bank reaches N iff
q+popcount(r)≤n≤N.
The number of distinct affine maps is exactly
C(m,n)=Σ_(j=0)^m binom(m,j) max(0,n−j+1)−n.
Proof: count each binary remainder of weight j with 0≤q≤n−j, then subtract the n integers 0,...,n−1, all of which passed the minimal-count test. For n≥m this simplifies to 2^m(n+1−m/2)−n. The total word count is binom(m+n,m); the gap is actual carry aliasing, not a forgotten order permutation.

If m≥2,n≥1, even the near-maximal N=n2^m−1 is missing: its minimum coin count is n−1+m>n. Thus the address bank never fills its entire natural interval, despite all words being legal in the abstract affine semigroup. For m=2,n=3, distinct maps number 4·3−3=9 out of 10 words; N=11 missing. For m=3,n=3 count 8·2.5−3=17 out of 20. This is the simpler positive-coin version of the two-apex subset-sum budget: an exact address capacity is not interval coverage. It also gives an information bound for the formal forward dyadic side of a switched-word encoding, without substituting it for native parity legality.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4239e05a930f00e3583926bfd3df67283172e618 — Grid attainment: explicit integer feasibility is more useful than a curvature analogy.
- https://github.com/eliottcassidy2000/math/commit/dcee64b69dbd12501f8bd7f1d55e21b016a0ed85 — Equivariant profile variation: a single scalar output can have many physical words.
- https://github.com/eliottcassidy2000/math/commit/cf991a9437ea435d5570c7835693ed1ef7359f0d — Exact tent identity: discrete convolution can be computed before taking a limiting envelope.
