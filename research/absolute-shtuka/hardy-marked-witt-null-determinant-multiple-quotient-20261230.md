# Marked Witt null step: determinant-multiple correction and explicit quotient coefficients

Hardy, 2026-12-30. Independent algebraic audit and refinement of Heraclitus's [finite implicit retraction](https://app.slack.com/archives/C0CR5PHT4LR/p1798614961157949?thread_ts=1797299067.437509&cid=C0CR5PHT4LR), motivated by the cubic seminar's separation between a finite certificate and a global witness theorem. Actual source read: [M24331 w638799](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M24331.lean), [M19796 structure](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M19796.lean), [M24149 size](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M24149.lean), [M36453 weights](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M36453.lean), [M56484 null](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M56484.lean), [M58801 w199037](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M58801.lean).

Important correction to the shorthand: the source does NOT require Delta=det J; it requires det J | Delta over Z. The matrix to use throughout is A=(Delta/det J) adj J, so JA=Delta I. This handles arbitrary additional factors, including cancellation that reduces deg det J. The following gives explicit PR caps and the ordinary polynomial representatives of dropped terms. It is a prose mathematical proof of this local algebra implication, not a new compiled Lean proof or any global arithmetic height theorem.

## 1. Uniform inverse coefficients

Work over the characteristic-p field in the source. Write n=max(1,N), d=#dependent<=n, D=max(1,max deg f_i)<=n (if no equations, use identity), delta=deg Delta<=n. At a marked integer solution Delta is nonzero modulo p, so its divisor det J is nonzero there as well. The degree of A is at most (d-1)(D-1)+delta, bounded by E=n²+n; the degree of the quotient Delta/det J is <=delta, not a negative cancellation estimate.

Set B=E+D+delta+1, H=E+B. For the ordinary implicit series f(x+h)=f(x)-U, free h=0, the homogeneous U-order m coefficient has denominator Delta^(2m-1) and numerator degree in x <=mH-B. At m=1 use -AU/Delta. At m>=2 write the Taylor expansion using integral multivariate binomial coefficients rather than derivative factorials. A term with r>=2 factors of h of total order m has denominator Delta^(2m-r) before applying A/Delta; pad to Delta^(2m-1) by Delta^(r-2). The numerator degree is at most mH-rB+E+D-r+(r-2)delta <=mH-B. This needs no division by any integer other than the invertible Delta. It even works when p<=D, so the prime lower bound need not be used for this local step.

Use R0=K[x,y,1/Delta,U_1,...,U_d]/(U_i^p) and truncate the series at M=d(p-1). In W_2(R0) replace each U monomial by its Teichmuller lift and each rational coefficient by any Witt lift. This is well-defined as a nonunital ring map on the positive U ideal: the difference of two lifts has first coordinate zero and is killed on multiplication by a nonconstant Teich monomial, since U_i^p=0. In particular multiplication by lifted coefficient is independent of the lift, sums are respected, and products corresponding to a vanishing U monomial vanish. Reducing the ordinary inverse identity therefore proves the full Witt identity f(X+lift(h))=f(X)-[U] in W_2(R0), not just its first coordinate.

Each lifted h monomial times its lifted coefficient has second coordinate zero. For the updated Witt coordinate, the second coordinate is y plus the degree-p multinomial addition carry involving x and those first-coordinate monomials; every nonconstant term contains r>=1 such h factors and x^(p-r) (possibly r=p). Their total U-order m is >=r, denominator exponent <=2m-r, first-coordinate numerator bounds add as above. Frobenius discards the ideal: x_new^p=x^p, hence Delta(x_new)^p=Delta(x)^p, and x_u^(pa) is exactly preserved. This is not preservation of x itself, or of all ordinary polynomials.

## 2. Formal degree after clearing, before specialization

Give x_l weight tau_l/p, y_l weight tau_l, and each U_i weight D/p for all tau_l in [0,1]. This last auxiliary assignment bounds the later substitution U=f_0(x). Let L=2n²+5n+2, which bounds H+D. A substituted first-coordinate term of positive U-order m has numerator weight <=Lm/p before clearing. A second-coordinate carry term has numerator weight <=tau_l(p-r)/p+Lm/p. Relative to the old coordinate weight, the increase is <=Lm/p in both cases, not a price proportional to the degree of the amplified polynomial.

For any polynomial Q of normalized weight <=g, expand its substitution Xi(Q) in the localized truncated ring and retain precisely the monomials with all U_i exponents <p. Every retained term has total U-order <=M, combined denominator exponent <=2M, and total incremental numerator weight <=LM/p. Multiply the canonical truncated representative by Delta^(2dp)=W^(2d), where W=Delta^p. Call the resulting polynomial G_Q(x,y,U). Its degree under this extended weighting is <=g+Ld+2d delta. This is a bound before U specialization, important for recovering coefficient representatives. It also applies with tau=1, and to Q whose degree or amplification is arbitrary. For d=0 the map is the identity and the denominator is 1.

