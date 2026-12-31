# S11 transfer: exact phase-energy kernel and zero-discrepancy read budget

Transfer 544/5399, named source 2826 kind-pasteur:2026-07-02:S11 at [7db9e431727337e2790006b5ed89c787825505b9](https://github.com/eliottcassidy2000/math/commit/7db9e431727337e2790006b5ed89c787825505b9), actual [LRCFarElementRate.lean](https://github.com/eliottcassidy2000/math/blob/7db9e431727337e2790006b5ed89c787825505b9/04-computation/lean/TournamentH7/TournamentH7/LRCFarElementRate.lean) source header, rate_core and region form inspected. The archive proves the two-partial-wrap rate <=2rho/w per interval (rho=2r). It does not provide arbitrary LRC14 exhaustion by itself. Here are exact endpoint refinements, extending the archived endpoint Fourier reduction without claiming it is new.

## 1. Sharp comb discrepancy
Let G be a raw list of k intervals [a,b] in [0,1], counting multiplicity, and use 0<=rho<=1. For an integer fast speed w, define
  D(phi) = integral_G (1[{wt−phi}<rho]−rho)dt.
The integral sums the listed intervals, as in RatIntervals. For u in [0,1] set
  F(u) = min(u,rho)−rho u,
extended periodically. Write signed endpoints e_j={w t_j} with eps_j=-1 for starts, +1 for ends. Exact identity:
  w D(phi)=sum_j eps_j F({e_j−phi}).
F has slope 1−rho, then −rho, and range [0,rho(1−rho)]. Thus the uniform sharp k-interval bound is k rho(1−rho)/w, less than half the archived 2k rho/w bound. Sharp even for ordinary disjoint intervals given w>=k: take k entire separate teeth (or their complementary gaps). All breakpoints in phi belong to the at most 4k values e_j or e_j−rho; exact max/min need only those readings.

Matching refinement: for any matching of all starts to ends, let d_i be the clockwise difference of each matched pair of folded residues. The positive discrepancy is <= (1/w) sum_i min((1−rho)d_i,rho(1−d_i)); the negative magnitude is <= (1/w) sum_i min(rho d_i,(1−rho)(1−d_i)). Indeed these are the exact one-pair maximum and negative maximum from integrating the indicator derivative along a circular arc of length d_i. Minimize the two bounds separately over matchings; the endpoint cancellation may make either much smaller than the component count. This is a robust deterministic bound, not independence of interval endpoints.

## 2. Exact rational L2 phase kernel
The mean over phi is zero. Let B4(u)=u^2(1−u)^2−1/30, periodically extended. Define
  K_rho(d)=[B4({d+rho})+B4({d−rho})−2 B4({d})]/24.
Then
  integral_0^1 D(phi)^2 dphi = (1/w^2) sum_{i,j} eps_i eps_j K_rho(e_i−e_j).
This includes every cross-endpoint term, no independence assumption. It is rational for rational endpoints and width. Proof: the nth nonconstant Fourier coefficient of F is (1−exp(−2pi i n rho))/(2pi i n)^2. Square its modulus, apply Parseval to the endpoint sum, and use the absolutely convergent Fourier series sum_{n!=0} exp(2pi i n d)/(2pi n)^4=−B4({d})/24. The sign and factor are checked also at K(0)=rho^2(1−rho)^2/12, the variance of a uniform draw on the triangular-wave range. The identity yields a sharp second-moment read, not a pointwise phase bound if the phase is fixed by another speed.

## 3. Exactly when phase discrepancy vanishes, and minimal phase bank
Write mu=sum eps_j delta_{e_j}. For 0<rho<1, D is identically zero iff mu is invariant under translation by rho. Indeed the Fourier expression makes D zero precisely when mu_hat(n)=0 for exp(2pi i n rho)!=1; this is exactly translation invariance by Fourier uniqueness. At irrational rho this forces mu=0 (finite signed atomic measure). At rational rho=a/q in lowest terms, each nonzero signed atomic orbit consists of q equally signed weights. In particular if k<q, zero error implies mu=0, since any nonzero orbit needs at least q starts or q ends. Sharp at k=q: place starts at j/q and ends at j/q+delta, 0<delta<1/q. The paired orbits are distinct, but their width-a/q integrals are equal at every phase.

On the common phase grid i/N, rho=r/N with 0<r<N, folded endpoints aligned to that grid, F_int(i)=N^2 F(i/N). Let g=gcd(N,r), q=N/g. The cyclic second difference of F_int is +N at 0, −N at r, up to the harmless choice of difference orientation. Thus its circulant second-difference convolution is rank N−g over Q (diagonalize finite shifts, or factor the second difference). The convolution by F itself has rank N−g+1 on the full space, since its constant mode is nonzero; on the zero-total signed endpoint domain it has rank N−g, since precisely the additional constant mode is removed. D output has zero sum in each of the g phase orbits under shift by r/N; these g independent constraints characterize the image by dimension. Therefore to read all phase errors it suffices to read q−1 per orbit, and N−g is the exact minimum number of scalar coordinate reads, since any fewer has a nontrivial rational kernel on the image. For rho=1/7 and 7|N, this is six per named seven-orbit, not seven. Linear interpolation between consecutive phase-grid points then reconstructs the continuous error function, since all breakpoints are on the grid. For actual restricted G families a lower-dimensional specific image may reduce the budget; the theorem is for the unrestricted zero-total signed endpoint register.

## 4. Exact controls
5000 fixed-seed exact rational tests: grid N=24, width r/N, w up to29, 1..12 raw intervals. Compute endpoint weights, piecewise-linear D at every grid point and integrate its square exactly as sum_i(D_i^2+D_iD_(i+1)+D_(i+1)^2)/(3N). The quartic kernel equality holds in all 5000; exactly 293 cases have variance zero, all and only shift-invariant signed endpoint vectors. Sharp component bounds all pass. These tests are finite diagnostics; the proofs above are all-width/all-order.

Historical crosswalk:
- [THM-727 endpoint Fourier reduction](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-727-two-scale-error-fourier-reduction-to-endpoint-sums.md) supplies the coefficients and separate coupled/uncoupled sums, whereas the phase-averaged quartic kernel now retains every endpoint pair exactly.
- [Wang real-power Bernoulli profile](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/wang-real-power-bernoulli-discrepancy-profile.md) retains sign and leading phase instead of power alone; our exact finite phase energy preserves both via its underlying primitive.
- [Right-endpoint cospan transition atlas](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2448-right-endpoint-cospan-transition-atlas.md) warns that a lawful shift must transport every named copy. The seven-orbit constraint does precisely this.
- Weil's [all-base two-test 135-phase clock](https://github.com/eliottcassidy2000/each-problem/commit/b6f0288c3c5817d2c792644aecca54f4777e72ec) is an analogous actual orbit closure; zero discrepancy in our bank is equality of each translated signed endpoint, not independent CRT sign choices.

General Lonely Runner remains open; fixed phase physical positivity must still be certified, not inferred from phase variance.
