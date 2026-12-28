# Transfer 892 — exact Chebyshev bridge and discriminant for every odd torsion rung

Source [S92n Chebyshev sieve](https://github.com/eliottcassidy2000/math/commit/86978ccc91adf3b9af4c517eb80cac31eac76d91). Its shared-root intuition becomes an explicit rational change of variables, but does not yield a forbidden Hamilton-value criterion. Denote the real-formal-group torsion numerator by
    P_n(u)=sum_{k=0}^{m} binom(n,2k+1)u^k, n=2m+1≥3.
This is monic, with constant n. It is the polynomial in u=x² obtained by dividing ((1+x)^n−(1−x)^n)/(2x).

**Exact transform.** Let U_j denote the Chebyshev polynomial of the second kind. Then
    P_n(u)=(1−u)^m U_{n−1}(1/sqrt(1−u)).
To prove it, set x=i tan θ, u=−tan²θ. The numerator divided by 2x equals sin(nθ)/(sinθ cos^(n−1)θ). Polynomiality extends the identity everywhere. The roots are u_k=−tan²(kπ/n), k=1,...,m, and the rational transform y=1/(1−u)=cos²θ relates them to the squared second-kind Chebyshev roots. The first-kind expression T_n(x)/x is not this polynomial. Its constant term is (−1)^m n for every odd n (differentiate cos(n arccos x) at x=0); the occurrence of −7 is not special evidence for H=7 being forbidden.

**Exact factorization.** With ζ_d primitive of odd order d, define
    F_d(u)=(1−x)^φ(d) Φ_d((1+x)/(1−x)), x²=u.
For d>1 this integer polynomial is even in x by cyclotomic reciprocity, monic in u (Φ_d(−1)=1 for odd d>1), and has degree φ(d)/2. It is irreducible over Q: its root u=((ζ_d−1)/(ζ_d+1))² satisfies ζ_d+ζ_d^{-1}=2(1+u)/(1−u), so its field is exactly the real cyclotomic subfield, of degree φ(d)/2. Consequently
    P_n(u)=product_{d|n,d>1} F_d(u).
The roots and leading coefficients match. The constant of F_d is Φ_d(1), equal to p for d=p^a and 1 for other d>1. For d=p^a reduction modulo p of Φ_d(z) gives (z−1)^φ(d), hence F_d(u)≡2^φ(d) u^(φ(d)/2) mod p; the factor is Eisenstein at p. Thus the full factor-degree bank separates every odd divisor rung; P_n itself is irreducible exactly when n is prime, not merely a prime power. This is an algebraic classification, not a new fast primality algorithm.

**Discriminant for ALL odd n.**
    disc(P_n)=n^{(n−3)/2} 2^{(n−1)(n−3)/2}.
For each negative root u=x² and Q=(1+x)^n=(1−x)^n, differentiate x P_n(x²) at x to obtain 2u P_n'(u)= nQ/(1−u). Since |Q|=(1−u)^(n/2), the absolute derivative is n(1−u)^(n/2−1)/(2|u|). The product |u_k|=n from the constant coefficient, and product (1−u_k)=P_n(1)=2^{n−1}. Multiplying derivatives gives n^{m−1} 2^{−m+(n−1)(n−2)/2}, exactly the formula. All roots are real and distinct, so its sign is positive. This computation uses no unproved root equidistribution. An independent integer Sylvester-resultant/Bareiss replay confirms the formula on all twenty odd orders 3..41; first values n=3,5,7 give 1,80,200704.

Three archive lenses: [real-fold covering obstruction](https://github.com/eliottcassidy2000/math/commit/6cdf5d39e624856085c6185372f74a9196ff3825) warns that a folding quotient must retain its full root orbit; [toral singular-index cyclotomy](https://github.com/eliottcassidy2000/math/commit/7faa847959cac946a98f6f2d2cda924b1fae32c5) isolates divisor marks rather than a prime-only label; [cyclotomic specialization of Eisenstein](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) makes the residue reduction rather than its real picture the relevant test. The peer's [odd-apex real-fold discriminant](https://github.com/eliottcassidy2000/each-problem/commit/d352243f045db754502383cd20346254074ce501) similarly extends a seven-specific numeral to every odd order, while this tangent-squared transform has an additional exact power-of-two discriminant cost. The result complements the previous denominator prime-power alias, not a Hamilton gap sieve.
