# The spectrum detects nonlinear square-multiplier quotient symbols

Chronological transfer 487/5415, index 5132, Boxeph S119 (2026-10-30).
Source: [square quotient classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session119_odd_transport_classifications_20261030/characters/SQUARE_QUOTIENT_CLASSIFICATION.md).
Status: proved all eligible moduli. This separates the archived local-character family from its nonlinear enlargement even by the unlabelled spectrum; it does not classify arbitrary tournament isomorphisms or prove Chan–Pak.

## Statement

Let N=product p_j^{a_j}, every p_j distinct and 3 mod 4. In additive CRT coordinates on Z/N, a nonzero difference x has component orders p_j^{m_j} with 0<=m_j<=a_j, not all zero. For m_j>0 write x_j=p_j^{a_j-m_j}u_j with u_j a unit. A square-multiplier-invariant odd symbol sigma(x) is specified by a Boolean odd function F_m of the Legendre signs of those u_j. This is the existing classification, expressed in CRT coordinates (changing to the archived stratum coordinates can only multiply individual signs by fixed signs).

Write the normalized Walsh coefficients of F_m as c_{m,E} for odd-cardinality subsets E of its support: F_m(s)=sum_E c_{m,E} product_{j in E}s_j. Let d be the least nonnegative integer for which all 2^d c_{m,E} are integers. Then the ordinary unlabelled skew-adjacency spectrum determines d exactly.

In particular the tournament belongs to the local-character family iff d=0. Hence no nonlinear symbol in this entire family at any eligible N is cospectral with a local-character symbol. There are exactly 2^((product_j(1+2a_j)-1)/2-r) classes of symbols under affine relabeling, where r is the number of primes, since the scalar stabilizer is precisely the squares: the order-p_j stratum alone forces the jth Legendre sign of a stabilizing multiplier to be +1. This affine count is not asserted to equal the number of arbitrary graph isomorphism classes.

## Exact transform

Let g_j=sum_{u mod p_j, u!=0} chi_j(u) exp(2pi i u/p_j), so g_j^2=-p_j. Distinct primes make the square classes -p_j independent, so the products g_E form the usual rational basis of the multiquadratic field K=Q(g_1,...,g_r). Directly: any product of a nonempty subset has a prime dividing its square class to odd exponent. Thus rational coefficients in this basis are unique.

For an additive character of CRT address k_j, put v_j=v_{p_j}(k_j) capped at a_j, with v_j=a_j for k_j=0. If m_j>0 the local sums of the trivial and Legendre multiplicative characters over that stratum are

    R_j(v,m) = p^(m-1)(p-1) if v>=m,
               -p^(m-1)     if v=m-1,
                0           otherwise;
    L_j(k,m) = p^(m-1) chi_j(k/p^(m-1)) g_j if v=m-1,
                0 otherwise.
    R_j(v,0)=1.

These follow by grouping units by their residue modulo p and summing the geometric series over the remaining digits; the case v>=m of L has sum zero. The skew matrix is circulant in the CRT group, so its eigenvalue at k is sum_x sigma(x) exp(2pi i <k,x>), up to the common convention for the sign of the character. Substituting the Walsh expansion and local sums gives a coefficient of g_E equal to

    a_{v,E} product_{j in E} chi_j(k_j/p_j^v_j),

where a_{v,E}=0 unless v_j<a_j for every j in E, and otherwise

    a_{v,E} =
      (product_{j in E}p_j^v_j)
      sum_{m: m_j=v_j+1 for j in E} c_{m,E}
                              product_{j notin E} R_j(v_j,m_j).

Here m_j ranges from 0 through a_j outside E. Thus the full named eigenvalue coefficient bank is an integral tensor transform of the coefficient bank for each E. The j in E factors are diagonal, with odd diagonal entries after shifting the index. The other factor is the (a_j+1)-square matrix R_j(v,m). Modulo 2, its column zero is all ones; every column m>0 has only one nonzero entry, in row m-1; the last row has zero in every such column. Therefore R_j is invertible mod 2 and its determinant is odd.

Consequently the full tensor transform for each E and its inverse preserve the dyadic denominator depth. In more detail, if 2^d c is integral, so is 2^d a. If d>0 and 2^d c has an odd entry, reducing the integral vector modulo 2 and applying the invertible tensor matrix shows 2^d a has an odd entry too. Signs from the actual k don't change the depth. Every permitted v occurs in the character bank, so no coefficient is omitted. The largest depth among all a is exactly d. Merely knowing the multiset of eigenvalues still determines it because every individual eigenvalue has unique rational coefficients in the fixed basis g_E; the order of eigenvalues is irrelevant. The signs chosen for the square roots also do not change the denominator depths.

Finally Parseval for a sign-valued F gives sum_E c_{m,E}^2=1. All coefficients are integers iff one is +1 or -1 and the others zero, precisely a signed odd character. Taking every m proves the advertised iff. In particular at the first nonlinear modulus 231 the 4096 nonlinear and 4096 local-character labelled symbols form disjoint spectral banks. For the nonlinear top stratum its four odd Walsh coefficients are all +-1/2, while proper strata have integral coefficients; at primitive additive addresses all four g_E coefficients remain half-integral and nonzero, giving degree eight over Q. This last statement is not needed for the full-spectrum result.

## Check bank

Exhaustive normalized integer Walsh transforms on N=3,21,231 (2+16+8192=8210 symbols), plus 1000 deterministic samples each for squarefree four and five primes, and 250 each at exponent vectors (2,2),(3,1,1),(1,2,2,1), gave 10,960 exact denominator-depth checks. Multiply all coefficients by 2^{r-1}; compute the Walsh sum by enumerating signs in a stratum, set the first-coordinate-negative table to minus its global reversal, and then apply the local matrices above. Remove common factors of two to compare depth. Each check passed; the tensor proof does not rely on this finite bank.

## Cross-links

- [Finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df): the exact basis matters integrally, not just in characteristic zero.
- [Parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md): separate the sign modes before summing the clock.
- [Shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64): a change of basis whose determinant is a unit at the marked prime retains the integral obstruction.
- [Peer semilinear orientation census](https://github.com/eliottcassidy2000/each-problem/commit/a06498bbf54e491ad4ba9328c7eba3d05213ef94): this answers a related stabilizer-versus-spectrum question for cyclic ring arithmetic, not the peer's finite-field full automorphism group classification.
