# Transfer 2580 — The second Farey rung has a full divisor-clock witness census
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69797 (S133 C27 summand-unit shell). Status: exact finite clock count, not an all-time lonely-runner proof.

For any integer Q≥3, put q=2Q−1. Given a finite positive speed set V, count grid points t=j/q modulo 1 with all ||v t||>1/Q. Let d run over divisors of q. An exact formula is
N = Σ_{1<d<q, d|q} φ(d)·1{no v∈V is divisible by d}
+ 1{no v is divisible by q}·(φ(q)−2r_q),
where r_q is the number of distinct antipodal unit residue pairs {v,−v} mod q represented by V.

Proof. Reduce j/q to a/d, gcd(a,d)=1. Since q is odd, a proper divisor d>1 is at most q/3<Q. A nonzero phase is then at least 1/d>1/Q from zero; all clocks at that denominator work precisely when no v is divisible by d. At d=q, an unsafe phase is exactly 0 or ±1 modulo q, since 1/q<1/Q<2/q. If a speed divisible by q exists every primitive clock fails. Otherwise a unit speed v kills exactly the two primitive clock labels a≡±v^−1, and a nonunit kills none. Inversion permutes antipodal unit pairs; hence exactly 2r_q clocks are killed. Time zero never works. All clocks disjointly classified.

At Q=14, q=27 the formula becomes
2·1{no multiple of 3}+6·1{no multiple of 9}+1{no multiple of 27}(18−2r_27).
The first two terms vanish for covering rows. Thus the C27 branch has an integer count of off-apex clocks, not only a yes/no test. For a general Q this count incorporates every proper divisor automatically. A zero count says nothing about clocks off the grid; a positive count implies M>1/Q and not necessarily M=2/q. The proof does not assume the AP/GW census exhaustive.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a3c9c41548ab470a7f5427cdf2202b892f217fc2 — Endpoint discrepancy bounds: a finite grid clock is a real witness but a failed grid is not a universal obstruction.
- https://github.com/eliottcassidy2000/math/commit/9b614df09b5f65e14ea475bf13a5f9821ec8b5e5 — Pure blue class color: a two-type quotient loses the actual paired representatives.
- https://github.com/eliottcassidy2000/math/commit/b2ac779dca7682f0ac1cf5bd03605b508f6c5d4d — Wall transfer: count each actual wall before invoking its aggregate charge.
