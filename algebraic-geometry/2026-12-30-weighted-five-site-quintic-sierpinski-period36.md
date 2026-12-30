# A weighted Fermat–Weber quintic and the exact period-36 Sierpiński cover boundary

## Weighted extension: a genuine degree-five minimizer

Tang–Li's [five-site theorem](https://github.com/Asctoneriko/fermat-weber-five-sites) is for equal weights. With positive integer weights, reflection symmetry survives but the degree spectrum changes. Give (-1,0) weight 6, each of (0,±1) weight 4, and each of (8,±2) weight 1. The weighted sum of distances is coercive and strictly convex: equality along a nontrivial segment for every distance term would put all sites on its line. Reflection and uniqueness put the minimizer on the x-axis. For x>-1 its derivative is
`6 + 8x/sqrt(x²+1) + 2(x−8)/sqrt((x−8)²+4)`.
Its right limit at -1 is negative because 8/√2 > 11/2 and 18/√85 > 1/2. Its value at zero is positive. Thus the unique minimizer lies in (-1,0) and satisfies this signed equation.

Set U=x²+1 and V=(x−8)²+4. Squaring twice gives
`(36UV − 64x²V − 4(x−8)²U)² − 1024x²(x−8)²UV = 0`.
Expansion is 256 times `f=192x⁵−3867x⁴+25728x³−52826x²−8768x+18769`. The drop from degree eight is a signed infinity cancellation: one conjugate of the derivative has constant term 6−8+2=0 and its x⁻² term also vanishes since 8·1²=2·2²; distinct centers leave an x⁻³ term.

Over F_11, f has ascending coefficient vector (3,10,7,10,5,5). The remainder of x^121−x is (3,0,4,8,2); the successive nonzero Euclidean remainders are (9,8,4,5), (6,2,8), (9,7), (7). This excludes every factor of degrees one and two, which excludes any reducible quintic. The minimum therefore has degree *exactly five*. It is not an equal-weight counterexample or a claim about the complete weighted spectrum.

## Exact Sierpiński cover boundary at period 36

Selfridge's rows (prime, residue, period) for k=78557 are (3,0,2), (5,1,4), (7,1,3), (13,11,12), (19,15,18), (37,27,36), (73,3,9). Direct modular exponentiation checks divisibility and coverage of all 36 classes. These primes are all smaller than 2k+1, so all positive-exponent terms are composite.

Moreover, a prime whose order of 2 divides 36 must divide 2^36−1 = 3³·5·7·13·19·37·73·109. Checking the entire pool, including 109, gives precisely these uncovered residues:
- 21181: 8,20,32
- 22699: 10
- 24737: 7,19,31
- 55459: 10,22
- 67607: 23,27,35

Replay: for each k and each 0≤r<36 retain r exactly when all eight primes satisfy (k*pow(2,r,p)+1)%p != 0. A row with period dividing 36 requires ord_p(2) dividing 36 if it divides every term in an exponent class. Therefore even the full order-36 prime pool cannot cover any of these five multipliers. This is an exclusion of one *type of covering proof*, not a prime witness. [PrimeGrid's five witness obligations](https://www.primegrid.com/forum_thread.php?id=10202&nowrap=true) remain.

## Connections and scope

- [Repunit quartet](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/prime_quartet_27_41_marked_1009_repunit_20261208.md): index the sieve by actual order and residue, not by modulus alone.
- [Catalan norm slice](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/littlewood_seam_64_tilings_catalan_cubic_paley_4_27_20261212.md): the weighted cancellation is likewise a literal parameter slice, not an invariant of the generic norm.
- [Ramified Frobenius card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/ramified-frobenius/archive-notes.md): finite residue data cannot detect additional structure by itself. For the [linked PGL2 repository](https://github.com/TPColor/categorical-local-langlands-conjecture), the README explicitly scopes Lean to computations. A comparison with [the conditional categorical Langlands program](https://arxiv.org/abs/2606.00983) must match coefficients, spectral support and compatibility functors before claiming a contradiction or transfer. This is a check to perform, not a verified counterexample.
