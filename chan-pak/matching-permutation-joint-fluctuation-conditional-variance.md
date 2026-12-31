# The two permutation-packing fluctuation scales are dependent

Builds on the [complete-overlap triangle-packing permutation chart](https://github.com/eliottcassidy2000/proven-conjectures/commit/333a084d7de4ae608e6dcac0c2fa86aff54c98d1). Let I be the inversion number of a uniform permutation of m, W its distance-minus-one weighted inversion number, and put G_m=(I-E I)/m^(3/2), Z_m=[W-(m-2)I/2-E(W-(m-2)I/2)]/m². Their joint limit (G,Z) has Var G=1/36 and Var Z=1/288. Despite E[Z|G]=0, they are **not independent**:
```
E[Z² | G] = 1/288 + (36 G²-1)/3600,
Cov(G²,Z²) = 1/64800.
```

## Joint limit on one noise

Represent ranks by independent U_i uniform on [0,1]. The linear Hoeffding projection of G_m is m^(-3/2) Σ_i(m+1−2i)(U_i−1/2); the degenerate part has L² norm O(m^(-1/2)). Let g(t,u)=(1−2t)(u−1/2). With s(x)={x}−1/2 away from integers and s(0)=0, the residual is exactly Z_m=(1/(2m))Σ_(i≠j) K((i/m,U_i),(j/m,U_j)), where K((t,u),(t',u'))=s(t'−t)s(u'−u). The normalized difference of the two weighted inversion counts cancels the linear projection.

Let X be real isonormal noise on the closed torus subspace with both Fourier coordinates nonzero, T the integral operator of K, and I₂ the second Wiener integral (I₂(e⊗e)=X(e)²−1 for unit e). The joint limit is (X(g), I₂(K)/2) **on the same X**, rather than on two independent copies. For a finite Fourier bank including truncations of both g and K this follows from the multivariate triangular-array CLT: products of distinct modes have the requisite covariance by exact orthogonality on i/m for all sufficiently large m, and individual terms are uniformly O(m^(-1/2)). Subtracting the diagonal yields the Wick quadratic. Truncation of g is controlled by independent U_i and the Riemann-sum limit of its squared approximation error; truncation of K is controlled by shared-endpoint degeneracy and the Riemann-sum limit of the squared gap weight. These give L² upper bounds tending to zero in limsup m, justifying the joint limit. For the sawtooth and its finite Fourier sums the relevant squared functions are bounded and Riemann-integrable.

## Conditional variance

Write σ²=||g||²=1/36 and e=g/σ. The two antisymmetric one-coordinate operators imply <e,Te>=0, since g is a product of two one-coordinate functions. Set b=Te; then b is orthogonal to e. Split X into A=X(e)=G/σ and the independent orthogonal noise Y. The Wick quadratic becomes Z=A Y(b)+Z₀, where Z₀ is a centered quadratic in Y. Its covariance with Y(b) is zero by parity. Consequently E[Z|G]=0 and E[Z²|G]=Var Z+(A²−1)||b||².

On torus frequencies k,l nonzero, the eigenvalues are −1/(4π²kl), and |ĝ(k,l)|=1/(2π²|kl|). Thus ||Tg||²=(Σ_(k≠0) k^(-4))²/(64π⁸)=1/129600 and ||b||²=1/3600. Also Var Z=||K||²/2=1/288, by the sawtooth norm, and Var G²=2σ⁴, giving the asserted covariance. This concerns the complete-overlap matching chart, not unrestricted tournament Hamilton counts.