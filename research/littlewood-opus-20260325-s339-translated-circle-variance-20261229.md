# Translated circle: exact digital perimeter and oscillatory square-root-scale discrepancy (Opus S339)

Transfer 1423. [Pinned session](https://github.com/eliottcassidy2000/math/commit/a0502d82a16a28ac4f4515dc883b82944c67a986), [taxicab reflection](https://github.com/eliottcassidy2000/math/blob/a0502d82a16a28ac4f4515dc883b82944c67a986/07-reflections/taxicab-geometry-and-pi.md). This provides a rigorous separation between discrete circumference and lattice count. It is directly related to the Cassidy/Hardy wedge question, but its probability space is explicitly random translations.

## 1. Exact digital perimeter

Let N_R(c)=#(Z²∩D_R(c)), disk of radius R centered at c; take the union of closed unit grid squares centered on these occupied lattice points. Each nonempty row of occupied squares is an integer interval, and so is each nonempty column. Every occupied row therefore contributes exactly two exposed vertical unit edges; every occupied column contributes exactly two exposed horizontal edges. Thus the axis-edge perimeter P_R(c) is exactly twice the sum of counts of nonempty rows and columns.

At an integer center, those counts are both 2 floor(R)+1 and P_R=8 floor(R)+4. In particular the leading ratio P_R/(2πR)→4/π. The perimeter is wholly determined by the two projection lengths, not by the number of lattice points in the circular interior. It cannot by itself encode the Gauss circle discrepancy.

Average over c uniform in the unit square. Fix the horizontal center coordinate with distance d≤1/2 to the nearest integer. If R≥1/2, the vertical integer rows occupied by any point are exactly those within distance sqrt(R²−d²) of the vertical center. The expected number of such integers under uniform vertical translation is the interval length 2 sqrt(R²−d²), by integrating its periodization. Symmetry gives the exact mean
`E P_R = 8 ∫_{−1/2}^{1/2} sqrt(R²−u²) du
        = 8R−1/(3R)−1/(80R³)+O(R^(−5)).`
The mean occupied area is E N_R=πR² exactly by the same periodization Fubini argument. The correction coefficients in mean perimeter are literal and do not give a fixed-centered point-count remainder.

## 2. Translation variance has sharp order R, not a universal limiting constant

For a fixed full-rank lattice Λ⊂R² of covolume v, take c uniform on its translation torus with normalized Haar measure; Λ* denotes the reciprocal lattice for Fourier characters exp(2π i ξ·c). The mean is πR²/v. Integrating the periodized disk gives nonconstant Fourier coefficients of N_R equal to
`R J₁(2πR|ξ|)/(v |ξ|),   ξ∈Λ*\{0}.`
Indeed the Fourier transform of a disk is radial, integrating angular character gives 2πJ₀, and the radial integral ∫₀^R t J₀(2π|ξ|t)dt=R J₁(2πR|ξ|)/(2π|ξ|). Parseval on the translation torus yields
`Var_c N_R=(R²/v²) Σ_{ξ≠0} J₁(2πR|ξ|)^2 / |ξ|².`
This applies to the square and triangular/hexagonal lattices alike (for the latter choose its own covolume). It is not the same as averaging over R at a fixed center.

The [standard large-positive-argument Bessel expansion, NIST DLMF §10.17](https://dlmf.nist.gov/10.17) gives J₁(t)=sqrt(2/(πt)) cos(t−3π/4)+O(t^−3/2). Since a fixed reciprocal lattice has a positive shortest nonzero vector and the sums of |ξ|^−3 and |ξ|^−4 converge in dimension two, termwise squaring and summation give the uniformly valid large-R formula
`Var_c N_R / R = (1/(π²v²)) Σ_{ξ≠0} |ξ|^−3 cos²(2πR|ξ|−3π/4) + O_Λ(1/R).`
The series is absolutely and uniformly convergent. Its upper bound is a constant. Its lower bound is also bounded away from zero: choose one nonzero ξ and its double 2ξ, both reciprocal lattice vectors. Their two cosines cannot vanish together, because with θ=2πR|ξ| the first zero satisfies θ=5π/4 mod π and then cos(2θ−3π/4)=√2/2. The weighted sum of the two squares is continuous, periodic, and strictly positive; its minimum on a period is positive. Hence
`Var_c N_R = Θ_Λ(R)`
for all sufficiently large R. The translation RMS square-root scale is sharp.

However the normalized variance does not tend to one universal constant. Expand cos² into its constant part plus a cosine at frequency 4π|ξ| in R. The resulting absolutely convergent series has nonzero coefficient at the shortest reciprocal length (all terms of that length have the same phase). Multiplying by the corresponding complex exponential and taking long Cesàro averages picks exactly that coefficient, by dominated convergence and elementary exponential integration. If the series had a limit as R→∞, that nonzero-frequency average would instead be zero. This proves nonconvergence. For the square lattice the failure even holds along integer radii: use the shell |ξ|=√2 and its complex frequency 4π√2. A signed competing frequency can alias on integers only if |ξ|=±√2+k/2 with integer k; squaring must give integer, which forces k=0, and only the positive √2 shell is possible. Its nonzero discrete Cesàro coefficient again contradicts convergence. This latter subsequence argument depends on square reciprocal norm arithmetic. Its continuous Cesàro mean is the precise lattice-dependent value
`(1/(2π²v²)) Σ_{ξ≠0} |ξ|^−3.`
This is an Epstein-zeta value, not a universal exchange rate. The deterministic arithmetic phases survive even in an averaged geometric statistic.

## 3. Hardy-scale reading and its limitation

For every ε>0, Chebyshev's inequality now gives
`Pr_c(|N_R(c)−πR²/v|≥R^(1/2+ε)) = O_Λ(R^(−2ε)).`
This is a genuine square-root-scale result for the overwhelmingly typical translation at a fixed large radius. It says nothing about the special translation c=0, which has probability zero, and does not yield a pointwise centered Hardy conjecture or uniform-in-translation bound. The distinction is essential: the circumference approaches its taxicab value deterministically, while the variance of the area count has an oscillatory spectral register.

## 4. Archive connections

The source's staircase paradox is explained concretely by the two projection counts, not by the CLT alone. The earlier [capped divisor wedge](https://github.com/eliottcassidy2000/each-problem/commit/589a4d3a80dd6723e7793cffc91e9bd5b90275ff) isolates reciprocal sawtooth phase cancellation at a fixed aspect ratio; the [Gaussian clipping wedge](https://github.com/eliottcassidy2000/each-problem/commit/d616eb7f67b4be6e9d6c86da5322e8cbdac59c38) produces a specific √3/π constant; the [Delannoy atom estimate](https://github.com/eliottcassidy2000/each-problem/commit/8d30c13d332140dbd7f26616a4d6e852fdc0582e) is an independent exact path-model spread law. Together these distinguish exact geometry, probabilistic averaging, and genuinely difficult fixed-center cancellation. Independent review verified every formula and the integer-radius alias argument.
