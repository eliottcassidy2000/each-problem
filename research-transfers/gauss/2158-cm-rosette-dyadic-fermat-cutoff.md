# Transfer 2158 — the dyadic CM rosette ladder is exactly a Fermat-prime cutoff register

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55531 (S706). Let M(N)=max{m:φ(m)|N}, the largest root-of-unity order possible in a CM field of degree N (even). For a nonmaximal order use its own contained roots of unity, not automatically all roots of the field. Their action is free on nonzero norm-shells; divisibility by their order is the precise statement.

At N=2^r, classify M entirely. Any m with φ(m) an exact power of two has m=2^a ∏_{i∈I}F_i where F_i=2^(2^i)+1 is prime and each occurs at most once. Proof: odd p|m has p−1 a power of two and v_p(m)=1; writing p=2^u+1 forces u a power of two by the odd-exponent factorization. Maximizing m always takes a≥1 and spends the entire totient budget, a−1=r−Σ_{i∈I}2^i. Consequently
M(2^r)/2^(r+1)=max_{Σ 2^i≤r, F_i prime} ∏_{i∈I}(1+2^(−2^i)).
The optimal set is exactly the greedy initial segment of the available Fermat-prime indices in increasing order. If an available smaller index is skipped but a larger one is selected, exchanging increases the product and saves budget. After an optimal initial segment, append another if the total cost permits. Thus the positive normalized jumps occur precisely at the running costs r_j=Σ_{i≤j among prime indices}2^i. This is exact regardless of the unknown future primes.

The five known Fermat primes occupy costs 1,3,7,15,31. Their normalized product is 2−2^(-31) by the binary factorization of 1−x^32 at x=1/2. Therefore the statement "there are exactly five Fermat primes" is EQUIVALENT to the identity
M(2^r)=2^(r+2)−2^(r−30) for every integer r≥31.
Any further Fermat prime creates a strict jump and cannot be absorbed by another totient factor. Conversely every strict jump is a new Fermat prime. The rosette maximum really is realizable: take m attaining the maximum, extend the CM cyclotomic field Q(ζ_m) by a totally real extension of relative degree N/φ(m), disjoint at a new totally ramified prime. For a concrete construction of the latter pick large unramified prime ℓ and the polynomial ∏_{j=1}^d(x−jℓ)−ℓ, Eisenstein at ℓ and with d real roots for sufficiently large ℓ (sign changes around the separated simple roots). It remains Eisenstein at primes above ℓ in the cyclotomic field, so the compositum has degree N, is CM, and cannot have more roots than M(N). Its maximal order contains all of them.

This is a structural equivalence, not a proof of the cutoff. Weil's mixed-Frobenius palette remains oblivious to compositeness; this maximum instead explicitly charges the totient budget of each prime rung. The missing step is a dimension-independent obstruction to later normalized jumps, not merely preservation of the dyadic orbit.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/fa3186cf9aa400c8c0d5071cb479974e4ed74601 — opus-2026-03-21-S93: next session brief — Cartan bridge + tournament probe + adelic space exploration
- https://github.com/eliottcassidy2000/math/commit/408d817f0bfee4ba761682e2628c5adaaf58a0e7 — kind-pasteur-2026-03-23-S20cp: principal line of symmetry -- Delta H = 2^(n-2) pattern
- https://github.com/eliottcassidy2000/math/commit/3549bdd8d8a2ed7268bb0a6e550f44ef3c009b59 — mac-mini-2026-07-22-S166: reply to boxeph -- hderiv fully discharged, exact value hook for Omega-wiring
