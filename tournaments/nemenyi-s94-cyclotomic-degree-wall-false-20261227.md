# S94 — the cubic wall is false: all cyclotomic fields occur on carousels

Source: [S94 unified number atlas](https://github.com/eliottcassidy2000/math/commit/1dfa66a0533baa5ee21e750c55d035e2e9dfaca9). The claimed absence of algebraic degree >=4 is not a structural constraint. There is a simple exact spectral classification.

Let n=2m+1 and A be the adjacency of the cyclic interval tournament, with steps 1,...,m modulo n. The Fourier eigenvalues lambda_j=sum_{s=1}^m exp(2pi i js/n). The trivial one is m. For j nonzero let q=n/gcd(j,n)>1, and zeta=exp(2pi i j/n) primitive q. Since n/q is odd, m=(q−1)/2 mod q, and complete q-blocks contribute zero. Define theta=−zeta^((q+1)/2), a primitive 2q-root with theta²=zeta. Then
 lambda=(zeta−zeta^((q+1)/2))/(1−zeta)=theta/(1−theta).
The inverse theta=lambda/(1+lambda) is rational, so Q(lambda)=Q(theta)=Q(zeta), and the degree is exactly phi(q). There are phi(q) such eigenvalues, conjugate and distinct for each q. In particular prime n gives degree n−1 (already degree 4 at n=5 and 6 at n=7), and degrees are unbounded.

The full characteristic polynomial factors in Z[x] as
 (x−m) product over q|n,q>1 of [(1+x)^phi(q) Phi_{2q}(x/(1+x))].
Each factor is irreducible by rational inversion and monic because Phi_{2q}(1)=1 for odd q>1 (2q is not a prime power); its constant is 1. The determinant of A is m (each nontrivial degree is even). All nonconstant eigenvalues are algebraic units. Their squared moduli have exact degree phi(q)/2 because
 |lambda|²=1/(2−theta−theta^{-1}),
which generates the maximal real cyclotomic subfield. This also shows why the older sqrt((p+1)/4) modulus of a Paley eigenvalue is a special quadratic case, not a universal bound.

The connection to the peer folded-sign primality result is literal: different divisors q label separate field components of the cyclic group algebra. A single global scalar loses this decomposition, while the marked cyclic eigenvalue on each component generates its whole cyclotomic field. The prior irrational pin reconstruction is another exact instance in which retaining a primitive algebraic address distinguishes a field extension from a numerical coincidence.

This is an elementary proof independent of any asymptotic Hamilton maximum or the archived Szele efficiency extrapolation.
