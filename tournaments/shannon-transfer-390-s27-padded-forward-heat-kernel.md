# S27: exact heat-kernel read of forward-edge distributions under transitive padding

**Status:** all-order identity and fixed-founder asymptotic. This is a way to distinguish fixed Chan–Pak count witnesses under neutral padding, not a proof of unrestricted count coverage.

Source [S27](https://github.com/eliottcassidy2000/math/commit/07dd38a3eff8548ac8bb0f41b0d1ee92232448e3) studies F_T(z)=sum_permutations z^(forward adjacent arcs). Reversal makes it reciprocal at EVERY order, not only odd order. Its alternating signed total vanishes at even order. The marked diagonal transfer differs from F by the alternating sum over all possible positions, hence zero for even n, F for odd n (with the archive's change of variable).

The later [integral shifted-Eulerian basis](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/tournament-forward-polynomial-full-integral-smith.md) gives
F_T(z)=sum_d c_d(T)(z-1)^d A_(n-d)(z),
where d=Σ(|cycle|-1) is even over vertex-disjoint odd-cycle packings, c_d=Σ2^(number of cycles), c_0=1, and A_m is the ordinary Eulerian polynomial. Ordered joining of a transitive tail increases n, leaves all c_d unchanged, and leaves H=F_T's highest coefficient unchanged. In particular this increases physical size without increasing the number of directed Hamilton paths.

## Exact representation
Let p_N(k) = coefficient of z^k in F of the padded tournament divided by N!, and f_s(x) the density of the sum of s independent uniform [0,1] variables. Then
p_N(k) = Σ_d c_d (N-d)!/N! * f_(N+1)^(d)(k+1).
Indeed f_(m+1)(k+1)=A_m[k]/m! (inclusion-exclusion volume of the cube slice). Differentiating f_(s+1)=1_[0,1]*f_s yields f_(s+1)'(x)=f_s(x)-f_s(x-1). Each factor (z-1) is the negative of this difference, and d is even. Thus every defect contributes a derivative of the SAME spline, rather than a different-width Gaussian approximation.

Two fixed founders (pad both to N; orders may differ) with first different defect d=2r have Δc_d !=0. Let σ_N=sqrt((N+1)/12), φ the standard normal density, and He_d its probabilists' Hermite polynomial. Then
N^(3d/2) TV(p_N,q_N) -> |Δc_d| 12^(d/2)/2 * integral_R |He_d(x)| φ(x) dx.
Same c_d at all d means identical distributions at every common padding size. This compares the observed forward-count histograms, not named boards.

### Proof of the asymptotic
Write g_s(x)=σ f_s(s/2+σx), σ=sqrt(s/12). Its characteristic function is h_s(t)=sinc(sqrt(3/s)t)^s. For each fixed d, (it)^d h_s(t) converges in L1 to (it)^d exp(-t²/2); its first and second t-derivatives are bounded in L1 uniformly in large s. Details: on |t|≤epsilon sqrt(s), the logarithm of sinc is analytic, log sinc(u)=-u²/6+O(u⁴), and its first two derivatives are O(|u|), O(1). Hence h_s and its first two derivatives have a Gaussian bound times a fixed polynomial in |t|. On epsilon sqrt(s)≤|t|≤R sqrt(s), |sinc|≤rho<1; differentiation of the s-th power introduces only polynomial factors in s and bounded sinc derivatives. On the remaining tail use |sinc(u)|≤1/|u| and bounded first two derivatives, taking R>2. Integrals with any fixed powers of t converge exponentially there. These facts give uniform convergence of g_s^(d) to φ^(d) and, by two integrations by parts, |g_s^(d)(x)|≤C_d/(1+x²). The sampled Riemann sums of absolute derivatives therefore converge to the L1 norm (compact uniform convergence, uniform summable tails). Thus
Σ_k |f_(N+1)^(d)(k+1)| ~ σ_N^(-d) ||φ^(d)||_1.
For fixed founders only finitely many d occur. Multiplication by (N-d)!/N! ~ N^(-d) gives the first differing defect's TV scale; all higher defects have strictly smaller scale by triangle inequalities. This controls the whole sampled distribution, not merely any finite set of moments.

### Examples
Triangle versus transitive triple: d=2, Δc_2=2; limit N³ TV=48φ(1)≈11.6146.
Two actual five-vertex boards (outmask lists, vertices zero-based):
[24,5,1,6,14] has F=[11,34,30,34,11]; [16,9,3,5,14] has F=[15,18,54,18,15]. Both count four directed triangles, but F differs by 4(z-1)^4. They have Hamilton counts 11 and 15 preserved forever, yet their forward histograms separate only at order N^-6. This is a concrete warning against reading an unrestricted count certificate from an unmarked normalized forward distribution.

Exact integer differences for the single basis vector (z-1)^d A_(N-d): N^(3d/2) times its L1 coefficient norm divided by N!, for N=16,32,64,128,256:
d=2: 11.8462,11.3935,11.5055,11.5933,11.5725.
d=4: 556.3102,459.9003,421.5454,406.1109,405.3230.
Computed by Eulerian recurrence A(n,k)=(k+1)A(n-1,k)+(n-k)A(n-1,k-1), then exact integer differencing. The two five-site F arrays were checked by all 120 permutations each. The asymptotic is proved independently of these samples.

## Connections
- [Hypergeometric contiguous fibers](https://github.com/eliottcassidy2000/math/commit/fe2b9b250bb45008c7d9d2570e4f202f08493d8d): changing order versus changing derivative is now an exact identity, rather than a fit of scalar fractions.
- [Comb-overlap Gram and single-arc peeling](https://github.com/eliottcassidy2000/math/commit/ec3801938279a3228a391f4c28a636790a2ac8fd): literal convolution windows resolve the order parameter; the spline carries physical interval overlaps rather than modular phase coincidences.
- [Burnside exponent factorization](https://github.com/eliottcassidy2000/math/commit/ed2fb45c2cedf6366d4da7add5133cfbc2cb0c92): keep discrete packing defects separate before functional compression; here the factorial factor and derivative norm impose different scales.
- Peer [Collatz two-shore passage CLT](https://github.com/eliottcassidy2000/each-problem/commit/71cb35dae92edd393788212b6528b9e0d9a604d8) is a different limit: conditioned passage has independently weighted shores; this fixed-founder calculation is a signed derivative of a common convolution distribution. No passage theorem is transferred to Collatz by analogy.
