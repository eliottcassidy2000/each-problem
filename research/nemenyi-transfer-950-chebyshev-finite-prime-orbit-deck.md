# Dyadic Lucas chain: complete finite prime clock

[Source S90by](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), the recurrence B↦B²−2 underlying dyadic Lucas factors. This does not repeat the prime-cut theorem: it classifies all finite-field seeds.

For odd prime p, put N_−=p−1=2^a u and N_+=p+1=2^b v, u,v odd. Every x in F_p is z+z^(-1) where z is in F_p^× or in the norm-one subgroup of F_(p²)^×, with inversion the sole ambiguity. Their images meet only at x=±2. The map f(x)=x²−2 corresponds to squaring z. Preperiod is exactly v2(ord(z)): before the odd-order stage the order strictly decreases and no return is possible, after it squaring permutes.

**Whole preperiod histogram.** Number of points at preperiod 0 and at preperiod 1 are both (u+v)/2. At preperiod t≥2 the count is 2^(t−2)(u 1_(t≤a)+v 1_(t≤b)). Proof count in each cyclic group the elements with exact 2-part 2^t and divide inversion pairs by two, keeping z=±1 separately; remove the duplicate +2 at t0 and −2 at t1. This closes the full tail distribution.

**Whole cycle histogram.** The number fixed by f^j, j≥1, is
 (gcd(2^j−1,N_−)+gcd(2^j+1,N_−)+gcd(2^j−1,N_+)+gcd(2^j+1,N_+))/2−1.
Indeed fixed points have z^(2^j)=z or z^(-1); the two solution subgroups in either torus meet only at 1 since both exponents odd and gcd 1. Divide inversion orbits and subtract the one duplicate fixed x=2. Exact period j count is the Möbius inversion of the fixed counts, divided by j for cycle number. Individual z of odd order d returns at least j with 2^j≡±1 mod d. A positive prime-residue Lucas ladder therefore enters a fully explicit finite clock even though its integer values can grow without bound.

Replay: 623 exact comparisons (preperiod histogram and j=1..10 fixed counts over every odd prime through 199). No finite clock law proves exact-five Fermat primes or global Collatz convergence; it does show precisely which odd-order spectral residue is lost by retaining only the dyadic tail. The finite orbit dictionary complements the peer's prime phase and quadratic field registers.