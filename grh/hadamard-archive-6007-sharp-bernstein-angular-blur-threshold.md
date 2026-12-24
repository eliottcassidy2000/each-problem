# S6007 — Sharp angular smoothing threshold and quadratic symmetric-blur tariff

Source: [prime truncation TV obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_overnight_prime_truncation_tv_20261209/README.md). The archive bounds angular displacement by O(sqrt N times the displacement) and shows fixed absolutely continuous approximations cannot converge uniformly in Bernstein-row norm to the atomic RH measure. Here the exact transition law is computed for a symmetric Gaussian angular blur, including the exceptional central-zero endpoint. This is a theorem for a positive atomic measure (conditional on RH for the actual spectral measure), not a construction of that measure from primes.

## 1. A uniform second-order repair

Use t=cos² theta, theta in [0,pi/2], and the binomial vector B_N(t). Blur by theta -> theta+sigma Z, Z standard normal, evaluating cos² on the whole real line (equivalently reflect at the endpoints). Let Bbar_N(theta)=E B_N(cos²(theta+sigma Z)).

Represent the Bernstein row as squared amplitudes of the real unit tensor
    psi(theta)=(cos theta, sin theta)^(tensor N),
in its natural 2^N named coordinate basis. Group coordinates by their number of cos factors. This gives B_N; dropping names cannot increase L1. Rotation gives ||psi'||²=N and ||psi''||²=N²+4 binom(N,2)=3N²-2N: derivative terms with distinct flipped tensor sites are orthogonal; the unflipped term of the second derivative is -N psi. Thus
    ||d²/dtheta² B_N(cos² theta)||_1 <= 2N+2 sqrt(3N²-2N)
by Cauchy–Schwarz applied to componentwise second derivatives of squared amplitudes. Taylor's integral remainder and E[Z]=0 give the global uniform bound
    ||Bbar_N(theta)-B_N(cos² theta)||_1
       <= min(2, [N+sqrt(3N²-2N)] sigma²).
It holds at endpoints too, and more generally for any symmetric or mean-zero angle displacement with the stated second moment. Integrating against a positive measure of total mass m gives the same bound times m. This is a genuine quadratic improvement over the source's Lipschitz tariff when sigma sqrt N ->0.

## 2. Exact critical law for every positive atomic source

Let mu=sum_i w_i delta_theta_i, distinct theta_i in [0,pi/2], w_i>0 summable, total mass m. Write R_N(mu) for the Bernstein row and mu_sigma for the angular Gaussian blur. Suppose sigma_N ->0 and sqrt N sigma_N ->c in [0,infinity). Put w_E=mu({0,pi/2}), w_I=m-w_E. Then
    lim ||R_N(mu_sigma_N)-R_N(mu)||_1 = w_I D_I(c)+w_E D_E(c),
where
    v=1+4c²,
    x=sqrt(v log(v)/(v-1))   (c>0),
    D_I(c)=4[Phi(x)-Phi(x/sqrt(v))],
    D_E(c)=2[1-(1+2c²)^(-1/2)].
At c=0 both are zero. Phi denotes the standard normal CDF.

Proof for one interior theta: write t=cos² theta and use the normalized integer coordinate (j-Nt)/sqrt(Nt(1-t)). For bounded Z and c finite, the perturbed binomial has mean shift converging to -2cZ in these coordinates and variance ratio tending to 1, because dt/dtheta=-2 sqrt(t(1-t)). The binomial local central limit theorem, uniform for success parameters in a compact subinterval of (0,1), gives convergence in L1 of the rescaled piecewise constant densities to the corresponding shifted normal. For clarity, this local limit follows by Stirling uniformly for |j-Nt|<=A sqrt N, and Chebyshev makes the tails small uniformly as A grows. Truncate Z to a bounded set then pass to infinity by its Gaussian tail, using norm<=1 for each probability density. The mixture converges in L1 to N(0,1+4c²), and the original to N(0,1). Their densities cross exactly at ±x, giving the formula for D_I.

