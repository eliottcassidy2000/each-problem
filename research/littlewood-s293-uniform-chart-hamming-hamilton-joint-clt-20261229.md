# S293: uniform chart Hamilton height and Hamming weight become independent

Archive [S293 triangular wiggly cube](https://github.com/eliottcassidy2000/math/commit/33498bc66f5f044f208bcd6ef9b96b12ad5e7344) suggests that Hamilton path count measures how many free tiles were flipped. Fix the uniform directed Hamilton-spine chart, with independent signs x_e=+1 for a forward free pair and −1 for a reversed free pair. Let b=binom(n−1,2), W=(b−Σx_e)/2 be Hamming weight, H be the tournament Hamilton count, μ=n!/2^{n−1}, and X=H/μ. Then
`( sqrt(n/2)(X−1), (W−b/2)/(sqrt(b)/2) ) => independent standard normal random variables`
as n→∞. In particular Pearson correlation Corr(H,W)=O(n^−1/2)→0. This is for uniform marked chart words, not a sweep over unweighted classes with unspecified chart representatives. Hamilton *mean* and chart minimum feedback distance are different observables.

## L4 bound and chart size bias

Use the [full-uniform Hamilton Walsh-energy theorem](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). Under full independent edge signs, Z=X−1 has only even Walsh levels. For level 2k its L² energy E_{2k}≤(4/n)^k/k!, and its degree-two projection is
`P=1−||s||²/[n(n−1)]`
for signed score vector s (out minus in). Rademacher hypercontractivity for degree 2k gives ||Z_{2k}||_4≤3^k sqrt(E_{2k}). Summing levels shows ||Z||_4=O(n^−1/2), ||Z−P||_4=O(n^−1). These are actual uniformly summed tails, not fixed-degree extrapolations.

Let ℙ_0 be full labeled law and ℙ_ch the pinned chart law. For any class-invariant statistic f, E_ch f=E_0[X f], because conditioning the named Hamilton path weights each tournament isomorphism class proportionally to its number of Hamilton orders. Both Z and P are such invariants, so by Cauchy–Schwarz and bounded E_0 X²,
`E_ch (Z−P)² ≤ ||X||₂ ||Z−P||₄²=O(n^−2).`
Also E_ch Z=E_0 Z²=2/n+O(n^−3) by the previous variance formula, and
E_ch Z²=E_0 Z²+E_0 Z³=2/n+O(n^−3/2).
Consequently Var_ch Z~2/n.

In the chart write s=a+B_F x with signed incidence matrix of free pairs and a=e_0−e_(n−1), contribution of the pinned directed path. The degree-one term of P on the chart is −2 a^T B_F x/[n(n−1)]. Since W=b/2−(Σx)/2,
`Cov_ch(P,W)= a^T B_F 1/[n(n−1)]=2(n−2)/[n(n−1)].`
Each endpoint has n−2 free contacts and their mutual pair contributes twice to the endpoint difference. The quadratic part of P contributes zero by independent centered signs. The residual covariance has absolute value at most ||Z−P||_2 sqrt(Var W)=O(1), since Var W=b/4. Divide by sqrt(Var Z Var W)=Θ(sqrt n) to get Corr(H,W)=O(n^−1/2). This bound is not claimed sharp; the exact degree-two score contribution alone is much smaller.

## Joint central limit

We use an independent set of signs on the n−1 pinned pairs to couple the chart score with a uniform full-cube score, leaving the free signs and W unchanged. If B is the full signed incidence matrix, the random full score is B y and the coupled chart score replaces the spine signs in y by +1. In the squared score's off-diagonal quadratic sum, only pairs of incident edges having at least one pinned edge are changed; there are O(n²) of them with bounded coefficients. The changed terms include centered quadratic monomials with squared sum O(n²), a linear endpoint term with squared sum O(n), and constants of size O(n). By orthogonality of distinct Rademacher monomials, the L² difference of the two squared scores is O(n). So their normalized P statistics differ by O_L²(n^−1/2) after multiplying by sqrt(n/2). The previous residual bound gives the same for chart Z in place of chart P.

For full-cube signs define the centered off-diagonal score quadratic
`Q(y)=−sqrt(n/2) y^T(B^T B−2I)y/[n(n−1)]`
and the unit linear free-weight variable L(y)=Σ_free y_e/sqrt(b) (its negative equals the standardized W−b/2). Replace the independent signs by independent standard Gaussians one at a time. For any fixed linear combination tQ+uL, its dependence on one input is A+y_e L_e, since the matrix of Q has zero diagonal. The coefficient L_e has a deterministic O(1/n) part from L and a sum of at most 2(n−2) independent centered variables with coefficients O(n^−3/2) from Q. Its third absolute moment is O(n^−3): its variance is O(n^−2) and fourth moment O(n^−4), uniformly also in the partially replaced ensembles. Taylor expand the characteristic-function test at A; the first two moments of the two input laws agree, and the third-order remainder is O(n^−3) per replacement. O(n²) replacements thus incur O(n^−1) error. This proves joint limit equivalence to the Gaussian case by Cramér–Wold.

For independent Gaussian g, BB^T=nI−J has rank n−1 with positive eigenvalue n. Hence ||Bg||²=n·χ²_(n−1), realized as n times squared norm of the orthogonal projection onto the row space of B. The diagonal correction 2||g||² has centered fluctuation O_L²(n); after normalization by sqrt(n/2)/[n(n−1)] it tends to zero. Thus Q(g) has the usual centered chi-square CLT at that scale. L(g) is the scalar projection along its unit free-sign direction u. Choose one row-space unit coordinate parallel to the row-space projection of u (or arbitrary if it is zero). The remaining n−2 row-space Gaussian coordinates are independent of L(g); deleting the one square contributes only O_P(n^−1/2) to normalized Q. The chi-square CLT then gives asymptotic independence from L. Transfer back to sign inputs and to the chart by the preceding L² bounds. This proves the joint law.

The archive's near-perfect Hamming-weight correlation may describe some small or differently weighted census; it is not persistent in the uniform triangular chart. This result is also not about the exact set of attainable H values.

Three archived lenses: [score-square Walsh tail and CLT](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), [exact chart entropy via H-size bias](https://github.com/eliottcassidy2000/proven-conjectures/commit/c83ea3908b4ca11dc4f0feda09aff362fce57f57), and [feedback arc height vs Hamilton geodesic](https://github.com/eliottcassidy2000/proven-conjectures/commit/a3a59b9b0685a56013d25b5712a11458a4c079d2). Holding the spine changes low-degree score terms only by a boundary contribution, while the main fluctuation is quadratic and asymptotically independent of the free-bit linear weight.
