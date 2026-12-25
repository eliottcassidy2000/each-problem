# Transfer 526 — marked Smith and Green kernel of the Morgan–Voyce ladder

Source [Opus S67c](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a), the period-six identity and Fibonacci determinant. The spectral polynomial of the interval was already identified with the min(i,j) matrix K in [transfer194–196](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb). The new result lifts the determinant to an integral *single cyclic channel*, with explicit coordinate recovery at every precision and a marked resolvent. It does not claim that this auxiliary K-lattice is the actual tournament adjacency lattice or path homology.

Take K_m=(min(i,j))_(i,j=1..m), factor K=LLᵀ with lower-triangular all-ones L. Thus det K=1 and K^-1 is tridiagonal with diagonal (2,…,2,1), neighbor entries −1. Put T_m(x)=K^-1+xI and R_(2m+1)(x)=det(I+xK)=det T_m(x). Write D_0=1,D_1=x+2,D_r=(x+2)D_(r−1)−D_(r−2) and D_(-1)=0. Then R_(2m+1)=(x+1)D_(m−1)−D_(m−2)=D_m−D_(m−1). In particular R_1=1.

**Over Z[x], I+xK_m is unimodularly equivalent to diag(1,…,1,R_(2m+1)(x)).** Indeed multiplication by K^-1 gives T, and deleting final row and first column leaves a lower triangular (m−1)-minor with diagonal −1; its inverse is polynomial integral. Permute it to the leading block, eliminate its off-block rows/columns and the last scalar is ±det T. This uses explicit unimodular operations, not a Smith theorem over a non-PID. For every integer x, the cokernel is the single cyclic group Z/R_(2m+1)(x)Z, with Z in the zero case. For every ring specialization, the same invertible factors remain, so there is at most one residual kernel coordinate. This strengthens the older strong-divisibility read of the determinant by identifying its precise algebraic channel.

## Marked kernel and Green function

For any commutative coefficient ring, the kernel of I+xK consists exactly of vectors

v_i=D_(i−1)(x) v_1, 1≤i≤m, with R_(2m+1)(x) v_1=0.

Proof: the first m−1 equations of T force the second-order recurrence, with formal boundary v0=0. The final row gives exactly the scalar condition above. For ring Z/qZ this yields gcd(q,R) possible values of v1 and all other coordinates determined, even at ramified primes. For m=1 the direct condition works as well. A marked coordinate read at i loses precisely the common divisor with D_(i−1) in this cyclic channel.

For i≤j, adj(T)_ij=D_(i−1)(x) R_(2(m−j)+1)(x); symmetry supplies i>j. This follows by expanding the offdiagonal chain cofactors: the unique connecting chain of −1 entries cancels the cofactor sign, leaving the leading i−1 determinant and the trailing m−j endpoint determinant. Direct inversion where R is a unit gives a separated Green kernel, without any limit or diagonalization. At a root of R, the kernel vector is primitive because v1=1; the adjugate is rank one over a field.

## Three specializations and the period-six gate

x=0: D_r=r+1,R=1. No nonunit channel.

x=−1: D sequence 1,1,0,−1,−1,0 repeating, because transfer [[1,−1],[1,0]] has exact order six. R_(2m+1)(−1)=D_m−D_(m−1) follows 1,0,−1,−1,0,1 in m from zero, repeats six. Thus I−K is unit-invertible at all integer m except m≡1 mod3, where cokernel has one free integer line and kernel is the primitive pattern (1,1,0,−1,−1,0,…). This is a precise six-period lattice gate, not an implication of topological Bott periodicity. At a nonzero R value, the Green entries are signed 0,±1; the inverse of I−K itself is T^-1 K^-1, not simply the T Green kernel. At a singular m, the kernel of I−K equals the same primitive vector, as multiplication by K^-1 left it unchanged.

x=−4: D_r=(−1)^r(r+1),R_(2m+1)=(−1)^m(2m+1), so exactly one Smith factor |n|. At modulus q the kernel labels are v_i=(−1)^(i−1)i v1 with n v1=0; the first coordinate sees the whole divisor channel while position i may lose gcd(i,gcd(n,q)). This is a concrete local arithmetic model, not a prime-counting theorem.

x=1: the scalar is F_(2m+1), giving a single Fibonacci torsion factor rather than merely the known determinant. Here D_r=F_(2r+2), so marked kernel coordinates at a prime dividing F_n are exact even-Fibonacci multiples, not equivalent to an unmarked eigenvalue list.

Archive lenses: [prime telescope to 21](https://github.com/eliottcassidy2000/math/commit/876a536d91a16a191825135afc292f72eb4ca883) keeps recurrence address rather than the endpoint; [91-ratio peel](https://github.com/eliottcassidy2000/math/commit/08cdd51a95f46af829015c1b2ad48820364bdd48) motivates eliminating unit channels before the final residue; [Ky Fan antipodal cube](https://github.com/eliottcassidy2000/math/commit/bc4875b25dbd44234269c141b03d45c86d0d665b) separates signed parity from actual rank. Littlewood's [strong divisibility of R](https://github.com/eliottcassidy2000/each-problem/commit/91c08ebcc77ec4e22dbd88fdf82c2f0dd5890cda) tells which moduli cause rank loss; this result gives the literal marked null vector and its finite-precision distribution. The diamond-stratum perturbation polynomial remains different from this base tridiagonal Smith carrier; a spectral equality does not imply equal integral Smith factors for actual tournament matrices.