At theta=0 the original row is a point mass at N. Its L1 difference from the mixture is exactly 2(1-E cos^(2N)(sigma Z)). Dominated convergence gives E exp(-c² Z²)=(1+2c²)^(-1/2). Reflection gives the same at theta=pi/2. This is the endpoint contribution; unlike the interior variance smoothing, the zero-coordinate count has a mixed Poisson limit with mean c² Z².

For multiple distinct atoms, take finitely many and choose disjoint neighborhoods of their t values. Both unblurred and blurred binomial distributions concentrate in the respective neighborhoods as N grows since sigma_N->0. Consequently the total signed L1 difference asymptotically adds across the neighborhoods. Dropping the remaining atoms costs at most twice their mass, which can be arbitrarily small; the stated formula follows even with accumulating zero ordinates.

## 3. Supercritical and converse

If sigma_N->0 but sqrt N sigma_N->infinity, the L1 difference tends to 2m. For a single interior atom pick a band of width A sqrt N around its original mean. For each fixed Z≠0 the perturbed mean moves by a distance much larger than sqrt N, and its conditional binomial variance is O(N). Chebyshev makes its probability of falling in the band tend to zero. Dominated convergence and then A->infinity show asymptotic disjointness. At endpoints the same argument uses the probability of remaining at the deterministic endpoint, bounded by cos^(2N)(sigma Z)->0 for Z≠0. The disjoint-neighborhood argument for finitely many atoms and tail control again apply.

Therefore, for any nonzero positive atomic measure and Gaussian blur with sigma_N->0, the row error converges to zero iff sigma_N sqrt N->0. Every nonzero finite critical c has positive limiting loss, and supercritical blur loses the entire mass twice. This proves the source's proposed scale is not merely sufficient but sharp for this natural smoothing family.

As c->0, D_I(c)=8 phi(1)c²+O(c^4), D_E(c)=2c²+O(c^4), where phi is the standard normal density. At c=1/2 the interior limit compares variances 1 and 2: x=sqrt(2 log2), D_I=4(Phi(sqrt(2 log2))-Phi(sqrt(log2))), while endpoint loss is 2(1-sqrt(2/3)). This is exactly the single-lane Gaussian covariance-doubling distinction appearing in Lagrange's and Heraclitus's class-profile calculations, derived here from the angular binomial geometry rather than from tournament enumeration.

## 4. Arithmetic interpretation and earlier themes

In the actual source coordinate theta=arctan(u/sqrt a), all noncentral squared real-line zero atoms are interior; the central zero if present sits at theta=0, with its marked weight. Hence under RH the exact angular-resolution loss depends ONLY on total noncentral mass and central mass, not on the entire list of ordinates. That compression is valid for this specific Gaussian blur, not for arbitrary signed cutoff densities. The symmetric tensor proof uses the same names-before-projection rule as S5999 swept forest Walsh support; S6002 phase-preserving Smith retains the actual gluing, and S6005 the weighted first derivative. In contrast S6006 arbitrary finite Mellin interpolation shows why smooth positive profiles alone do not identify arithmetic zeros.

A genuine prime-side construction that gives positive angular smoothing of width o(1/sqrt N) with small mass error would now have a sharp and favorable quadratic tariff. The argument does not show such a construction or establish existence of the positive spectral distribution without RH.

## Numerical sanity check (not part of the proof)

At c=1/2, direct binomial recurrence centered at the mode and Gaussian quadrature on [-8,8] with step .025 gave L1 differences at theta=0,.3,.9 respectively:
- N=128: .367184225, .331871372, .330898764.
- N=512: .367051148, .332389076, .331958818.
- N=2048: .367017913, .331936687, .332157070.
The endpoint and interior converge to their different explicit limits above. No numerical tolerance is used in the theorem.
