# S6259 — Determinant modulus has n distinct OU decay rates

Source: [Lamperti determinant OU](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lamperti_determinant_ou_20261128/README.md). For a stationary standard complex n×n matrix OU process G_s with entry covariance e^(-|h|/2), the source proves det(G_s) is one eigenobservable. The real intensity D_s=|det G_s|² is not. Its exact normalized two-time moment is
E[D_s D_(s+h)]/(n!)² = sum_{j=0}^n e^(-j|h|).
Thus Cov(D_s,D_(s+h))=(n!)² sum_{j=1}^n e^(-j|h|); every nonconstant OU rate 1,...,n has exactly the same energy. The normalized integrated correlation on h>=0 is H_n/n. This is not a continuous-time extreme-value law.

Proof. Write G'=rho G+sqrt(1-rho²)Z, rho=e^(-|h|/2), independent standard circular noise Z, x=rho². Multilinear expansion by selected rows and columns yields
E[|det G'|² |G]=sum_{r=0}^n x^r(1-x)^(n-r)(n-r)! sum_{I,J: |I|=|J|=r}|det G[I,J]|².
All unequal noise supports vanish by coordinatewise phase symmetry; each complementary Gaussian determinant has squared moment (n-r)!.

For a fixed r-column block X, conditional E[D|X]=(n-r)! det(X*X) by Gram-Schmidt over fresh columns. Row symmetry and Cauchy–Binet imply the mean of its particular squared r-minor times D is (n-r)! E[det(X*X)^2]/binom(n,r). Rectangular Gaussian Gram-Schmidt expresses det(X*X) as independent Gamma(n),...,Gamma(n-r+1), so its square mean is product_{j=0}^{r-1}(n-j)(n-j+1). Dividing by E D=n! gives r!(n+1)/(n-r+1); the formula includes r=0 with empty determinant 1. Substituting, the normalized joint moment becomes
sum_r binom(n,r) x^r(1-x)^(n-r) (n+1)/(n-r+1)= (1-x^(n+1))/(1-x),
by the binomial theorem (multiply by 1-x and shift n-r+1). At x=1 use continuity. For the OU semigroup the polynomial intensity decomposes orthogonally into even real Hermite orders 0,2,...,2n; uniqueness of the finite exponential expansion gives the claimed equal energy at the n distinct nonzero rates.

Exact check: expand the binomial polynomial at n<=30, using integer arithmetic, and confirm every coefficient 0,...,n equals 1. No fitted relaxation model and no determinant tail assumption needed.

Three archive lenses: [metagraph relaxation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/reversible_markov_s295.out), [score read](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [halved spectral entropy](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c). Hadamard's [extreme marked scores](https://github.com/eliottcassidy2000/each-problem/commit/f9368d6f4e97f15016269d4768fdd0e1058bb305) separates independent marks from extreme position. Here the eigenobservable and its squared modulus do not have the same clock; a continuous extreme law still requires temporal excursion analysis.