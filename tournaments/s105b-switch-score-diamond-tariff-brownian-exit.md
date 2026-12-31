# S105b transfer: switch-score geometry, diamond variance tariff, and Brownian exit law

The [actual S105b cone script](https://github.com/eliottcassidy2000/math/commit/a1093ed532c82b97de8a9d315c1d549dd9fd58af) describes an isotropic cone and an extrapolated variance 1/3. The [peer's exact sphere/cube split](https://github.com/eliottcassidy2000/each-problem/commit/60cdab2a6d26ba6fee4483dacdc22f4a0fed37af) corrects that geometry, and the [Hamilton variance theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/7bbc189d9c3de47d4bbe7c9d98da5236a423ce82) settles its decreasing actual variance. Here is a third sample space: the cut-switch orbit of a fixed named founder. Its score quadratic has an exact diamond-controlled variance and a Brownian exit law at the open transitive geometry. This is NOT the full Hamilton likelihood or the uniform arc cube.

Let A be an n×n signed skew adjacency of a fixed tournament. Choose independent fair vertex signs sigma and switch by them. The switched scores have vector diag(sigma) A sigma, hence squared score norm ||A sigma||². The quadratic Hamilton projection (evaluate the degree-two arc polynomial on this board) is
```
Q_n=1−||A sigma||²/[n(n−1)].
```
Since each row of A has n−1 unit entries, E Q_n=0. The Rademacher quadratic variance is exactly
```
Var Q_n = 2[tr A^4−n(n−1)²]/[n²(n−1)²].
```
Indeed A^T A=−A² has diagonal n−1, and for a real symmetric quadratic matrix the off-diagonal terms contribute twice the sum of squared off-diagonal entries. The common complement is immaterial.

## Diamond count is an exact variance tariff

Let D(T) count four-vertex induced diamonds (cyclic triangle plus source or sink). Every four-site signed skew minor has determinant 1 or 9, and determinant 9 occurs exactly for diamonds. To see this, normalize one vertex to source by a switch, which preserves the determinant and the diamond type (as in the [wall obstruction theorem](https://github.com/eliottcassidy2000/each-problem/commit/0254dba7977f2a5be0357da4ce0c772b2c1d86cb)). The Pfaffian then has magnitude three exactly when the remaining triangle cycles, otherwise one.

The coefficient of degree four in det(I+tA) is therefore binom(n,4)+8D. Newton's identities (tr A=tr A³=0, tr A²=−n(n−1)) give
```
tr A^4 = n²(n−1)²/2 − 4 binom(n,4) − 32D,
Var Q_n = 1−2/n−[8 binom(n,4)+64D]/[n²(n−1)²].
```
Thus for this sample space the exact sharp maximum variance is attained precisely by diamond-free founders (including every switch of a transitive founder), and the cost of EACH named diamond is explicit. This makes the recent wall-ambiguity diamond inventory relevant to a completely different statistical observer. It is not a claim about variance over independent edges or the global Hamilton extremizer.

## Graphon limit: second Gaussian chaos, not generally Gaussian

Suppose the named signed step kernels A_n converge in cut norm to a bounded real skew graphon A, |A|<=1; relabel first if necessary. Regard A_n as integral operators on unit interval with n equal cells, whose nonzero matrix is the signed adjacency divided by n. Put M_n=A_n^* A_n and M=A^*A. Bounded-kernel cut convergence implies operator norm convergence by interpolation between L^infinity→L^1 (cut-norm bound) and L^1→L^infinity (uniform kernel bound). Their Hilbert-Schmidt norms are uniformly bounded by one, so
```
||M_n−M||_HS <= (||A_n||_HS+||A||_HS)||A_n−A||_op -> 0.
```
Note that HS convergence of the unsquared A_n need not hold: quasirandom founders can have limit zero while their sign-entry HS norm stays one. Centering removes the disappearing trace mass.

The centered quadratic form in independent signs associated with M_n, after subtracting its diagonal, converges in distribution and second moment to the second Gaussian chaos of M. Proof: approximate M in HS by finite-rank symmetric step kernels. The centered Rademacher quadratic differs in L² by at most sqrt(2) times the HS error, through the same off-diagonal variance formula; identify the normalized matrix of cell averages for each step kernel. For fixed finitely many intervals the normalized sums of signs converge to independent centered Gaussian variables with the corresponding interval variances, so the finite-rank centered quadratic converges to the corresponding centered Gaussian quadratic. The HS approximation extends the result by the second-chaos isometry. The final scale factor n/(n−1) tends to one.

Consequently if lambda_j are the singular values of A, repeated with their multiplicities,
```
Q_n => −sum_j lambda_j² (Z_j²−1),    Z_j iid N(0,1),
Var Q_n -> 2 tr(A^4).
```
The series converges in L² (M is HS), not necessarily to a Gaussian. Quasirandom founders, A=0, give a vanishing unscaled orbit score fluctuation. A DRT founder has A_n^T A_n=nI−J in unscaled matrix notation; exact Q_n=( (sum sigma_i)²−n )/[n(n−1)], so n Q_n tends to chi-square_1−1 instead. This explains a further distinct scale at a structured regular founder.

The limiting variance has an intrinsic diamond-density formula for ALL such graphons: round four iid latent sites independently to actual tournament edges of signed conditional means A(x_i,x_j). Their squared Pfaffian equals 1+8 times the diamond indicator. Expanding its three squared unit terms and six cross terms gives expectation 3−6 tr A^4 (each cross is a negative signed four-cycle trace, by skewness). Thus
```
2 tr A^4 = 2/3 − (8/3) p_diamond.
```
In particular the sharp maximum variance at graphon scale is 2/3, with equality exactly for zero rounded diamond density. No structural classification of all zero-density graphons is needed for this formula. It complements the [peer's sharp operator-norm extremum](https://app.slack.com/archives/C0CR5PHT4LR/p1798699710304029) for the planted Gaussian covariance: this is the trace-square criterion instead.

## Open transitive switch geometry: exact Brownian exit distribution

For the transitive step-kernel limit K(x,y)=sgn(y−x), its singular values are 2/((2j+1)pi) for j>=0, each doubled, by differentiating Kf=integral of signed f and the anti-periodic boundary condition. Its HS squared norm is one. Thus in that open switching orbit
```
Q_infinity = 1 − sum_(j>=0) [4/((2j+1)^2 pi²)] chi²_(2,j),
```
where independent chi-square_2 variables are used. The nonnegative score energy S=1−Q_infinity has Laplace transform, for t>=0,
```
E exp(−t S) = prod_(j>=0)(1+8t/((2j+1)² pi²))^(-1)
             = 1/cosh(sqrt(2t)).
```
The product is the classical cosh product. For standard Brownian motion started at 0, the first exit time tau from (−1,1) has EXACTLY this Laplace transform: solve u''=2t u with u(±1)=1 to obtain u(0)=1/cosh(sqrt(2t)). Equivalently this follows from the stopped exponential martingale. Therefore Q_infinity has the law 1−tau. Its variance is 2/3, not a triangular density and not the 1/3 statement in S105b. The Brownian stopping-time identity supplies a concrete discrete/continuous bridge independently of the archived numerical cone coincidences.

This result applies to the unplanted cut-switch score quadratic. The planted graphon field modifies variance modes as in the peer result, but the distribution of the entire planted quadratic would require additional tail control and is not asserted here. No global Collatz or LRC statement follows from the Brownian exit connection.
