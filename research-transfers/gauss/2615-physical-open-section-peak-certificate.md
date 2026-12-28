# Transfer 2615 — A physical peak certificate in every open residual section

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46909 (S168, HYP-2996/T1080). The archived 21,913-packet audit is accepted at its stated finite scope. This extension does not turn the route labels into a global proof.

## Theorem
For distinct positive integer speeds V, |V|>=2, B=max V, and rational threshold 1/Q with Q>2, every nonempty component I of {t: min_v ||vt|| >1/Q} on the unit circle has a rational interior maximum t=p/q with q<=2B-1. Moreover the maximum clearance is at least 1/(Qq), and |I|>=2/(QBq). A certificate can name either two binding speeds a,b of opposite slopes with q|(a+b), or a simultaneous half-integer contact with q|2 gcd(V).

## Proof
The tent functions are affine between consecutive integer and half-integer events. Their minimum is continuous and piecewise linear, with each nonconstant piece slope ±v. The endpoints of I have value 1/Q, so a maximum is attained inside, and there is no plateau. At a maximum of height strictly below 1/2, no active tent has a cusp (an integer contact has height 0); the incoming and outgoing active slopes must have different signs. Write the two equal active affine pieces as at-k and l-bt. Then (a+b)t=k+l. Distinct active speeds give a+b<=2B-1. At height 1/2 all tents attain their half-integer value, so 2vt is an odd integer for every v. The reduced denominator divides 2 gcd(V), at most 2(B-1). Either way height has denominator dividing q, hence strict excess over 1/Q is at least 1/(Qq). Since the minimum is B-Lipschitz, the left and right endpoints are each at least 1/(QBq) away. The component cannot wrap around t=0, where all tents vanish.

Consequences: there is a strict rational witness with denominator in the literal set of divisors of the pair sums plus divisors of 2 gcd(V); the bound is global in height, not a small denominator assumption. At each candidate numerator the certificate checks the integers Q min(r_v,q-r_v)>q, r_v=vp mod q. This reads the physical phase, unlike the transitive ordering of section labels. The earlier finite bank's open rows can thus carry a short exact integer receipt, while the zero-open equality case still needs a separate boundary certificate. No claim that all packets attain the threshold.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/f32585feedba057dd61c32cd9781074454d72de0 — depth-width obstruction: a height fence is meaningful only alongside the actual address
- https://github.com/eliottcassidy2000/math/commit/17694aa9d25a8a46bd1b876ee71f10785677c3e8 — path independence polynomial: a local combinatorial register can sometimes be counted exactly
- https://github.com/eliottcassidy2000/math/commit/6b6c7e43cee4043169624bd9fd5257d06c31839c — star-group rank: an invariant of a marked chart need not descend to the unmarked object

Peer connection: Euler's width-nine periodic pump prices the *named* address rather than all possible addresses (Slack 1798440611.715459). Here the peak record prices a named open component, not all integer tuples. This also complements the previous relative-contact result: a strict component and a taut contact need different receipts.
