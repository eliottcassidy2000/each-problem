# Sharp actual half-plane spectral delay from grouped characteristic frequencies

2026-12-30. Complements Littlewood's exact prime Laurent torus test https://github.com/eliottcassidy2000/each-problem/commit/1f9e5e4b732571423c32119ffde1490d89e57545 and the previous weighted polynomial spectral clock https://github.com/eliottcassidy2000/each-problem/commit/fb6c824693dbc4fff1050d32367cbc65a5fe8c4f. This removes the unnecessary independent symbolic polydisk requirement when actual clock relations are known, and works with general continuous times in a conditional support class.

## Half-plane lemma

Let W(z) be a d×d entire matrix with char polynomial lambda^d+sum_{j=1}^d c_j(z) lambda^(d−j). Suppose rho(W(iy))≤1 for every real y and each e^(j L z)c_j(z) has at most polynomial growth on Re z≥0, for some L>0. Then

rho(W(z))≤e^(−L Re z) on the closed right half-plane.

Indeed take the monic polynomial with coefficients b_j(z)=e^(jLz)c_j(z); its roots are e^(Lz) times the old eigenvalues. Its companion matrix B(z) is holomorphic and polynomially bounded. For every fixed k≥1 the entire function tr(B(z)^k) has polynomial growth; on the imaginary axis it has modulus at most d. Choose an integer N larger than its polynomial growth exponent. Divide by (1+epsilon z)^N, epsilon>0. On the vertical boundary the denominator has modulus≥1, and on large right semicircles the quotient tends uniformly to zero. The ordinary maximum modulus on half disks gives a bound d in the half-plane; let epsilon→0. The traces are therefore bounded by d for every k. As in the earlier spectral clock, bounded trace powers exclude any root outside the unit disk (their generating function has a pole at its reciprocal), proving the result.

There is no common gauge, no separate operator-norm stability assumption, and no independence requirement on the real clocks. The growth hypothesis is for grouped characteristic coefficients, not entries. In particular a coefficient which is the Laplace transform of a finite complex measure supported in [jL,infinity) meets it. Compact support gives entire transforms; distributions of finite order with the same support can introduce the harmless polynomial growth. For all actual continuous times one would need to establish these hypotheses in the literal finite section; the synthetic IV cost completion itself is not claimed to be a finite complex measure or ordinary displacement matrix.

## Arithmetic clock certificate

For finite W(z)=sum A_q q^(−z) with algebraic coefficient matrices and positive rational q, expand c_j and GROUP equal rational products q. For nonzero c_j let Q_j be the least remaining rational product. Define

L=min_{j:c_j nonzero} (log Q_j)/j.

This is an exact sharp clock, provided L>0 and the prime torus condition of Littlewood holds. Every b_j(z)=e^(jLz)c_j(z) is bounded on the closed right half-plane, so the lemma proves the upper bound. Necessity and sufficiency of the literal torus condition for the imaginary border follow from rational independence of prime logs by unique factorization and density of the one-parameter torus orbit. The finite real QE test uses the *actual signed prime exponent vectors*, including negative exponents. The condition is weaker than testing independent polynomial clock variables. If all c_j vanish identically the matrix is nilpotent.

The exponent L is sharp even for a single actual real ray: along x→+infinity, c_j(x)=a_j Q_j^(−x)(1+o(1)) with a_j≠0. Since |c_j(x)|≤binom(d,j) rho(W(x))^j, choose the j attaining L to get a lower bound C exp(−Lx) for sufficiently large x. Combined with the upper bound, lim_(x→∞) −log rho(W(x))/x=L. Exact sorting of finitely many Q_j^1/j uses only rational integer powers/cross multiplication. For a PR rational positive lower bound use log Q≥(Q−1)/Q for Q>1 and take min_j[(Q_j−1)/(jQ_j)]. No nonlinear logarithm comparisons are involved.

For central eigenvalue multiplicity m at z=0, the previous Puiseux half-plane proof applies: every eigenbranch going to 1 has increment −bz+o(z) with b≥L, hence det(I−W) has order m and absolute normalized leading coefficient at least L^m times the static nonunit factor. This is sharper than choosing one positive center and paying the Harnack spectral gap in the class with L>0. Constant eigenbranches not equal to one can be stripped exactly by Laurent coefficient division first when applicable; if the active characteristic support yields L=0, fall back to the tangent-disk method rather than claiming this stronger bound.

Example: W=[[0,q_1^(−z)],[q_2^(−z),0]] with q_1≥1 and q_2>1 rational. The raw minimum delay may be zero, but L=log(q_1 q_2)/2 and rho=exp(−Lx), with eigenvalues ±1 at center. Static product is 2, so the derivative lower bound is exactly log(q_1q_2). More generally every weighted cycle of length d reads the whole return delay divided by d; arbitrary strictly upper-block couplings do not alter it. It is the *grouped* characteristic frequencies that matter, not an ungrouped list of terms or a raw named entry count.

## Scope and source question

The actual IV rel:pivot gives a positive net delay and a signed two-change formula, and wz:pivot gives Taylor/propagation estimates. It does not directly prove the finite symbolic prime-torus test or a central-tail bound. If a finite section is shown to have all characteristic coefficients with the weighted delayed polynomial growth and imaginary-axis stability, this lemma applies even without discrete rational clocks. The missing arithmetic step is to certify the actual section stability (or a cross-parity annihilator instead) and control its limit. This is not a proof of the general positive cubic witness theorem or a proof in I Sigma_1.

Archive lenses:
- https://github.com/eliottcassidy2000/abstract-structures/commit/13b0d03ae5175b50feefb5f7dbae05e40a6dffae : exact trace-to-sequence ratio sees the dominant root in the right carrier.
- https://github.com/eliottcassidy2000/abstract-structures/commit/e63ac495bf8c7a59b58bf2a3b75e6fb827698f2f : harmonic sample uniqueness versus finite Laplace observer flexibility. A whole boundary theorem is stronger than finitely many clock samples.
- https://github.com/eliottcassidy2000/abstract-structures/commit/41275a128b1b5b003be12ff1b8724cae5af4c822 : exact transformed overlap kernel retains phase-independent residues before drawing conclusions from formal moment cancellations. Here grouping equal rational products makes the leading asymptotic frequency exact.