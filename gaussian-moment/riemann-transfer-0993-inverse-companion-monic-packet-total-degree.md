# Transfer 993 — S243: the actual Weierstrass unit has a monic total-degree packet equation

Chronological archive record `boxeph:2026-07-22:S243`, [historical log lines 342–350](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/SESSION-LOG-HISTORICAL-2026-07-22-23-UNBOUNDED.md#L342-L350). Read full [GMC2FrameBridgeDvd.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/GMC2FrameBridgeDvd.lean) (monic polynomial divisibility, not merely power-series divisibility) and [GMC2DvdKOmegaWiring.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/GMC2DvdKOmegaWiring.lean) (the stated unconditional capstone and intermediate DvdK/NC2). The archive reports a kernel-pure build. No independent Lean compilation or full upstream axiom audit is claimed here. New local result: the normalized unit is an eigenvalue of a literal **affine linear matrix pencil**, its true minimal equation has total degree equal to its field degree, and its two boundary specializations are monomial. This sharpens the earlier finite Hasse/ordinary-ghost horizons in every characteristic.

## 1. Root-free inverse companion pencil

Let f(x)=Σ_(s=−a)^b c_s x^s, a,b>=1, both endpoints nonzero over an arbitrary field k. Write d=a+b, R=x^a f, Φ=x^a−tR=P h using the unique monic preparation of [Transfer 989](https://github.com/eliottcassidy2000/each-problem/commit/32170c278c66c4ac28a54334ec8ea771f91d2111). U=h(0,t)=−tc_−a/P(0,t) in 1+t k[[t]]. By [Transfer 992](https://github.com/eliottcassidy2000/each-problem/commit/6b4ae0759bad898b21c72e78b55e2603aed0f926), U is nonrational and its extension over k(t) is separable (remove the maximal common p-power of occupied exponents before treating the root packet).

Write the ordinary companion C(t) of Φ using column vectors, with C e_i=e_(i+1) for i<d−1 and the last column −coeff_i(Φ)/coeff_d(Φ). The inverse has C^(-1)e_j=e_(j−1) for j>=1, and in its first column the coefficient at row i−1 is

    −coeff_i(Φ)/coeff_0(Φ) = [i=a]/(tc_−a) − c_(i−a)/c_−a,  1<=i<=d.

It is therefore D0+t^(-1)D1 with D1 of rank one. In the exterior power of order a, any term with two copies of D1 vanishes; hence

    M(t)=(-1)^(a+1)c_−a t ∧^a C^(-1)

is an ordinary matrix whose entries are affine linear polynomials in t, of size N=binom(d,a). Over an algebraic closure, triangularize the companion; the eigenvalues of M(t) are exactly the N normalized reciprocal packet values (-1)^(a+1)c_−a t / ∏_(α∈T) α for all a-subsets of the root multiset. This is valid with repeated roots by triangularization. Since the monic P divides Φ as a genuine polynomial, U is one of these eigenvalues. Thus

    E(t,Y)=det(YI−M(t))

is a monic polynomial in Y of degree N and total (t,Y)-degree N, with E(t,U)=0. This is simpler than clearing denominators of a direct product pencil: the reciprocal automatically puts the degree in the right direction.

Let A(t,Y) be the true monic minimal polynomial of U over k(t), of Y-degree m. It belongs to k[t,Y] and divides E there, because E is monic and k[t] is integrally closed. Every factor's total degree is at least its Y-degree, while total degrees are additive and E has total degree N. Their Y-degrees sum to N. Hence A has total degree exactly m (and every irreducible factor of E has the same property). Explicitly,

    A(t,Y)=Y^m + Σ_(j=1)^m A_j(t) Y^(m−j),   deg_t A_j<=j.

No separability is needed for the linear-pencil determinant argument.

## 2. Exact two boundary specializations

Since det C^(-1) is a nonzero constant of k (both endpoint coefficients of Φ are t times constants), det ∧^a C^(-1)=(det C^(-1))^binom(d−1,a−1). Therefore

    E(t,0)=constant_nonzero * t^N.

The monic factor A has constant-in-Y coefficient a divisor of this monomial in k[t], and each irreducible factor contributes at most its Y-degree to the t-degree. The sum is N, so each contributes its full degree. In particular

    A(t,0)=constant_nonzero * t^m.

At t=0, every root of Φ has t-adic valuation 1/a (a positive roots counting multiplicity) or −1/b (b negative roots), by the elementary equation α^a=tR(α) and the constant product of all roots. The distinguished factor P contains precisely the positive roots. Its normalized reciprocal packet U has U(0)=1. Every other normalized reciprocal packet has strictly positive valuation (a missing positive replaced by a negative reduces the product valuation below 1). Even with multiplicities there is just one all-positive slot subset. Hence

    E(0,Y)=Y^(N−1)(Y−1),
    A(0,Y)=Y^(m−1)(Y−1).

The second follows since A divides E, is monic, and A(0,1)=0. In particular A_Y(0,1)=1 in every characteristic. The branch corresponding to the actual U is therefore an ordinary implicit-function branch even when the underlying root polynomial has inseparable exponents. The actual equation has degree m in both coordinates (its Y^m and t^m terms are present), and *total* degree m, not degree 2m.

The earlier Galois orbit argument has an additional general formulation: for any subset of distinct roots of separable Φ (after extracting the common inseparable exponent), multiply the selected-root products over its orbit of subsets. Transitivity means every root occurs the same number of times. The product is a power of the constant total root product. Thus if the original selected-root product is rational in t, every conjugate equals it and a positive power is a nonzero constant. Hence the selected-root product itself is constant in k(t). This rules out ANY nonconstant rational packet product, not only c t, without requiring that the chosen packet be the small one. It is a separate strengthening of the archived orbit-product contradiction; maximal valuation is still what identifies the actual packet field in Transfer 992.

## 3. Sharpened finite detection horizons

Because U is nonrational, A(t,1) is nonzero. At the selected branch the vanishing order of A(t,1) is ord_t(U−1), since every other conjugate U tends to zero, making its factor 1−U^σ a unit. The exact total-degree bound now gives

    1<=ord_t(U−1)<=m<=binom(a+b,a).

This improves the crude combinatorial bound whenever the actual field degree m is smaller. The prime-power Hasse bank only needs orders 1,p,...,p^floor(log_p m) read up to the same finite horizon. The first nonzero ordinary moment in char zero, or in char p>m, is already at this first actual coefficient.

In arbitrary positive characteristic the ordinary ghost may vanish. If U'≠0, A_t is nonzero and relatively prime to A over k(t)[Y], by irreducibility and strict total-degree decrease. Put g=deg_Y A_t<=m−1. The Sylvester resultant Res_Y(A,A_t) has t-degree <=m(m−1). Indeed the coefficients of Y^i on the two polynomials have t-degrees respectively <=m−i and <=m−1−i, with the sum of chosen exponents equal to mg. Thus the determinant's total bound is g m+m(m−1)−mg. Evaluating a polynomial Bézout identity at Y=U bounds ord_t A_t(t,U) by the resultant's t-degree. Since A_Y(t,U) is a unit by §2, implicit differentiation is exact and ord U'=ord A_t(t,U), not merely an inequality. The ghost is −tU'/U by integral specialization. Therefore if any ordinary moment is nonzero, an index occurs by

    m(m−1)+1 <= N(N−1)+1,

which improves the previous 2N(N+binom(d−1,a−1))−N+1 resultant bound from Transfer 991. It may be combined with that transfer's independent interior Cartier horizon p^(a+b−1)−1. If A_t=0 the ghost vanishes exactly, not approximately. This does not repair the false two-sided-support conclusion of ordinary DvdK in small characteristic.

## 4. Exact pencil replay and archive connections

128 input pencils over p=2,3,5,7 with a,b=1,2 and eight deterministic coefficient choices per pair, nonzero endpoints. Computed C^(-1) Laurent entries and all exterior minors by direct permutation determinants, multiplied by t, then expanded det(YI−M(t)) symbolically. For every pencil the total degree and two boundary specializations checked exactly. Preparation through order 12 and substitution E(t,U(t)) gave 1,664 exact vanishing coefficient tests, including inseparable cases. Proof of the full minimal-factor properties is algebraic, not inferred from these tests. No kernel claim.

Three archive lenses read from actual diffs: [Lucas/Mersenne multiplicative telescope](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) distinguishes named factor products from their common scalar; [separate zero-mode/Paley Betti register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c) keeps the literal special mode before mixing the remaining spectrum; [finite Fredholm/parity spectral read](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) separates head from degenerate tail. The pencil's special fiber is precisely one marked unit mode and an N−1 zero-mode bank. [Euclid's prime-power Cartier lift](https://github.com/eliottcassidy2000/each-problem/commit/07578a077d01a15de54a3eb49e1e9bde020fde76) preserves the ordinary ghost with polynomial precision state size; this construction instead keeps the actual unit and its boundary equation.
