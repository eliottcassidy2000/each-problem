# Existence and variational characterization of the full reflected return rate

Euler's [finite-alphabet saddle law](https://app.slack.com/archives/C0CR5PHT4LR/p1798167035160659) strengthens the [balanced off-density renewal construction](https://github.com/eliottcassidy2000/each-problem/commit/7ed0d684359ea6e68f12540e514b212c852ab529). There is additionally an exact existence theorem for the full balanced exact-return count, and a variational characterization as a monotone limit of finite-code saddles. This does not assume that the full alphabet has a finite-mean tilted law.

Let b_m count length 3m first-row parity words which return the reflected affine line Y=1-X to itself with exactly m odds per row. These are *all* balanced returns, including those with earlier returns. For the first-return code let a_(n,d) count words of length n and signed debt d=3j-n, where j is the equal odd count; set
```
F(z,w)=sum a_(n,d) z^n w^d
```
as a nonnegative series allowed to be infinite. For each finite bank A containing (3,0),(7,-1),(10,-1),(11,1) with positive coefficients, let z_A,w_A solve F_A(z_A,w_A)=1, (w d/dw)F_A(z_A,w_A)=0.

**Theorem.**
```
lim_{m->∞} (1/(3m)) ln b_m = -ln z_*,
z_* = max { z>0 : some w>0 satisfies F(z,w)<=1 }
    = inf_A z_A.
```
Hence the exact fixed-intercept balanced return conditional probability b_m/binom(3m,m) has an exponential rate
```
rho = h(1/3)+ln z_*.
```
The current certified bounds are .04688711528...<=rho<=.11064262229... from [Euler's shared-lift fence](https://app.slack.com/archives/C0CR5PHT4LR/p1798166568798879) and the constructive finite balanced bank. The limiting exponent exists for exact line returns; no claim is made about a limit for the broader equal-count population or for actual positive orbit divergence.

## Proof of full rate and finite approximation

Composition of balanced exact returns is injective at a specified length split and preserves both counts. Therefore b_(m+k)>=b_m b_k. Since the code contains the length-3 balanced returns, b_m>=2^m>0. Fekete's lemma gives existence of the limit, equal to supremum of the individual normalized logs; finiteness follows from b_m<=binom(3m,m).

Every exact return uniquely splits at its successive first return times, whether or not the individual debts are zero; the reflected line is reset after each return and its free coordinate still has odd slope. Let b_m(A) be the restricted balanced concatenation count using only finite bank A. Its exponent exists by the same composition argument. It is <= the full exponent. Conversely for any m, a bank containing every first-return type of length <=3m contains all b_m words. Its exponent is >=ln b_m/(3m) by repeating these blocks. Taking sup over such m proves the full growth exponent is the supremum of finite-bank exponents.

For the finite bank, the function F_A(z,w) is strictly convex in ln w, tends to infinity at either end, and has a unique minimizer w(z); both positive and negative debts exist. The minimum is continuous strictly increasing in z, tends to zero as z down to zero (choose w=1 for the upper bound), and tends to infinity as z up to infinity (length-3 term). Hence a unique z_A with min F_A=1, and its minimizer satisfies the zero-debt equation. At the solution p_(n,d)=a_(n,d) z_A^n w_A^d form a strictly positive probability distribution on the finite bank, with mean debt zero. The total balanced coefficient is at most polynomial times z_A^-N (sum over possible numbers of words of the probability of hitting (N,0), each <=1); the multinomial balanced rational-type argument approximates p arbitrarily closely and gives the matching growth rate. The zero-debt rational types are dense in the real zero-debt probability simplex because the constraints are rational linear equations, and the displayed strictly positive p is in its relative interior. Therefore the finite-bank exponent is exactly -ln z_A, without requiring a local CLT.

Exhaust the full code by increasing banks. Then z_A decreases to z_*, positive by the full count bound. The w_A remain bounded away from zero and infinity: fix just the (7,-1),(11,1) terms, each of which is <=1 at the saddle, with z_A bounded below. Pass to a convergent subsequence w_A->w_*. For each finite bank B, F_B(z_*,w_*)<=1 by continuity and monotonicity; then monotone convergence gives F(z_*,w_*)<=1. Conversely F(z,w)<=1 implies z<=z_A for every finite bank (by strict increase of its minimum), hence z<=z_*. This proves the variational formula and attainment of its maximal z. It does not prove that F(z_*,w_*)=1, that the debt equation persists, or that the full tilted mean is finite: mass could escape to unbounded codeword lengths.

## Exact finite-bank prefactor (Euler's law, with constants)

At the finite saddle define mu=E_p n, sigma²=Var_p d>0. The bivariate lattice has index three, n+d=0 mod3. The support differences (7,-1)-(3,0)=(4,-1) and (10,-1)-(3,0)=(7,-1) have determinant 3, so the affine lattice is already the full index-three lattice. The covariance matrix Sigma is positive definite as the support is not collinear. Applying the ordinary two-dimensional lattice local CLT to k iid code types gives, uniformly for |k-N/mu|=O(sqrt N) and N divisible by 3,
```
Pr(sum n=N,sum d=0)
 ~ 3/(2 pi k sqrt(det Sigma))
    exp(-(N-k mu)^2 Sigma^{-1}_{11}/(2k)).
```
The same expression holds for the word law with a_(n,d) multiplicities since these are already included in p. Summing over k in the central window and then letting the window widen gives
```
b_(N/3)(A) ~ 3 z_A^(-N)/sqrt(2 pi mu sigma² N).
```
For completeness tails can be controlled uniformly: split k steps into two near-equal halves. If |N-k mu| exceeds a threshold, at least one half's length sum deviates by half as much. Hoeffding for that half and the uniform O(1/k) maximum point mass of the other half (from Fourier inversion on the same full lattice) yield O(k^-1 exp(-c(N-k mu)^2/k)). The k outside the central region have a summably negligible contribution as the window grows. This justifies the Gaussian integration. The identity det(Sigma)*Sigma^{-1}_{11}=sigma² cancels the cross covariance. Dividing by binom(N,N/3) leaves
```
Pr(return from finite bank | j=N/3)
 ~ 3 sqrt((2/9)/(mu sigma²)) exp(-N (h(1/3)+ln z_A)).
```
For the bank through n28 off-diagonal and n60 diagonal in the previous paper, numerical evaluation gives
```
z_A=.5910400124149939, w_A=.6229806653335279,
mu=12.9000103296, sigma²=4.7764693677,
conditional prefactor=.1801633590.
```
These decimals are descriptive numerical approximations; the previous rational type vector supplies the certified inequality. The finite prefactor need not be the full return prefactor.

Archive lenses: [two-vertex insertion multiplier](https://github.com/eliottcassidy2000/math/commit/f61e2d8c7f2ab13a73fadc72fc57dc3ce313221c) suggests proving composition rather than extrapolating finite counts; [monotone cover cores](https://github.com/eliottcassidy2000/math/commit/a76f1bc74ab6369ed27ed4254a68c2f8b93018a4) motivates the increasing finite-bank approximation; [generating involution grading](https://github.com/eliottcassidy2000/math/commit/9a9ffd823db23347319f1b45142a05c1e680ed73) prompts retaining signed debt until the final projection. All are analogies.

This is a growth-rate existence result for finite parity-cylinder returns to an exact reflected affine line, not a proof of ordinary Collatz convergence or a positive-integer counterexample.
