# A sink extension reads every truncated all-ones port order

For the [rank-one substitution law](https://github.com/eliottcassidy2000/each-problem/commit/62a2027f5094aa59c7fe83893a189707808b1db4), let M be an even nonsingular integral alternating tournament matrix and e the all-ones vector. Append a named all-losing sink, making the alternating matrix

    B = [ M   e ; -e^T   0 ].

At a prime p, write b_k(M)=log_p |ker(M modulo p^k)| and similarly for B. The truncated order p^u_k of [e] satisfies

    2u_k = k+b_k(M)−b_k(B).

Thus two towers of ordinary *principal deletion Pfaffians*, on the original board and the sink extension, determine every marked port rung without an inverse over the residue ring.

Proof: over R=Z/p^k the simultaneous paired normal form in the source gives the two-port relation Mx+et=0, s=e^T x. Legal t lie in p^u R and legal s in p^(k−u)R; for every legal pair (s,t) there are p^(b_k(M)−u) solutions x. The border imposes s=0 but leaves all legal t, of which there are p^(k−u). Multiplication gives the stated formula. This also works for a singular even alternating matrix if zero planes are treated as valuation infinity.

For either alternating matrix X let d_j(X) be the minimum p-valuation of its principal size-2j Pfaffians, d_0=0. The paired elementary exponents are d_j−d_(j−1) until the rank stops, with remaining exponents infinity. Indeed the coefficients of the jth divided exterior power of the alternating form are precisely those Pfaffians. A unimodular basis change transports their span of coefficients in both directions, so the generated ideal is invariant even at p=2. In paired normal form the minimum valuation is the sum of the j smallest plane exponents. In the nonsingular M case B has one free direction and the same number of planes. Thus if a_i and b_i are the paired exponents of M and B,

    u_k = Sum_i [min(a_i,k)−min(b_i,k)].

In particular, with n=2m, the full Pfaffian of M and the n-site deletion Pfaffians of B already give the terminal order exponent u_infty=d_m(M)−d_m(B). Smaller principal minors are the analogous reads for the truncated tower. One terminal order and the old Smith values alone do *not* determine the tower for a general port: in the model M=diag(p J_2,p^2 J_2), a unit port in the first plane gives u_1=1, whereas a port divisible by p exactly once in the second plane gives u_1=0; both have terminal order p. This is a model obstruction, not a claimed tournament realization of the contrast.

For the source's six-site example, at p=3 the old paired exponents are 0,0,2. The order-three port lives in a C9² group, hence u_1=0 and u_k=1 for k>=2. The sink extension must have paired exponents 0,0,1 plus its free direction; this gives an immediate Pfaffian-side check of the harmless but nonzero port.

Archive lenses: [all progression punctures](https://github.com/eliottcassidy2000/math/commit/b825236772bd528c83cea8c0fa4973aa45316a88) emphasizes the actual deleted chart; [TRAP determinant factors](https://github.com/eliottcassidy2000/math/commit/6e3ac8f6630914846d468973a347fc09cbb6993c) motivates the distinction between a top determinant and the lower registers; [Kummer sign-level replay](https://github.com/eliottcassidy2000/math/commit/15b5f16216c4bddb104b80ee92c3ef455274d638) keeps truncated behavior separate from terminal detection. This is a finite alternating-matrix identity, not a Selmer or Sha result.
