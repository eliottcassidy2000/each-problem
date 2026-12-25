# Quantitative dyadic-frequency detector for a hypothetical Collatz component

Based on [seed-damped dyadic address detector](https://github.com/eliottcassidy2000/each-problem/commit/e76eb3a3a14b960f4ebc48848c9223eda8ae692f) and [named odd-address mark](https://github.com/eliottcassidy2000/each-problem/commit/aab90501369bcd45d452ee78e74548eca31d7a0b). This is a quantitative necessary detector, not evidence that an exceptional component exists.

**Theorem.** Fix eta>0 and let x be the least positive odd member of any hypothetical nontrivial component not reaching 1. Use the absolutely summable seed weights u^{-1-eta}. For every block of 2N-1 consecutive integer dyadic frequencies, one limit norm of the damped difference is at least (1-3^{-1-eta})x^{-1-eta}/2, provided N>=K_eta x, with explicit finite K_eta below. No estimates from the undamped inverse-mass problem are needed. Unlike a generic analytic nonzero-frequency criterion, this gives a deterministic block length linear in the least exceptional address.

Use the source's equivalence classes of eventually coalescing odd starts (same-time levels for escaping components and lap phases for cyclic components). Pick the class Q containing Sx, with S the accelerated odd Collatz map. On the circle its signed measure is
 mu = sum_{Su in Q} u^{-1-eta} delta_{log2(3u)} - sum_{v in Q} v^{-1-eta} delta_{log2 v}.
Here all u,v>=x. Distinct positive odd addresses are distinct modulo 1 after log2. The atom at a=3x has absolute mass at least (1-3^{-1-eta})x^{-1-eta}=(3^{1+eta}-1)a^{-1-eta}. Every other odd address n has coefficient bounded in absolute value by (3^{1+eta}+1)n^{-1-eta}; all n>=x.

For integer N>=1 write
 F_N(theta)=|N^{-1} sum_{r=0}^{N-1} exp(2 pi i r theta)|^2.
It is nonnegative, equals 1 at zero, and satisfies F_N(theta)<=min(1,1/(4N^2||theta||^2)).
Partition n>=x into dyadic shells by the unique integer j for which n/c lies in [2^{-1/2},2^{1/2}), c=a2^j. Here j>=-2 (since n/a>=1/3); on the shell ||log2(n/a)||=|log2(n/c)| >= |n-c|/(2c), by the mean value theorem. For n!=a and odd n, |n-c|>=1/4: when j>=0 the center is an integer and only the excluded a could equal an odd center; for j=-1,-2 the center has denominator at most four. In each distance band [m/4,(m+1)/4), m>=1, there are at most two integers n. Therefore for a shell,
 sum_{n!=a} F_N(log2(n/a)) <= 2 sum_{m>=1} min(1,(4c/(Nm))^2) <= 16c/N.
The last bound compares the decreasing summand to its integral from zero to infinity; the integral is twice its scale. Also n^{-1-eta} <= 2^{1+eta}c^{-1-eta}. Thus the absolute leakage from every other atom is at most
 (C_eta/N) a^{-eta},   C_eta=16(3^{1+eta}+1)2^{1+eta}4^eta/(1-2^{-eta}).
The geometric sum over all j>=-2 converges, so no address truncation or frequency-dependent tail is hidden.

To read the target on a block centered at an arbitrary integer k0, multiply each Fourier coefficient at k0+r by exp(-2 pi i(k0+r)log2 a) (using the matching Fourier sign convention) and weight it by (N-|r|)/N^2 for |r|<N. These weights sum to one. The target atom contributes its exact coefficient; every other atom contributes a unit phase times the Fejer leakage just bounded. Choose
 N>=K_eta x, K_eta=6 C_eta/(3^{1+eta}-1).
Then leakage is at most half the target coefficient. By the triangle inequality at least one coefficient in the block is at least half the target mass in modulus. The source theorem identifies each such class coefficient with one coordinate of the limiting moving-site difference, hence bounds every l^p limit norm from below for that frequency. This proves the theorem.

The key is that high odd addresses close to the marked logarithmic point are more numerous in proportion to the dyadic scale, but their damped total contribution decays like 2^{-j eta}. For small eta the constant grows, as expected, and the block cannot be bounded independently of x by this argument. If all positive starts converge, all the limits are zero; no procedure to certify the zero case is implied.

Exact elementary checks: the distance-band bound uses only integer spacing four times each shell's fractional center and the standard Fejer formula; the infinite estimate is analytic, not a finite trajectory simulation.
