# S96: recover hidden symplectic coupling from the normalized first and second q-jets

**Proved for the finite symplectic sector polynomials, not an F1 construction of Sha.** [Session96](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session96_sha_pairing_growth_20261029/README.md) decomposes Lagrangian count across a 2m and 2n symplectic direct sum into coupling-rank sectors C_r(q)=I_{m,m−r}(q)I_{n,n−r}(q)|Sp_{2r}(F_q)|. The raw r>0 sectors vanish at q=1. We give exact normalized derivative observables that recover the hidden rank without retaining an entire polynomial.

Let D_r(q)=C_r(q)/(q−1)^r. It is a genuine polynomial with nonnegative coefficients:
[
D_r(q)=q^{r^2}{m\brack r}_q{n\brack r}_q
\prod_{i=r+1}^m(1+q^i)\prod_{i=r+1}^n(1+q^i)\prod_{i=1}^r[2i]_q.
]
This follows directly from the source's isotropic Grassmann formula and the symplectic group order. In particular D_r(1)=2^{m+n-r}r! binom(m,r)binom(n,r), the inherited leading coefficient.

Interpret normalized coefficients as a probability distribution for the polynomial exponent E. Its exact mean is
[
\mathbb E E = \frac{m(m+1)+n(n+1)+2r(m+n−1)}4.
]
The q-binomial factors are uniform subset inversion polynomials of degrees r(m−r), r(n−r), hence have half-degree means. Each factor 1+q^i supplies mean i/2, each [2i]_q supplies (2i−1)/2, and the monomial shifts by r². Adding cancels all quadratic r terms, leaving the displayed affine function. Thus for fixed nontrivial m,n, the single normalized derivative D'_r(1)/D_r(1) determines r exactly. For an arbitrary nonnegative mixture of normalized sectors with fixed m,n and unknown weights, the same derivative recovers the mean coupling rank under the induced leading-mass probability law, not the whole mixture.

The exact second centered log-derivative is
[
\operatorname{Var}E=
\frac{r(m-r)(m+1)+r(n-r)(n+1)}{12}
+\frac{S_2(m)+S_2(n)-2S_2(r)}4+
\frac{4S_2(r)-r}{12},
\]
where S₂(t)=t(t+1)(2t+1)/6. To prove it, a Gaussian-binomial exponent is the sum of a uniformly chosen r-subset of {0,...,m−1}, minus a fixed offset, whose hypergeometric variance is r(m−r)(m+1)/12. The remaining factors are independent Bernoulli exponents i times a fair bit and uniform exponents 0..2i−1. Monomial shifts add no variance. This gives an all-order second jet including the internal-sector dispersion.

## Thin dictionary
The leading masses D_r(1)/2^{m+n}=r! binom(m,r)binom(n,r)/2^r are precisely counts of partial matchings between named shores of size m,n with weight 1/2 per matched edge. The normalization is a rook polynomial. The hidden mixed sectors of the symplectic direct sum therefore support a literal named partial matching ensemble in the graded q=1 limit; not simply independent left and right thin choices. Keep the deformation degree before taking q=1. For m=n=1, D₀=(1+q)^2 and D₁=q(1+q): their exponent means 1 and 3/2 distinguish the missing coupling even though C₁(1)=0.

The construction complements S92's cyclotomic boundary ideal and S93's mixed-precision clock recovery. It also gives a precise version of the user's one-parent/three-child and paired matrix gluing themes: a coupling grade can be read from a normalized derivative, rather than lost to an ungraded cardinality. No finite-field q-variable for actual Sha has been supplied, and no Selmer stopping theorem is inferred. Next: characterize which mixtures can be reconstructed from finitely many normalized jets; exact rank and positivity of the moment map are separate from prime arithmetic.
