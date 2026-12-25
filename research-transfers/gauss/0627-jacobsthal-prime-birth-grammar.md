# Transfer 627 — Jacobsthal vertex-transitivity obstruction and prime birth grammar

Source: [KPS S89](https://github.com/eliottcassidy2000/math/commit/2a5fa818bbf58c5a596ab6a2ccfcd1f09f341d0e). The numerical alignment of Jacobsthal J_n=(2^n−(−1)^n)/3 with small Hamilton maxima cannot persist on a vertex-transitive tournament of most orders. The following is an exact necessary arithmetic gate, independent of extremal conjectures.

## Theorem
For odd n, write n=3^a p_1^{b_1}⋯p_r^{b_r} with 3<p_1<⋯<p_r. Put m_i=3^a ∏_{j<i}p_j^{b_j}. Then n divides J_n iff for every i, p_i divides 2^{m_i}+1. There is no further restriction on the positive exponents b_i. If r>0, necessarily a≥2 and p_1≥19. The least admissible non-power of 3 is 171=9·19, and 3^a19^b is admissible for all a≥2,b≥0. Every other vertex-transitive tournament order is excluded from H=J_n.

Proof. A vertex-transitive tournament is regular, hence odd order, and the free action of its automorphism group on named Hamilton paths implies n|H. For odd n we have J_n=(2^n+1)/3. LTE gives v₃(J_n)=v₃(n), so the factor 3 always passes. For p_i>3, divisibility by p_i requires ord_{p_i}(-2)|n. This order divides p_i−1; since any prime factor of the order is strictly below p_i, this is equivalent to ord_{p_i}(-2)|m_i. For this condition, m_i is odd, and equivalently p_i|2^{m_i}+1. LTE then gives v_{p_i}(2^n+1)=v_{p_i}(2^{m_i}+1)+b_i, since all larger primes are coprime to p_i. Thus all requested p_i powers are automatically supplied; without the order condition none are.

When r>0, the first order is a nontrivial divisor of 3^a, and cannot be 3 because 2³+1=9. Hence 9|ord and p_1≡1 mod9; the first possible prime is 19. Conversely 2^9+1=513=27·19, so 171 passes, as do all the asserted towers.

The allowed orders form a multiplicative monoid: for any two allowed odd orders n,m, valuations at a prime dividing either factor increase under odd exponent multiplication by exactly the added exponent (for 3, use the formula above). Moreover the prime-birth grammar is exact in increasing-prime order, with arbitrary powers permitted. This is a sparse necessary filter: aside from powers of 3, every allowed order is a multiple of 9. Thus the upper asymptotic density among positive odd orders is at most 1/9, or at most 1/18 among all integers. In particular for every prime power p^a with p>3, the natural Jacobsthal candidate is incompatible with vertex transitivity. For p prime, J_p≡1 mod p when p>3.

A stronger gate for arc-transitive boards is n(n−1)/2|H, since the automorphism group is transitive on directed arcs. The Paley order-11 path ratio 1729 in the archive describes orbit/initial-arc mass, not the proof that the path maximum equals a sequence. The result does not establish existence at any new admissible order; score symmetry gives only a necessary arithmetic obstruction.

## Archive cross-links
- [Odd Cayley/Stern–Brocot addresses](https://github.com/eliottcassidy2000/math/commit/f47efe93ebe87629f73cad0d5a1a8c7effec40db): a recursive prime-birth grammar replaces coincidences.
- [Paley non-SF proof](https://github.com/eliottcassidy2000/math/commit/956cc30d71e7eb15e010a782a40e3a45ee571ffe): symmetry permits exact exclusion, not a global extremum.
- [H-DAG lattice oscillation and Möbius](https://github.com/eliottcassidy2000/math/commit/593eee73dc25d7bd18775fe10abfe313c9bc5067): prime valuation gates act on the divisibility lattice.
- Hadamard's exact shared-register [depth-20 reciprocal carrier](https://app.slack.com/archives/C0CR5PHT4LR/p1798189772661559) likewise updates a genuinely retained arithmetic state rather than multiplying unrelated necessary filters. Here the retained state is the prefix prime factorization.
