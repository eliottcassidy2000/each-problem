# Next bit in every odd A000568 cycle sector

Let n,k be odd, 3<=k<=n. For a partition of n into k odd parts a_i, write m_j multiplicities. The normalized Burnside weight is
2^((k-1)^2/2+sum_{i<j}(gcd(a_i,a_j)-1)) /(prod a_i prod m_j!).
Divide the sector by 2^B, B=(k-1)^2/2-v2(k!). Put O(m)=m!/2^v2(m!). The resulting odd 2-adic rational sum S satisfies:
* n=k: S=1/O(k).
* n>k: S=1/[O(k-1)(n-k+1)] + 2[k=3 mod4] (N_2+N_3) (mod4),
where N_t counts unordered t distinct odd integers >1, pairwise coprime, summing to n-k+t. Every denominator in the normalized expression is odd after removing its powers of two.

Proof. Let t be the number of parts >1. The valuation excess over B equals
v2(k!/(k-t)!)+sum_{i<j}(gcd(a_i,a_j)-1)-sum_{j>1}v2(m_j!).
For each repeated odd j>1, its contribution from equal-part pairs is at least 2 binom(m_j,2); this strictly exceeds v2(m_j!) for m_j>=2. Remaining cross gcd corrections are nonnegative and are zero precisely when distinct nonunit parts are pairwise coprime. Thus t=0 and t=1 give excess zero and the explicitly stated universal profile. For t>=2 the factorial interval includes k-1, even, so the excess is >=1. If t>=4 and k>=5 it also includes k-3, and the total is >=3. If t=2 or3 the interval has a single even number k-1, so excess one occurs exactly when k=3 mod4 and there are no repeated nonunit parts or noncoprime pairs. Such terms each equal 2 modulo4. For k=3,t=3 the same argument uses 3!, including k-1. This proves the formula for all arities. In fact the excess bound holds for every t, giving exact finite enumeration by t for any fixed number of additional bits. No rounding of rational denominators is involved.

Source connection: [S3 endpoint score parity](https://github.com/eliottcassidy2000/math/commit/4ce37597c0d038f4d66d74efd0921d7b50c2a5e0) isolates the necessary binary eligibility condition before an isomorphism check; here the analogous exact eligibility is the factorial interval and gcd register. [Burnside metagraph hierarchy](https://github.com/eliottcassidy2000/math/commit/0928b696d85d9fb1c3e0022fbb41482d34261213) supplies the orbit grouping; [condensation descent](https://github.com/eliottcassidy2000/math/commit/3a700f3de3e77b2139471d884b9eee22922f7d90) motivates removing trivial singleton blocks without discarding the nonunit interaction. These are scope-limited conceptual links, not equalities of tournament invariants.

For k=1 the sole contribution is 1/n. For k=3 the extra terms at the second bit involve both two nonunits plus 1 and three distinct nonunits; this unifies the old three-part correction. For k=5 the second bit is entirely the universal profile. This does not determine the entire A000568 sequence or prove Chan–Pak.