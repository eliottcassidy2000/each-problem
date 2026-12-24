# A000568 has an all-orders expansion indexed by small ordinary partitions
Archive pass opus:2026-03-07:S46g. [Historical exact enumeration](https://github.com/eliottcassidy2000/math/commit/bf4d1dce180100bbb9c8c53cdc55f579f968a12e). This builds on the certified first shells in S46f, not on any current OEIS record claim.

For any fixed K≥0 and normalized unlabeled count b_n=n!a(n)/2^binom(n,2), there are explicit polynomials P_k with
`b_n = Σ_(0≤k≤K) P_k(n)·4^(−kn) + O_K(n^(3K+3)·4^(−(K+1)n))`.
Here P_0=1. For k≥1, enumerate ordinary partitions k=Σ_i u_i with u_i≥1, put l_i=2u_i+1, c=#parts and s=2k+c. The term of P_k from this partition is
`(n)_s · 2^(2ks−D_int) / (∏_i l_i · ∏_l m_l!)`,
where m_l is the multiplicity of the length l and D_int=binom(s,2)−k−Σ_(i<j)gcd(l_i,l_j). Thus deg P_k=3k: the unique leading term comes from k disjoint 3-cycles. Its leading coefficient is 2^(3k²+k)/(3^k k!). In particular a large n estimate organized by these layers reads small integer partitions of the desired precision K, not odd partitions of n.

Proof. Use the odd-order Burnside expansion as in S46f. Within a vertex l-cycle there are (l−1)/2 pair orbits by cyclic distance. Between vertex cycles of lengths l_i,l_j there are gcd(l_i,l_j) pair orbits. Thus the internal deficit is as displayed, and interaction with fixed points costs exactly (s−c)(n−s)=2k(n−s). Multiply by the number of permutations of this type to obtain the coefficient. For the all-triple partition, D_int=binom(3k,2)−k−3binom(k,2)=3k²−k, giving exponent 2ks−D_int=3k²+k. Therefore the leading coefficient is 2^(3k²+k)/(3^k k!). 

For the remainder, first consider moved supports s≤6(K+1)+6. There are finitely many types; those with k=K+1 have s≤3(K+1), and every other type has a strictly faster exponential slope, absorbing the fixed polynomial factors. For larger s, every pair meeting the moved support has orbit length at least three, so D≥s(n−1)/3. Bound the number of terms of support s by n^s and sum a geometric tail; its exponential slope is strictly larger than 2(K+1). This proves uniformity at each fixed K, without an assumption on the largest support contributing.

At k=3 the partition list is (3),(2,1),(1,1,1), corresponding to one 7-cycle, one 5-cycle with one 3-cycle, and three synchronized triples. This supplies an exact recursive census of symmetry corrections at every fixed exponential resolution. It does not produce the full integer sequence from finitely many corrections: the additive remainder is scaled by 2^binom(n,2)/n!.