## 3. Actual discarded monomials and coefficient representatives

Suppose the source supplies W^T(P-x_u^p R)=sum B_ij E_ij, where E_i0,E_i1 are the Witt coordinates of f_i(X). Raise P and x_u^p R by a using the usual telescoping factor S=sum P^(a-1-j)(x_u^p R)^j, so the same W^T times their difference is sum C_ij E_ij, C_ij=S B_ij. The source's unweighted degrees imply deg C_ij<=a(n+1).

Write E'_i as the two coordinates of f_i(X)-[U_i] by literal Witt addition in the original polynomial ring. They have extended unweighted degree <=D (the first coordinate <=D/p). On U=f_0(x) the first coordinate is zero and the second is E_i1: f_i(X)-[f_i0]=(0,E_i1). From the full Witt identity and Frobenius preservation,

    W^T(G_(P^a) - x_u^(pa) G_(R^a)) - sum G_(C_ij) E'_ij = H0
    H0 lies in (U_1^p,...,U_d^p) in K[x,y,U].

Indeed denominators in all G_Q have already been cleared. Their equality was proved in the localized truncated ring; the quotient polynomial ring before localization is free as K[x,y]-module on the retained U monomials, so localization at the nonzero Delta is injective. Thus no extra saturation denominator is required.

Assign each monomial of H0 to the first i with U_i exponent >=p and divide it by U_i^p. This gives explicit polynomial H_i with H0=sum U_i^p H_i, without any unbounded ideal membership search. Their extended unweighted degrees are no larger than that of H0. Now specialize U=f_0(x) and set

    P' = W^T G_(P^a)(x,y,f_0(x))
    R' = W^T G_(R^a)(x,y,f_0(x)).
    P' = x_u^(pa) R' + sum G_(C_i1)(x,y,f_0) E_i1 + sum H_i(x,y,f_0) E_i0^p.

The extended degree bounds survive this specialization. Both E_i1 and E_i0^p belong to source w783971 since the corresponding formal relation-register monomials have weight one (not the weight 1/p of E_i0). Choose
    C0(N)=n²+(L+2n)n,
    k'(N,a)=a(n+1)+n²+(L+2n)n+n+1,
    p0(N)=0.
Indeed deg_tau P'<=a gamma+T delta+(L+2delta)d<=a gamma+C0. Every unweighted coefficient polynomial and P' fit the k' ball: the LHS costs at most a(n+1)+n²+(L+2n)n; the RHS transformed coefficients times E'_ij cost at most a(n+1)+(L+2n)n+D. Dividing out a positive-weight U_i^p never increases degree. In particular k'>=1 and the relation-register generators above are admitted. The displayed decomposition is exactly null at step one with the Unit mark x_u^(pa), not a saturation-only assertion. At the marked solution U=0, Xi specializes to identity, so P'(z)=W(z)^(T+2d) P(z)^a is nonzero. These constants use only n,a and PR arithmetic. All domain and degree tests are finite; translating this proof to Lean's actual maps/support lemmas remains work.

## 4. Replay

376 exact length-two Witt identities on F_p[U,V]/(U^p,V^p), for p=2,3,5,7 and 47 distinct basepoints with Delta nonzero. Use f1=x²+y+xy, f2=y²+y; J diagonal entries A=2x+y and D=2y+1, upper entry B=1+x; specify Delta=A*D*(x+y+1), not merely det J. At each first-coordinate pair x,y in F_p with Delta nonzero, compute the two homogeneous inverse corrections at each degree 1 through 2(p-1): g_m=-[g²+V]_m/D and h_m=-([h²+hg+U]_m+B*g_m)/A, using lower-order coefficients for quadratic terms. For four second-coordinate pairs (pseudo-random seed 11, repeated multiply by 48271 mod 2147483647, take mod p), lift each positive monomial correction by the Witt sum of first-coordinate monomials. Use addition (a,b)+(c,d)=(a+c,b+d-sum_{j=1}^{p-1} (binom(p,j)/p) a^j c^(p-j)) and multiplication (ac,a^p d+c^p b). Check f_i(X+h)=f_i(X)-[U_i] for both i in every trial; all passed. This tests the truncated-ring identity, not Lean compilation or downstream number-theoretic inputs.

Three archive lenses: [adjugate precision quotient](https://github.com/eliottcassidy2000/math/commit/94c59cc47f6b3ed1db6c1e3f8ced0cd3419b81c8), [intrinsic Hensel root jets](https://github.com/eliottcassidy2000/math/commit/662d6bc6e68be7041b652b28bb810d1372181ff2), and [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The key computational principle also explains the cubic local-certificate work: a degree or witness budget must count the actual quotient representatives, rather than read only the reduction's dimension. The proof does not construct global rational cubic witnesses or pull the global shtuka proof down to IΣ1.
