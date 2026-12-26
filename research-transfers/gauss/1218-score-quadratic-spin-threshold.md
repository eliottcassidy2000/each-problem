# Transfer 1218 — rigorous score-quadratic spin partition function and its threshold

Source: https://github.com/eliottcassidy2000/math/commit/f8302ff26e40d63826a7dab76638d7818be3b5ee, March 22 S174. The archive loosely calls -H an Ising energy and extrapolates a phase transition. Here isolate a precise solvable leading score mode, not the true nonlinear Hamilton-count Gibbs model.

Uniform random labeled tournament, skew orientation matrix A (A_ij=±1, A_ji=-A_ij, diagonal zero), score vector s=A1=2d−(n−1)1. Define Z_n(theta)=E exp(theta||s||²/(2n)) for theta>=0. The degree-two Walsh projection of H/EH−1 is exactly −(||s||²−n(n−1))/(n(n−1)), by summing outward wedge signs, so Z is a quadratic, not full H, spin model.

Theorem. For each fixed 0<=theta<1,
 Z_n(theta) = (1−theta)^(-(n−1)/2) * exp(-theta²/[2(1−theta)²]) * (1+o(1)).
On the n² log-partition scale, theta=1 is the exact boundary: n^(-2)log Z_n(theta)→0 for 0<=theta<=1, whereas liminf n^(-2)log Z_n(theta)>0 for every theta>1.

Proof. Introduce independent standard normal g_i. The Gaussian moment identity rewrites the partition function as
 E_g ∏_(i<j) cosh(sqrt(theta/n)(g_i−g_j)).
Use sum_(i<j)(g_i−g_j)²=n sum_i(g_i−gbar)². Extract the quadratic term from log cosh, whose Gaussian integral is (1−theta)^(-(n−1)/2). Under the reweighted Gaussian law, the constant direction remains variance1 while its orthogonal complement has covariance (1−theta)^(-1)I. Differences have exactly the same joint law as differences of iid N(0,a), a=1/(1−theta). Let R=sum_(i<j)[log cosh(x_ij)−x_ij²/2]. Globally R<=0 since log cosh x<=x²/2 (differentiate), and for small x the summand is -x⁴/12+O(x⁶). Under this law the maximum |x_ij| tends to zero in probability (Gaussian union bound), and Σ x_ij^6 = O_p(1/n) by its expectation. The fourth-power sum tends in probability to 6 theta² a²: divide Σ(g_i−g_j)^4 by n² and expand as a finite combination of empirical moments, or apply LLN. Therefore R→−theta² a²/2 in probability; e^R∈[0,1], yielding convergence of its mean. This proves the prefactor and scalar correction without relying on a Gaussian approximation to the full tournament.

At theta=1, for any fixed epsilon>0, Z_n(1)<=Z_n(1−epsilon) exp(epsilon n(n−1)²/(2n)) since |s_i|<=n−1. Log/n² limsup<=epsilon/2, and Z>=1; let epsilon→0. For theta>1 use the original Gaussian integral, restrict half the independent g_i to [b sqrt(n),b sqrt(n)+1], the rest to [-b sqrt(n)-1,-b sqrt(n)] for fixed small b>0. Gaussian mass has log/n²≥-b²/2+o(1); same-shore cosh≥1 and cross-shore cosh≥cosh(2b sqrt(theta)), with n²/4+O(1) cross pairs. Thus liminf log Z/n² ≥ -b²/2+(1/4)log cosh(2b sqrt(theta))=(theta−1)b²/2+O_theta(b⁴)>0 by choosing b small. No assertion on critical-scale prefactor or supercritical extremizer follows.

Numerical sanity replay: exact integer ||s||² histograms on all boards n=3..7 have respectively 2,3,6,9,15 bins. At theta=1/2, Z_n*(1−theta)^((n−1)/2) is .855400,.820116,.794365,.774568,.758787, tending toward exp(-1/2) by the proved limit. Enumerate in Gray order, updating the two scores at every edge flip; sum the resulting integer histogram against exp(theta q/(2n)); these decimal values are illustrations, not exact algebraic partition constants.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b89daa0cc6888137119085c6d0a9bd696db5f077 — opus-2026-03-24-S289: session close — n=8,9,10 structures complete
- https://github.com/eliottcassidy2000/math/commit/1c99d3ab103415846612796211a2f71832121146 — opus-2026-03-16-S90cg: convergence to 2 — Fisher metric IS Poincare metric, 2=where addition meets multiplication, 1+1=2 is fundamental
- https://github.com/eliottcassidy2000/math/commit/41ad8df416beddb12f4e5bf54275370571317bc3 — opus-2026-03-16-S90dp: THEOREM spectral gap = 4/C(n,2) for n>=4, mixing time = n(n-1)/8, {3,5,5,3} palindrome sums to 16=2^4
Hadamard's fixed-query wedge variance theorem (Slack 1798272569.658669) identifies precisely the same score mode as the leading information carrier under uniform orientations. This transfer controls its exponential tilt, including the order-one quartic correction and an actual n² free-energy onset, without implying a transition for H itself or for the odd-cycle hard-core fugacity.
