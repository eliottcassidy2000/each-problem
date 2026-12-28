# Joint 3/8 clock: unimodular reduction and literal prime-wheel constraints

This is a formal arithmetic/topological model, not an empirical account of stages or an application of Bott periodicity.

## The 24-phase joint circle on a torus is primitive
Let t in R/24Z and take phases x=t/8, y=t/3 modulo 1. The integer coordinate transformation
(x,y) → (3x−y, 8x−3y)
has determinant −1, hence gives an automorphism of R²/Z². Along the stated trajectory it sends the two phases exactly to (t/24,0). Thus the trajectory is a primitive embedded circle, and a single torus character recovers the entire joint continuous phase; it is not a two-dimensional dynamical orbit merely because there are two clocks. The full torus remains genuinely two-dimensional if independent phases or offsets are permitted.

For any integers a,b, evaluating ax+by on this curve gives (3a+8b)t/24 modulo 1. On the 24 integer-times the image has size 24/gcd(24,3a+8b), and fibers have that gcd as their cardinality. Exactly the characters with 3a+8b coprime to 24 identify the discrete joint phase. On the continuous circle a one-to-one character needs 3a+8b=±1. Among arbitrary offsets (x,y), no circle character identifies all torus points, because its kernel contains a circle. An unwrapped time coordinate still needs an additional winding count: every t+24j maps to the same two phases. Thus the quotient observer and actual historical time are different.

## The prime-wheel rule distinguishes literal gaps
For a fixed positive half-gap d and a positive integer center c, assume both endpoints c−d,c+d are primes >3. They must be odd, so c and d have opposite parity. If 3∤d, exactly one of the endpoints is divisible by 3 unless c≡0 mod3; therefore c≡0 mod3. If 3|d, both endpoints avoid 3 exactly when c≠0 mod3. These are necessary and sufficient exclusions modulo 2 and 3, not primality. The exceptional endpoint 3 must be handled separately.

In particular twin-prime midpoint d=1 is an even multiple of 3, except c=4 for (3,5). The pair (7,11) instead has midpoint 9 and half-gap 2; it is not a twin-prime pair. A three-prime arithmetic progression of step coprime to 3 must contain the prime 3, because its three residue classes are all distinct; in any all-primes progression above 3, the step is divisible by 6. This isolates the actual 2/3 wheel obstruction, without declaring the isolated integers 2,4,8 a terminal stage rule.

A weighted clock on ranks can vary angular lengths without changing the previous primitive-circle statement. For example unequal positive sector widths summing to one define an orientation-preserving piecewise linear circle reparameterization, with the same cut and cyclic order. Metric lengths and rank density therefore need separate choices. None of these claims proves twin-prime infinitude, a prime-gap cutoff, or an empirical hierarchy.
