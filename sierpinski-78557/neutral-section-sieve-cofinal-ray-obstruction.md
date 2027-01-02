# Neutral-section periodic conductor sieve has a surviving divisibility ray for every finite bank

This is an obstruction to the finite termination step proposed in [Hadamard's general neutral-section sieve](https://app.slack.com/archives/C0CR5PHT4LR/p1798863380914289), not a criticism of its exact necessary conditions.

Let k>1 be odd, with k+1 having an odd prime divisor (all five unresolved candidates satisfy this). Fix any finite list of positive cores m. For each, put M=mT and g=gcd(m,T). Hadamard samples g exponents in every named residue a mod m using a centered b congruent to a mod g and a signed integer bank X_b= numerator of ((-k)2^b)^m-1. Define P_m as the lcm of m and the orders ord_p(2) of the odd primes dividing the finite bank X_b. X_b is nonzero since k is odd >1.

**Theorem:** every M divisible by L=lcm_m(m P_m) passes ALL of these fixed-core necessary tests, independently of how large the finite list is. More economically one need not factor X_b: choose for each centered anchor b just one odd prime divisor p_b of the signed V_b, where V_b=k2^b+1 for b>0, V_b=k+2^(-b) for b<0, V_0=k+1. Each V_b has an odd prime divisor (the nonzero b values are odd >1). Then take T a multiple of m and all ord_(p_b)(2), and L the lcm of m times these multipliers over the finite list.

Proof: If P_m|T, g=m, so b is the centered representative of a, u=0 modulo m/g=1, and the sampled exponents are exactly b+jT (0<=j<m). We have p_b|X_b, and its order divides T, so every sampled exponent is covered by the SAME p_b. In particular the reduced order divides M and the entire sampled coverage vector is full. The construction holds on a cofinal arithmetic ray of positive M, not merely at one small counterexample.

This also shows a finite adaptive decision tree whose next core is selected from the periodic observations cannot eliminate every M: follow the zero residue at each chosen P_m, then satisfy all the finitely many congruences by one common multiple. On this path all samples pass. More generally the intersection of the finite-test survivor closures always contains the zero conductor in the profinite completion; it is not a positive integer conductor.

Consequences:
- The exact neutral-section method provides conditional support/depth exclusions and may be profitably combined with the [anchored cyclotomic phase sieve](https://github.com/eliottcassidy2000/each-problem/commit/b0476528de40c3af1351c86ce522f55b6347ead4).
- No finite fixed-core collection, alone, can rule out every period for any of the five unresolved k, no matter how completely its prime factorizations are performed.
- A successful extension must get a global bound or use a genuinely conductor-dependent phase selection that escapes the cofinal-ray construction. This result does not construct a finite cover: different finite tests may use different guards, and unsampled exponents are completely uncontrolled.

If k+1 is a power of 2, the assumption fails and the neutral zero section does in fact obstruct a finite odd-prime cover; all exponents divisible by the full period yield odd terms but no candidate guard dividing k+1. This exceptional case is separate.
