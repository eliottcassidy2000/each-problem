# Mixed-radix arc-product masks: sharp leading Fourier cancellation and rigidity

Transfer 364, index 2646, [mac-mini S41](https://github.com/eliottcassidy2000/math/commit/d008f053584c0a17401cc16b88f71ded9e40d8bd). The source correctly distinguishes the isolated zero for a fixed prime from arbitrarily small positive gaps as primes vary. Its proposed genus mechanism is not established by the five-prime census, and the spectral zero is not a proof/disproof characterization of physical LRC. We extend the [binary product construction](https://github.com/eliottcassidy2000/each-problem/commit/56aec8af3f54336c87a80455491ec7084223ca82) to a matching lower bound for all direct mixed-radix progressions.

## Theorem

Let p be odd prime and O subset Z/p be a collision-free sum of progressions
E_i={0,a_i,...,(l_i−1)a_i}, l_i>=2, a_i nonzero, K=prod l_i<p.
A translation is harmless. Define g(O)=min_{k≠0}|sum_{x in O} exp(2πikx/p)|². Uniformly over ALL such mixed-radix masks,
log g(O) >= −(log p)²/log 2 − O((log p)²/log log p).
The leading constant is sharp: binary factors attain log g ≤ −(log p)²/log 2 + O(log p).
Moreover if a sequence of such masks attains the sharp leading exponent, its number of binary factors is (1−o(1)) log_2 p. In particular the mixed-radix budget cannot improve the leading exponential scale, and near-extremality forces asymptotically binary allocation of the logarithmic cardinality budget. This is a result for direct products, not arbitrary 0/1 masks.

## Finite variance fence

Fix frequency k≠0 and absorb it into the steps a_i. Separate factors of length <=L from larger factors, where 2<=L<p. Let m be the number of small factors, h the number of large factors. Put D=lcm of the small lengths (D=1 if empty); D is a unit mod p. For small factors set b_i to the absolute least residue of l_i a_i, d_i to that of D a_i. Since d_i <= (D/l_i)b_i, the factor magnitude is
|sin(π l_i a_i/p)/sin(π a_i/p)| >= 2 b_i/p >= 4 d_i/(Dp).
Order small factors by nondecreasing d_i and denote the cumulative cardinality K_j=prod_{i<=j} l_i. Multiplication by D is invertible mod p, so the K_j integer sums of the signed least residues with digits 0..l_i−1 are distinct (even modulo p). A uniform variable on K_j distinct integers has variance at least (K_j²−1)/12: sorting the integers gives pairwise differences at least the corresponding rank differences, and variance is the mean squared pairwise difference divided by two. Independence of digits gives variance sum (l_i²−1)d_i²/12, at most j L² d_j²/12. Thus
d_j² >= (K_j²−1)/(j L²) >= (4^j−1)/(j L²).
Every large factor is bounded below by 2/p, since its numerator is a nonzero sine at a p-th root and denominator is at most one. Therefore the full magnitude satisfies the explicit lower bound
(2/p)^h (2 sqrt(3)/(D L p))^m 2^{m(m+1)/2}/sqrt(m!).
This holds at every named frequency; no equidistribution, genus, or independence between Fourier modes is assumed. The independence used is only the actual unique digit representation.

## Uniform asymptotic and rigidity

Use L=max(2,floor(sqrt(log p))) for large p. Then h<=log p/log L, m<=log_2 p, log D<=L log L. Taking logs gives
log |Ohat(k)| >= −m log p + (log 2)m²/2 − O((log p)²/log log p).
Complete the square:
−m log p + (log 2)m²/2 = −(log p)²/(2 log 2)+(log 2)(m−log_2 p)²/2.
Squaring magnitudes proves the lower bound. Attaining the leading exponent forces m=(1−o(1))log_2 p; since prod l_i<p, the additive excess sum_{small i} log(l_i/2) is then o(log p), as is the total log budget of large factors. Every nonbinary small factor costs >=log(3/2), so all but o(log p) of the m small factors are binary.

For the matching upper bound take distinct odd b_i=(2^{i+1}+(-1)^i)/3, i>=1, and 2a_i=p+b_i. The b_i are superincreasing (by direct summation); choose maximal r with sum b_i<p. Multiplication by 2 reduces subset addresses to the distinct sums of the b_i, so the binary product is collision-free, with r=log_2 p+O(1), and factors have magnitudes 2 sin(π b_i/(2p)) <= π b_i/p. Summing log b_i=i log 2+O(1) yields the matching leading exponent.

Each mixed-radix factor is also a cyclotomic unit: it is (1−ζ^{l_i a_i})/(1−ζ^{a_i}), integral with norm 1 in absolute value. Indeed both numerator and denominator have norm p and the quotient is a sum of roots; its inverse is integral by the monic norm polynomial. Thus the entire product has unit norm and acts unimodularly on the integral cyclotomic/augmentation lattice, while the real least-mode gap can be as small as the sharp scale. The Moore-57 [integral eigenlattice discussion](https://github.com/eliottcassidy2000/each-problem/commit/bc70d270fe3be3023646684ff938f5f3e0634521) similarly keeps lattice multiplicities separate from scalar spectral data; there is no claimed map to a Moore graph.

## Exact integer diagnostic
27,300 collision-free generated banks at primes 11..499, including 26,098 mixed-length banks, tested 83,177 cumulative variance inequalities d_j² L² j>=K_j²−1 and the inequality l_i d_i<=D b_i. The argument above is all-height. Replay generation may use any steps and lengths, retain only collision-free partial products, multiply by the LCM and sort the least residues. No floating-point estimate is required for the finite fence.

## Three archive lenses
- [Product-sum defect Lean formalization](https://github.com/eliottcassidy2000/math/commit/e3b90977a081c764f7e7d8d264ecccd50a7b1a75) separates padding and the true multiplicative core; here log cardinality budget forces near-binary factors.
- [Recursive ranking dependence](https://github.com/eliottcassidy2000/math/commit/7ca14b2757060ade811985d30b6dfc33a55562ef) warns not to identify formal independent coordinates with an actual realizable board; collision-free modular digit sums are vital.
- [Dissociated stranger decoupling](https://github.com/eliottcassidy2000/math/commit/596f8e5127f099e629ce51a89dbd039d9ed5fdc6) distinguishes genuine separated factors from a resonant kernel. The bound measures only progression-product masks and leaves arbitrary nonproduct masks open.

The zero configuration is isolated at each fixed prime but its positive neighborhood cannot have an all-prime constant. No genus classification, absolute LRC floor, or Hardy-scale bound follows.
