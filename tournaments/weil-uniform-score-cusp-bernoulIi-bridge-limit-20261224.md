# Uniform critical score classes have an integrated Brownian-bridge triangle law

Chronological entry 4842 opus:2026-10-21:S52 [source](https://github.com/eliottcassidy2000/math/commit/ab550229cf07ad93bdf41a9db642427bb9e565b2), THM-4752. The 25-site Lorentz score embedding gives score energy as cyclic-triangle deficit from the Weyl cusp. Peer Klein's [S115 critical-group score quotient](https://github.com/eliottcassidy2000/each-problem/commit/23029faf20a85926792d5f3cbf352df3556a4824) proves every K_n critical class has a score representative and exactly the minimum-square balanced rotations are realizable. We inherit this all-order discrete classification. New: exact continuous-limit law for the energy of a uniformly sampled critical class. Roots S52 Lorentz/Weyl energy, archival tent Green kernel and Bernoulli torsion ladder, S51 repunit support-versus-mass distinction. Peer Lagrange's reflection-fixed path CLT and Klein's Hodge quotient entropy show why uniform classes are not uniform tournaments.

## Theorem
Uniformly sample one of the n^(n-2) critical score classes of K_n. Let C_n be the cyclic-triangle count of any realizing tournament, well-defined by Klein. Let B be standard Brownian bridge on [0,1], define
    H(t)= integral_0^1 B(u)du - B(t),
    G(t)= integral_0^t H(u)du - integral_0^1 integral_0^v H(u)du dv.
Then C_n/n^(5/2) converges in distribution to -min_{0<=t<=1} G(t), a positive nondegenerate variable. G is the periodic zero-mean integrated bridge, stationary Gaussian with covariance
    Cov(G(t),G(s)) = -B4({t-s})/24,
where B4(x)=x⁴-2x³+x²-1/30; point variance=1/720. All fixed positive moments converge. This is not the measure of a random orientation or a uniformly sampled tournament isomorphism class.

## Exact cyclic energy clock
Represent a uniform critical class by a residue vector r in [0,n-1]^n conditioned sum r_i ≡ M=n(n-1)/2 (mod n); quotient by common rotation. Each class has exactly n such representatives. Choose first n-1 entries independently uniform and determine the last from the congruence. Define s_i(l)=(r_i+l) mod n, R_l=sum s_i(l), h_l=(R_l-M)/n, and E_l=sum(s_i(l)-(n-1)/2)^2 for l mod n. The occupancies c_l=#{r_i=n-1-l} give
    h_(l+1)-h_l = 1-c_l, mean_l h_l=0,
    E_(l+1)-E_l = n(h_l+h_(l+1)),
    mean_l E_l = n(n²-1)/12 = Ebar.
The second equation follows by adding1 to every coordinate and wrapping each n-1 entry to0, which subtracts exactly n from the naive centered square increment. The last is coordinatewise averaging over all n residues. If h_l>=1, h_(l-1)>=h_l-1>=0 so E_(l-1)<E_l. If h_l<=-1, h_(l+1)<=h_l+1<=0 so E_(l+1)<E_l. Hence EVERY global minimum is balanced. Klein's theorem then identifies the minimum as a valid score representative. The triangle formula gives the exact identity
    C_n=(Ebar-min_l E_l)/2.
No need to search arbitrary orientations or condition on a random orientation's scores.

## Functional limit
At l/n put B_n=(sum_{j<l} c_j-l)/sqrt(n), so h_l/sqrt(n)=(1/n)sum_{j=0}^{n-1}B_n(j/n)-B_n(l/n). Use linear interpolation. The first n-1 residue variables can be constructed by discretizing iid U[0,1] variables (reversing the grid to count wrap order). The determined last residue changes the centered empirical process by at most 1/sqrt(n). Thus the [Donsker empirical-process invariance theorem](https://www.jstor.org/stable/2236454) gives B_n => B uniformly in distribution (continuous limit; mesh interpolation does not alter it). Riemann average equals trapezoidal integral since B_n(0)=B_n(1)=0. Therefore the interpolated h/sqrt n converges to H.

Interpolate F_n(l/n)=(E_l-Ebar)/(2 n^(5/2)). The increment equation gives F_n((l+1)/n)-F_n(l/n)=(H_n(l/n)+H_n((l+1)/n))/(2n), the integral of the linear interpolant H_n on that cell. So F_n coincides at grid points with centered primitive of H_n plus at most a vanishing interpolation/centering difference (bound O(||H_n||_infty/n)). Both F_n and the primitive have zero mean after centering. Consequently F_n => G in C[0,1]. The minimum functional is continuous and C_n/n^(5/2)=-min F_n. The limiting G has zero mean pathwise and is nonzero a.s., so -min G is strictly positive. Nondegeneracy follows since its Gaussian Fourier coefficients are nondegenerate (e.g. support contains small and large first-mode amplitudes). For the latter statement one can use independent Fourier normals, truncation and the absolutely summable expected absolute values of their amplitudes.

To get all fixed moments, note ||F_n||_infty is bounded by a constant times integral_0^1 |H_n(t)|dt (total variation alone bounds sup given zero mean). Jensen and elementary binomial moment bounds uniformly bound every fixed power of that integral: at each grid point B_n is centered Bin(n-1,l/n)/sqrt n plus bounded O(n^-1/2) correction, with uniformly subgaussian tails by Hoeffding. Use one higher moment for uniform integrability. No strong approximation rate is claimed.

## Exact covariance and continuous bridge
Given sum r_i mod n, any pair of coordinates is independent uniform for n>=3 (one or more other coordinates can meet the constraint). Thus each E_l has fixed variance n times Var[(U-(n-1)/2)^2], U uniform grid. The finite-grid variance of F_n(l/n) is exactly (n²-1)(n²-4)/(720n⁴), tending to 1/720. For lag j the covariance is n/(4n^5) times the cyclic autocovariance of g(u)=(u-(n-1)/2)^2, not a product of independently sampled rotations. The limiting covariance also follows from G''=-(white noise minus its constant mode), with periodic G and zero mean; Fourier covariance sum_{k!=0} exp(2πik(t-s))/(2πk)^4 equals -B4({t-s})/24. This is a literal fourth-order Bernoulli Green kernel rather than a numerical -1/12 echo.

Complete residue-class controls with last residue fixed0 and penultimate determined: n3..8 class counts 3,16,125,1296,16807,262144. For every class, directly checked global energy minimum equals balanced minimum and cyclic mean energy Ebar. Exact means of C_n respectively 1/3,1,2.04,3.49537037037,5.40608079967,7.80963134766; normalized means .02138,.03125,.03649,.03964,.04170,.04314. This is finite control, not numerical proof of convergence.

Contrast: with independent fair arcs, cyclic triangles have mean binom(n,3)/4 and distinct triangle indicators have zero covariance (even with one shared edge, the conditional cycle probability is 1/4). Hence C_n/n³ ->1/24 under ordinary labelled tournament sampling, but C_n/n³ ->0 under uniform critical classes. Thus the exact Weyl-defect statistic separates the two measures already on their scaling laws. H is not determined by score class, and neither Leech-hole theta identity nor Chan–Pak is implied.
