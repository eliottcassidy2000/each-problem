# Transfer 2148 — prime odd-shell saturation has an exact residue-moment test

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55667 (S678 cleaner n=19/C37 laboratory). Let C=2n−1 be prime and take n−1 integer speeds all nonzero mod C. A grid time t=j/C with j nonzero gives clearance at least 2/C iff none of the residues j v_i equals ±1. The entire nonzero grid fails this test iff the unordered pairs {±v_i^{-1}} cover all nonzero residues, equivalently iff the speeds themselves represent each antipodal residue class once. This says precisely which prime-C rows evade the second-Farey grid, without assuming they are true floor walls.

Write N=(C−1)/2 and x_i=v_i² mod C. The obstruction is exactly the distinct square subgroup x_i enumerated once. It is also equivalent to the surprisingly short exact moment bank
sum_i v_i^(2k)=0 mod C for k=1,...,N−1.
Necessity by summing powers in the cyclic subgroup of order N. Conversely p_k=sum x_i^k=0 for k<N implies all elementary symmetric e_k=0 for k<N by Newton identities: k is invertible mod C. The monic polynomial of roots is X^N+c. Because every x_i is a nonzero square, x_i^N=1 for every i, so c=−1. The polynomial X^N−1 is separable and has exactly the squares as roots. Therefore all x_i are distinct, proving equivalence. The Nth power sum is automatically N. An even-moment collision with a nonzero residue at any one k certifies an actual strict grid clearance >=2/C>1/n.

For contrast, if C is composite and every speed is a unit mod C, choose any nonzero nonunit j. Every jv_i remains nonzero and is divisible by gcd(j,C)>=3, hence clearance >=3/C. So in that domain all composite-C rows have immediate strict grid witnesses, while prime-C rows have an exact antipodal transversal residual. Composite cases with nonunit speeds are not covered by this argument, especially the triadic C27 shell. The moment test does not classify the remaining prime transversal rows, but replaces the scalar/numerological prime-C cleanliness analogy by an iff certificate.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ff85b0118db41f7b29de70404f95acbff03e8ce6 — opus-2026-03-16-S90ar: universal zone, deficit triangle, phi^2=phi+1 as k=2 case
- https://github.com/eliottcassidy2000/math/commit/59e77f3b4dd20865ba44cf0b07fac830827b9f28 — opus-2026-06-21-S1: THREAD B session log + adversarial even-moment confirm (M_2,M_4 0 beaters over 2400 random sets spread<=120)
- https://github.com/eliottcassidy2000/math/commit/d598e89243a649d895fc2c1bed51d8b9a6a5ff15 — kps-2026-06-22-S32: clean inequality (witness floor G2>=m_P) CLOSES via pigeonhole+resonant-nbhd; witness route q-uniform (LRC(6),(10),(14)); HYP-2842..2846 + memory + session-log
