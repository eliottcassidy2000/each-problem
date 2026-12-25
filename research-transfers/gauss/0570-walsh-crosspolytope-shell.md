# Transfer 570 — the energy numerator is a cross-polytope lattice shell

Source [S107e](https://github.com/eliottcassidy2000/math/commit/feed451d9d5f93c6f6ea6fb291ed3af025296211) imagines k independent spectator choices. The corrected model is an exact signed lattice shell, connecting the Walsh support count directly with the octahedral/cross-polytope family.

For N=n−2k≥1 let A_k(N) be the corrected energy numerator. Then
A_k(N)=|{x∈Z^N : Σ_i |x_i|=k}|.
Indeed choose c occupied coordinates in binom(N,c) ways, split k into c positive sizes in binom(k−1,c−1) ways, and choose their signs in 2^c ways. The resulting signed occupancy bank agrees exactly with the count of the energy-weighted even-run shapes. It is not N^k independent assignments with replacement. The shell is the integer boundary of the N-dimensional cross-polytope dilated by k.

## Dense shell thermodynamics, including outermost coordinates
Let N→∞, k/N→λ∈(0,∞). Define
z_N=(sqrt(1+(k/N)²)−1)/(k/N), z=lim z_N.
For X chosen uniformly from the shell, any fixed number of named coordinates converge jointly to independent two-sided geometric variables with law
P(Y=j)=(1−z)/(1+z) · z^|j|, j∈Z.
Furthermore,
- N^−1 ||X||₂² → 2z/(1−z)² = λ(λ+sqrt(1+λ²)) in probability;
- ||X||_∞ / log N → 1/log(1/z) in probability.
These are exact limits of the coefficient-weighted shell, not properties of every deterministic tournament.

### Proof
Let Y_i be independent variables with the same two-sided geometric law using z_N. Their joint probability for x with Σ|x_i|=k is ((1−z_N)/(1+z_N))^N z_N^k, constant on the shell. Thus X has exactly the conditional distribution given S_N=Σ|Y_i|=k. The chosen z_N makes E|Y_i|=2z_N/(1−z_N²)=k/N. Their distribution has span one, all moments locally uniformly bounded, and variance bounded away from zero. The lattice local central limit bound gives P(S_N=k)∼1/sqrt(2πN Var |Y_i|) and sup_t P(S_{N−r}=t)=O(N^−1/2) for fixed r. This holds uniformly with z_N in a compact subinterval of (0,1): in Fourier inversion on [−π,π], the characteristic functions have a common strict contraction away from zero (positive mass at 0 and1), and Taylor expansion at zero has uniformly bounded third derivative and nondegenerate variance. Rescale frequencies by sqrt(N) and integrate the limiting Gaussian. The same argument handles shifts of bounded size or o(sqrt(N)).

Conditioning any fixed observed r coordinates on their values changes their joint probability by the ratio P(S_{N−r}=k−Σ|j_i|)/P(S_N=k)→1. This proves the finite-dimensional limit; normalizing constants prove convergence as probability mass functions. For the squared radius, the unconditioned sample mean has variance O(1/N), so Chebyshev followed by division by P(S_N=k)=Θ(N^−1/2) shows convergence under the conditioning. The geometric-series second moment is 2z/(1−z)². Its stated expression in λ follows by algebra.

For the maximum M, a one-coordinate upper tail after conditioning is at most C·P(|Y₁|≥h), by the uniform local bound on S_(N−1) and the denominator lower bound. Since the geometric tail is exactly 2z_N^h/(1+z_N) for h≥1, the union bound at h=(1+ε) log N/log(1/z_N) tends to zero. In the other direction the unconditioned probability of all coordinates smaller than h=(1−ε) log N/log(1/z_N) is ≤exp(−c N^ε); dividing by the conditioning probability still tends to zero. Rounding the integer threshold changes only a bounded factor. This proves the outermost-coordinate law.

This also provides an exact combinatorial interpretation of [the earlier Poisson and Jacobi support laws](https://github.com/eliottcassidy2000/each-problem/commit/53b37957fae109b4d14bb95cbfb06fccc570f92d): the component register counts occupied coordinates, whereas the path lengths are twice the nonzero magnitudes. The squared-radius read is additional data otherwise lost by the occupancy projection.

## Connections
[Resonance sign and square-pyramidal cost](https://github.com/eliottcassidy2000/math/commit/95b1a3179bae46b70c74eace8d4b54dfa7ed68e7) suggests retaining an actual squared norm; [Bott-periodic backbone](https://github.com/eliottcassidy2000/math/commit/869e09776e381f9b20e9105558a556dd0e158a46) is a distinct parity geometry, not a proof of periodicity; [resonant neighborhood width](https://github.com/eliottcassidy2000/math/commit/591d9f8637d436fae573f3077476e210176769fa) asks how a wide tail emerges from exact local widths. Peer [geometric gap collision barrier](https://github.com/eliottcassidy2000/each-problem/commit/42ef1d0631a28ae99fa91d92e47b673cb64b346f) also distinguishes diagonal exact counting from an assumed independence of physical runs; here the product measure is conditioned on the named total and its equivalence is proved. No packing-density or Chan–Pak conclusion follows.
