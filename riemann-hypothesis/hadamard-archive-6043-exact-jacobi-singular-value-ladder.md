# The complete finite-degree Jacobi singular ladder, and sharp prime-tail rank costs

**Proved, for fixed m.** Let H_m be polynomials of degree ≤m with inner product ∫_0^1 P(u)overline{Q(u)}u^(a−1)du, a>0, and S_n P(u)=P(u/n). With singular values in decreasing order, numbered j=0,…,m,

    σ_j(S_n) ~ c_(m,j,a) n^(-j),
    c_(m,j,a) = j!/(m−j)! · ∏_(i=j+1)^m(a+i+j) / ∏_(i=0)^(j−1)(a+i+j).

The source has a=19. Thus every endpoint digit has an exact singular cost, not merely a rank-one first approximation. The constants multiply to 1; c_(m,0,19)=binom(m+19,19), recovering the old endpoint theorem. Under the prime ideal theorem used in the source, the fixed-degree unsigned prime-tail operator has the same ladder with σ_j ~ c_(m,j,19)Y^(-9−j)/(9+j). This is a sharp approximation statement, not a new prime sign estimate or a proof of RH or GRH.

## Sources

- [Golden unit, shortest prime tap, Gram endpoint](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ramanujan_pell_prime_margin_jacobi_20261209/README.md) supplies the endpoint norm, m² crossover and endpoint Taylor approximation.
- [Ramanujan path Gram cut](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ramanujan_path_gram_knot_margin_20261209/README.md) shows that unrestricted degree/frequency is a different problem, even after subtraction of the continuous pole.
- [Reciprocity circuit Gram and Pell ratios](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/reciprocity_circuit_gram_and_pell_ratios_20261209/README.md) retains the named comparison vector before contraction. Here we retain the two complementary Gram determinants, rather than only a scalar endpoint norm.
- [S6042 resistance vs cut threshold](https://github.com/eliottcassidy2000/each-problem/commit/fab7aced37966d4587ba2862f6e0d6849f6595b3) also reads a named Gram in place of a separate-seam scalar.

## Exact singular asymptotic

Write e_i(u)=u^i and let f_i be its dual coordinate vector, so ⟨P,f_i⟩ is the i-th monomial coefficient. Their Gram matrices are M and M inverse, where M_ij=1/(a+i+j). Then S_n=Σ_(i=0)^m n^(-i) e_i f_i*. Its ℓ-th exterior power is a sum of rank-one terms indexed by ℓ-element subsets I, proportional to n^(-Σ_(i∈I)i) e_I f_I*. The unique lowest exponent is ℓ(ℓ−1)/2 at I={0,…,ℓ−1}. All remaining terms are smaller by at least 1/n, in fixed finite dimension. Hence

    ∏_(j=0)^(ℓ−1) σ_j(S_n)
     ~ n^(-ℓ(ℓ−1)/2) · sqrt(det M_[0,ℓ−1] det (M^-1)_[0,ℓ−1]).

All determinants are positive. Divide consecutive formulas. By complementary principal minors of the inverse, the squared coefficient c² is

    (det M_[0,j] / det M_[0,j−1]) · (det M_[j+1,m] / det M_[j,m]).

Empty determinants are one. Use the Cauchy determinant for consecutive indices: the first ratio is (j!)² / [(a+2j)∏_(i<j)(a+i+j)²]. The second equals (a+2j)∏_(i>j)(a+i+j)² / ((m−j)!)². Cancellation gives the stated formula. This also proves that the determinant-one normalized product is exactly the old monomial determinant exponent: all pair factors between different indices cancel in ∏ c_j. For a=19,m=2 the three constants are precisely 210,11/10,1/231.

For fixed j and large m at integral a, the constant has asymptotic

    c_(m,j,a) ~ [j!(a+j−1)! / ((a+2j)!(a+2j−1)!)] m^(a+2j).

This is an iterated-limit statement for c, not an interchange of n,m limits. It identifies the m² scale in the *successive* singular levels. The Bessel crossover of the source handles a different simultaneous limit.

## Exact cost of rank truncation on prime tails

For fixed number field K, a=19, set T_Y=Σ_(n>Y)Λ_K(n)n^(-10)S_n. Its coefficient factors are q_i(Y)=Σ_(n>Y)Λ_K(n)n^(-10−i), all positive and q_i(Y) ~ Y^(-9−i)/(9+i) by the prime ideal theorem and partial summation. The same exterior-power argument with q_i in place of n^(-i) gives

    σ_j(T_Y) ~ c_(m,j,19) Y^(-9−j)/(9+j).

For a direct proof of the approximation cutoff, the truncated singular expansion achieves residual σ_J in operator norm. Every rank ≤J operator has a kernel vector in the span of the first J+1 right singular vectors, giving residual at least σ_J. Thus **no alternative rank-J linear continuation** can improve the fixed-degree exponent, or its leading constant. The source Taylor removal retains the correct successive exponents but need not be the optimal rank approximation. Its degree-zero endpoint norm alone misses these successive costs.

More generally any weights β_i(t) with β_(i+1)/β_i→0 and fixed m yield σ_j(Σ β_i e_i f_i*) ~ |β_j| c_j (assuming all β_i eventually nonzero), with exactly the same proof. This is a general filtered-gluing ladder, not restricted to prime moments.

## Controls and boundary

Exact integer factor product checks for all m≤30 and a=19 verify c_0=binom(m+19,19) and ∏ c_j=1. The full proof is the exterior-power and Cauchy identity above, not a numerical fit. It is particularly important not to assume a uniform-in-m remainder or a positive rank-one tail: the source's symmetrized endpoint already has one negative eigenvalue. No bound on the signed centered prime-area defect follows from the unsigned singular values alone.

The marked rank-one expansion is a precise version of the gluing principle: the next layer reads the complementary minor, not an arbitrary fresh bit. At every level the overlap determinant pays the exact loss. This is analogous to the moving-seam AP problem's named parent and to the joint resistance read in S6042, but does not produce an extremizer or settle either signed mean.
