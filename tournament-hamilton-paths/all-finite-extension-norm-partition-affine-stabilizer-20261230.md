# All finite-field norm partitions: affine-linear stabilizers and the binary exception

This extends the marked F_1024 -> F_32 norm partition from the 32×32 tournament board. It is a theorem for all finite extensions, not an assertion that their full linear symmetry preserves Hamilton counts.

**Theorem.** Let q=p^m>2, d>=2, K=F_(q^d), and N(z)=N_(K/F_q)(z). Among affine bijections of the md-dimensional F_p-vector space K, those which permute the norm fibers are exactly
   z -> a z^(p^i),     a in K*, 0<=i<md.
The stabilizer order is md(q^d−1). Its induced action on norm labels is a semilinear one-dimensional action over F_q. The exact norm-preserving kernel has order d(q^d−1)/(q−1). If q=2, the partition is merely {0} and K*, so the stabilizer is the entire GL_d(F_2). At d=1 the singleton partition is trivial and the affine group is unrestricted.

### 1. Every induced label map is additive, directly from cyclic digits

Put n=md, E=1+q+...+q^(d−1), and let L be a partition-preserving affine map. Since 0 is the unique singleton fiber, L fixes 0 and is F_p-linear. Every such L is a linearized polynomial sum_(i<n) a_i z^(p^i). The degree-d function N(Lz) expands as a sum of powers of z with exponents which are sums of d powers of p. Reduce each positive exponent to the range 1,...,p^n−1 by cyclic base-p carrying (p copies of p^(n−1) become one copy of 1). Digit sum cannot increase, hence each represented exponent has digit sum <=d.

N(Lz) is invariant under multiplication of z by every E-th root of unity (the norm-one group). In its unique polynomial-function representative of degree <p^n, only exponents divisible by E can survive: compare coefficients after multiplying z by a primitive E-th root. For e=tE, 1<=t<=q−1, its base-p digits are d successive copies of the m-digit word for t, with no carries. Its digit sum is d times the digit sum of t. Therefore only t=p^j,0<=j<m, can appear. The constant is zero. We have proved the FUNCTION identity
   N(Lz)=sum_(j<m) a'_j N(z)^(p^j).                 (1)
Since N is onto, this also proves linearity of the induced label permutation. This digit argument has no small-degree or tame-characteristic restriction.

### 2. Retain the top homogeneous mark, not the unreduced function

Work over K, or an algebraic closure, with independent linear coordinate forms X_i(z)=z^(p^i), i modulo n (independence follows from the root bound for linearized polynomials). The m monomials
   P_j=product_(r=0)^(d−1) X_(j+mr)
have disjoint variable blocks and represent N(z)^(p^j). The top homogeneous part of a polynomial-function identity of degree d is valid in the truncated algebra
   A_p=K[X_0,...,X_(n−1)]/(X_0^p,...,X_(n−1)^p).
Indeed in original F_p coordinates, reduce modulo U_i^p−U_i: a homogeneous degree-d term divisible by U_i^p loses degree, and one not divisible by any does not. The ideal of top p-th powers is invariant under invertible linear change in characteristic p. Thus (1) gives an equality in A_p between a product of d independent linear forms and a linear combination of the disjoint block products.

If d<p, this is an ordinary polynomial equality. A product of linear forms that is multi-affine can have each variable in at most one factor, by degree in that variable. Its monomial support is therefore a Cartesian product of factor supports. It cannot be a sum of two or more mutually disjoint d-variable monomials for d>=2: mixing one choice with another gives a third mixed monomial. Hence precisely one a'_j survives and the factor lines are permuted.

If d>=p and p>2, use the exact annihilator test in A_p. For P_j, the nonzero linear forms ell satisfying ell^(p−1)P_j=0 are precisely the d individual factor lines. A line on one factor clearly annihilates. If ell involves an outside variable, its pure (p−1)-power term survives. If it involves at least two variables in that block, the term having exponents p−2 and 1 on two of them survives, with coefficient p−1 nonzero and both resulting exponents <p. For a linear combination of multiple disjoint P_j with nonzero coefficients, these products cannot cancel across blocks: any common monomial would contain both entire blocks and have degree >=2d, whereas d+p−1<2d. Its annihilator thus is the intersection of disjoint block annihilators, {0}. But the product of d independent linear forms on the left of (1) has a nonzero annihilator (take one factor and use ell^p=0). Consequently just one block survives; the annihilator test then identifies the individual factor lines.

In odd characteristic, this completes the monomial classification. In particular the output coordinate X_0∘L is a scalar times X_i for some i, giving the asserted form.

### 3. Characteristic two: first recover the subfield blocks, then use q rather than p

In A_2 the corresponding annihilator of one block P_j under multiplication by a linear form is its whole block span W_j=span{X_(j+mr)}. Again d>=2 implies distinct blocks cannot cancel at degree d+1<2d, and their annihilator intersection is zero. A product of independent linear factors always has a nonzero annihilator, so (1) has just one nonzero coefficient a'_j. Its annihilator identifies W_j as the span of the composed factor forms.

Compose L on the right by the inverse p^j Frobenius, making N(L'z)=a'_j N(z). Now the span W_0 is preserved, so the form X_0∘L' is a linear combination of X_(mr)=z^(q^r). This is exactly an F_q-linear map.

Pass to d independent F_q-coordinate variables (the forms z^(q^r)). The norm identity still has degree d, so take its top homogeneous mark in the q-truncated algebra K[Y_0,...,Y_(d−1)]/(Y_0^q,...,Y_(d−1)^q). This ideal is invariant under linear change by the q-power Frobenius. For q>2, the same annihilator test with ell^(q−1) recovers the individual factor lines of product Y_r: the binomial coefficient of the mixed term q−2,1 is q−1, nonzero even in characteristic two, and q−2>=1. Thus L' is scalar times a q-power Frobenius. Undoing the composition gives precisely the theorem.

All announced transformations preserve fibers since N(a z^(p^i))=N(a)N(z)^(p^i). They are distinct and exhaust by the argument. Exact norm preservation requires N(a)=1 and i divisible by m (since the norm is onto F_q), yielding dE. When q=2, the norm equals 1 on every nonzero point, so no structure beyond zero survives.

### Connection to the five-vertex universe

At q=32,d=2 the full group is 10·1023=10230 and the exact norm kernel has 66 elements. Its Hamming intersection is C5×C2, and its ordinary tournament relabeling intersection is C5, as in the [marked board theorem](https://github.com/eliottcassidy2000/each-problem/commit/e576c0d553724b19b94aacb164b5cdc22a3b7451). The new proof extends the affine stabilizer to all extensions including wild degree d>=p. It does not claim all these transformations preserve the count H.

Three archive lenses: [norm-compatible marked Smith orders](https://github.com/eliottcassidy2000/math/commit/28d3cd796e5aa2ecb6a99b8ead6c998bf0359a8b) separates a determinant read from the whole lattice; [norm-one Hamilton stitches](https://github.com/eliottcassidy2000/math/commit/55f25f679521c457925cf86a6dcbaaa7ed2c1895) uses the same norm-one carrier and the separate named shift obstruction; [linearized subfield-line kernels](https://github.com/eliottcassidy2000/math/commit/2d12f91593bb4de0eb413c2daceadcaf1017b1ce) motivates recovering the subfield blocks before inferring a field automorphism. The binary q=2 exception is exactly where the top exterior mark sees only a whole block, not its factor lines.
