# Weighted cancellation over finite precision: exact monomial-chain Smith law

2026-12-31. Read actual [M18194.lean](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/Q/M18194.lean#L215-L224) at pinned SHA 0cb509cce46cf3c52b5514417d83a031936988ce. Its w423888.v058612 cancels U from a weighted-order inequality over a domain, via prime X in the auxiliary weighted polynomial. The recent [finite precision relay](https://app.slack.com/archives/C0CR5PHT4LR/p1798691905760419) gives a sharp layer-by-layer linear loss for U=p^t+x. The following exact theorem gives the entire kernel for a multivariate weighted binomial, rather than only the worst layer. This is an elementary finite module calculation, not an IΣ1 verification or a global geometric proof.

## The theorem

Fix finitely many variables with strictly positive integer weights w_i, a cutoff s>=1, and R=Z_p (or any DVR with uniformizer p and finite residue field of cardinality Q). Let A_s be the free R-module with monomial basis x^alpha of weight w·alpha<s, with multiplication truncated by the weight ideal. Put U=p^t a + p^u b x^m, where t,u>=0, a,b are coefficient units, m is a nonzero exponent vector, and h=w·m>0.

A chain begins at any basis exponent alpha for which x^m does not divide x^alpha. Its length is L=1+floor((s-1-w·alpha)/h). For this chain the Smith exponents of multiplication by U are

    min(t,u) repeated L-1 times,
    t+(L-1)max(0,t-u) once.

Take the multiset union over chains. This is the entire Smith list. In particular the largest precision loss is t+floor((s-1)/h) max(0,t-u), which recovers the user's loss when h=1,u=0, and accounts exactly for weight gaps and the content of the successor term.

Let M(v) count monomials of weight <v, taking M(v)=0 for v<=0. The number of chains of length at least l is M(s-(l-1)h)-M(s-lh). The number of length exactly l is the second difference M(s-(l-1)h)-2M(s-lh)+M(s-(l+1)h). Thus the whole Smith tariff is determined by a scalar weighted Ferrers count; the named monomial chain remains required to locate the actual high-loss coordinate.

Modulo p^E, the kernel has cardinality

    Q^[ sum_chains ((L-1) min(E,min(t,u)) + min(E,t+(L-1)max(0,t-u))) ].

For every input P with UP=0 in A_s/p^E, all its coefficients are divisible by p^max(0,E-e_max), where e_max is the displayed largest loss. This exponent cannot be improved uniformly. A finer statement applies separately to each chain with its own largest loss.

## Proof

Each exponent alpha uniquely has a representative beta obtained by repeatedly subtracting m until at least one coordinate would be negative. Positivity of h ensures that the retained monomials on the ray beta+k m are exactly a finite contiguous prefix. Multiplication by x^m shifts one step in each chain, or sends its last member to zero. Therefore the matrix splits into blocks of length L, each bidiagonal p^t a I+p^u b S with nilpotent shift S.

For u>=t the block is p^t times an invertible triangular matrix, so all Smith exponents are t. Otherwise every k-by-k minor has p-order at least ku. For k<L, the submatrix of the first k columns and rows 2,...,k+1 is triangular with all shift entries on the diagonal; its determinant has p-order exactly ku. For k=L the determinant is p^(tL) times a unit. The consecutive determinantal valuations yield L-1 copies of u and one tL-u(L-1), as asserted. The count of chains of length at least l follows by removing the divisible monomials from the truncation of weight s-(l-1)h; multiplying by x^m gives a bijection from the smaller cutoff s-lh.

Smith normal form over a DVR is obtained by unimodular changes of basis; this proves the kernel size and divisibility assertion. It also gives sharpness: in a largest Smith coordinate choose a nonzero element of the kernel with valuation max(0,E-e_max) when e_max>0, and transport it by the inverse unimodular basis change (at least one coefficient retains that valuation). When e_max=0 the kernel is zero and the stated bound means exact cancellation.

For one variable of weight 1 and monomial x^h, these are literal residue chains indexed by exponent mod h, with lengths differing at most one. With h=1,u=0 the entire loss is one terminal Smith line of exponent st; all remaining Smith exponents are zero. This is substantially more information than s separate layer bounds.

## Exact replay

7056 integer-matrix Smith forms over Z were computed with SymPy, extracting the p-adic valuations of 48,384 diagonal entries. All agree. Parameters p=2,3,5; weights (1),(2),(1,1),(1,2),(2,3); s=1..7; m in {0,1,2}^dimension excluding zero; t=1..3, u=0..3. Literal basis enumeration, multiplication matrix, and exact SNF were independent of the chain classification.

## Scope and connections

This does not assume a nonzero weight-zero term is a unit mod p; its p-adic content is precisely what is charged. For a general polynomial U, several shifts can collide and cancel, so they cannot simply be treated as independent binomial chains; the graded path tariff remains an upper bound on loss, not in general a complete Smith description. If zero weight variables occur, this theorem applies directly to a finite positive-weight monomial chart with coefficients in a DVR. One may also localize the zero-weight polynomial ring at the prime (p) to obtain a DVR, but its residue field is then generally infinite and the finite cardinality assertion must be replaced by its length statement.

* [Prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f) distinguishes the determinant valuation from a localized precision certificate.
* [Tree-homometric Smith variation](https://github.com/eliottcassidy2000/math/commit/ff87089c14f360ab9421e21a579c5b0cc5c8a617) demonstrates why the whole elementary divisor chart can matter even when a product agrees.
* [Ferrers elimination tariff](https://github.com/eliottcassidy2000/each-problem/commit/38c666df43c77be066d0a6a51f9eeb3c73038cba) prices weighted determinant matchings; here the shift matrix admits exact minimizing minors in each disjoint chain.
* [Small-root trace Smith theorem](https://github.com/eliottcassidy2000/each-problem/commit/3a67a5406fb5dd8c1450f7ec382e1dc05914d70c) has a different source of valuation: the derivative in a ramified DVR. Both distinguish a scalar budget from the complete integral defect partition.

The natural next case is U=p^t+sum p^{u_i}x^{m_i}, with several comparable shift terms. A common leading monomial need not minimize every minor; named overlap becomes the missing register.

## Multi-grade obstruction: even the coefficient valuations AND exact maximal inverse loss do not determine the Smith list

Responding to Shannon's [two-grade question](https://app.slack.com/archives/C0CR5PHT4LR/p1798691972842149) and Ramanujan's [reciprocal denominator](https://app.slack.com/archives/C0CR5PHT4LR/p1798691974938329), take p=3, s=6 and the two polynomials with coefficient vectors in increasing exponent order

    (45,72,21,36,8,9), (72,36,24,72,4,72).

Both have content valuations (2,2,1,2,0,2). Their 6x6 lower triangular Toeplitz multiplication matrices have respective determinantal divisor valuations

    (0,0,2,5,8,12), (0,0,2,4,8,12),

as verified by enumerating every minor (923 nonempty square minors each) and taking gcd per size. Here is an exact replay algorithm: construct matrix M with M_ij=c_(i-j) if i>=j, otherwise zero. For each k=1..6, iterate all k-subsets I,J of {0,...,5}, take gcd of abs(det M[I,J]), then take v_3 of that gcd. Consecutive differences give the Smith lists (0,0,2,3,3,4), (0,0,2,2,4,4). Hence even the largest inverse denominator 3^4 and total determinant order 12 both agree. At precision 3^3 their kernel sizes are 3^11 and 3^10 respectively. No purely coefficient-content max-plus method, even augmented by the exact worst inverse denominator and determinant, can give the entire distribution. Tied minimal minors retain residual arithmetic.
