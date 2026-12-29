# Split-digit CRT separator for growing sector endpoint banks

Extend the [exact sector maximum repair](https://github.com/eliottcassidy2000/each-problem/commit/464ca914e9f1dbbfbe2c2b65b2175b1022e0a702) from base bound 14 to arbitrary $B$. Each signed endpoint tent depends on $w$ modulo a divisor of $7e$ for some $1\le e\le B$. The period divides $P=7\operatorname{lcm}(1,\ldots,B)$. A uniform exact algorithm for the maximum, minimum and any fixed moment of the sum of these signed endpoint terms takes $\exp((1+o(1))\sqrt B)$ arithmetic operations if the number of terms is polynomial in $B$. It needs no Gaussian approximation.

## Condition on the right number of digits

Write $p^{a_p}$ for the prime-power part of $P$. Condition on the full residue at 7 and at all primes $p\le B^{1/3}$. For $B^{1/3}<p\le\sqrt B$ condition only on the first digit (the residue mod $p$). Leave primes above $\sqrt B$ unconditioned. Thus a fixed conditioning choice leaves independent fibers at each prime, including unconditioned *higher* digits at the middle-size primes.

Outside the fully conditioned primes, each endpoint divisor of $7e$ involves at most two distinct primes, since three above $B^{1/3}$ would have product exceeding $B$. If it uses two, each occurs with exponent one (the product with one squared would again exceed $B$), and at least one is $\le\sqrt B$. So after conditioning it depends on at most one free prime fiber. If it uses only one then any unconditioned higher digits belong to that same fiber. The denominator-level claim was replayed at all 61,424 pairs $2\le B\le350$, $1\le e\le B$.

Group the terms by this one free fiber, including the constant group. CRT makes all choices of the remaining fiber positions jointly attainable. The conditional maximum is the sum of group maxima, and likewise for minima. Store witnesses and assemble them by CRT. For any fixed moment order, multiply the truncated exponential-moment series of the independent fiber tables (or use binomial convolution on raw integer moments); this keeps exact rational weights and recovers the full average by summing over the conditioned choices.

The logarithm of the number of conditioning choices is at most
$$
\theta(\sqrt B)+O(B^{1/3}\log B)=(1+o(1))\sqrt B.
$$
The leading sum counts one digit per prime through $\sqrt B$. All extra digits at small primes cost at most $O(\log B)$ per prime; 7 adds at most another $O(\log B)$. Fiber sizes and term counts are polynomial in $B$ overhead. The asymptotic equality uses the prime number theorem for the universal period; a particular speed bank can have fewer primes. Fully conditioning the medium prime powers rather than splitting digits would cost $(2+o(1))\sqrt B$ in the universal period.

For this *universal denominator-level first-digit separator* there is a matching leading-cost obstruction: every pair $p,q\le\sqrt B$ can occur in $e=pq$. Making all such potential scopes contain at most one unconditioned prime requires conditioning at least one digit at all but one of these primes. This is not a lower bound on arbitrary exact algorithms or on the actual endpoint list of a particular sector. It also does not prove a Lonely Runner inequality.

Archive analogues: [canonical-family parity gate](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L25619-L25627) separates one low digit from the whole modulus; [strict-cover interface](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50184-L50192) keeps the exact boundary terms; [named edge-witness payload](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L71304-L71312) motivates retaining maximizing assignments rather than just their value.
