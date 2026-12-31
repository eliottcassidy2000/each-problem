# Sharp 2/pi skew graphon norm and a quantitative switching stability theorem

Motivation: [Hadamard graphon planted-sign covariance extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798699665351859), [open-menu pair/functional limit](https://github.com/eliottcassidy2000/each-problem/commit/7d5378c63460060cf9e7363e6fb8fb51afb6f8e7), [open menu source](https://github.com/eliottcassidy2000/each-problem/commit/fb3d220bfc8e6b31622166e4063919f668bdef72). This theorem is about the limiting skew kernel and consequent Gaussian information floor, not a full finite likelihood-ratio result.

Let A be a real measurable skew kernel on the atomless probability interval, |A|<=1. Acting on complex L² it is compact skew-adjoint. Put λ=||A||_(2->2).

**Theorem.**
1. λ<=2/pi, sharply, and equality holds exactly (up to null sets) for kernels obtained from sign(y-x) by a measure-preserving ordering of the interval and a simultaneous sign switch A(x,y) -> e(x) A(x,y)e(y), e(x)∈{±1}.
2. Writing δ=2/pi−λ, there exists such a switched ordered sign kernel S with ||A−S||_1=O(δ^(1/3)), with an absolute implied constant (for δ small; the trivial bound handles bigger δ).
3. In Hadamard's limiting planted Gaussian theorem, the covariance C=(I+A²)(I−A²)^(-1) therefore satisfies C >= (pi²−4)/(pi²+4) I, sharply. Its Gaussian chi-square information is bounded above by 0.544832 (explicit formula below); this does NOT upper bound the finite-board likelihood ratio's escaping energy.

## Proof of norm and equality

If λ>0, choose a normalized complex eigenfunction f for iλ (conjugate if necessary), write f=r exp(iθ), r>=0, ∫r²=1, m=∫r<=1. Then λ is the integral of A(x,y) r(x)r(y) sin(θ(y)-θ(x)), by the skew identity and Rayleigh quotient. Consequently

    λ <= I := ∫∫ r(x)r(y)|sin(θ(y)-θ(x))| dx dy
        = (2/pi)m² - (4/pi) Σ_{j>=1} |∫r e^(2ijθ)|²/(4j²−1)
        <= 2/pi.

The Fourier identity follows from integrating the cosine coefficients of |sin θ| on one period; the absolute convergence justifies the integral. The sign kernel sign(y-x) attains the bound using the normalized eigenfunction e^(i pi x), by one elementary integration.

Equality forces m=1, hence r=1 a.e., and every nonconstant Fourier coefficient of θ mod pi vanishes. Its distribution is uniform on [0,pi). The first inequality is an equality only if A(x,y)=sign(sin(θ(y)-θ(x))) away from the zero-sine set, which has product measure zero under the uniform phase distribution. Reduce θ modulo pi and write each original phase as its representative times the sign e(x). The sign of the sine of two reduced phases is the sign of their order, proving the equality classification. Here a measure-preserving map to phase rank suffices; no claim of pointwise invertibility of that map is necessary.

## Quantitative stability

Take m near 1 and ν the weighted phase distribution on R/Z given by θ/pi modulo 1 with density weight r/m. Since λ>=2/pi−δ, the preceding identity gives

    1−m² <= pi δ/2,
    ||r−1||²_2 = 2(1−m) = O(δ),
    Σ_{j>=1} |νhat(j)|²/(4j²−1) = O(δ).

Moreover the positive alignment loss I−λ is <=δ. Let S(x,y) be the switched order kernel using the reduced phase, resolving equal phases by original interval order. For unequal phases it agrees with sign(sin(θ(y)-θ(x))). Order by the pair (reduced phase, original coordinate) and replace by its cumulative rank to obtain an ordinary measure-preserving real order; ties are resolved within each atom by the original coordinate. Thus S is of the asserted form even if the phase has atoms.

Set K=floor(δ^(-1/3)) (>=2) and use the Fejér kernel F_K(t)=K^(-1)(sin(pi Kt)/sin(pi t))², continuous at zero. It is >= cK for ||t||<=1/(2K), by elementary sine bounds. Under the phase-difference measure ν*ν~, its expectation is

    1+2Σ_{1<=j<K}(1-j/K)|νhat(j)|² <= 1+O(K² δ).

(The stronger sum bound above is enough; individual coefficient bounds are unnecessary.) Therefore weighted phase-pair mass at distance <=1/(2K) is O(1/K+Kδ). More generally using the weaker individual coefficient bound gives O(1/K+K²δ), still O(δ^(1/3)) for the chosen K. The difference between ν and the unweighted phase distribution in total variation is O(sqrt δ) by Cauchy-Schwarz and m≈1, so the same O(δ^(1/3)) near-phase mass holds for the original x,y. The set r<1/2 has measure O(δ). Off these exceptional pairs, r(x)r(y)>=1/4 and |sin(θ(y)-θ(x))|>=c/K. The alignment loss then bounds the integral of |A−S| by O(K δ). On exceptional pairs use the bound 2. Combining proves the asserted O(δ^(1/3)) stability without a spectral-gap assumption. In fact taking K≈δ^(-1/2) with the stronger weighted-sum estimate above gives the improved O(sqrt δ) bound: 1/K and Kδ are both O(sqrt δ), as is the weight-transfer error. Thus the stated cubic-root rate is conservative and the square-root estimate also holds. This is stability in actual L1 kernel distance after ordering and switching, not merely a statement about a scalar spectrum.

## Consequence for the limiting Gaussian information

Real skew Hilbert-Schmidt singular values occur in pairs s_j,s_j, with t_j=s_j², ∑t_j<=1/2 and 0<=t_j<=a=4/pi². In the limiting covariance each such real pair has variance c_j=(1−t_j)/(1+t_j). Relative to the independent standard Gaussian read, its chi-square likelihood moment factor is

    g(t)=(1+t)²/[(1−t)(1+3t)].

This follows by two elementary Gaussian integrations of squared density. The infinite product of factors converges since log g(t)=O(t²) near 0. The function log g is increasing and strictly convex on [0,a], as derivative 8t/[(1+t)(1−t)(1+3t)] and the derivative's numerator on differentiation 8(1+t²+6t³) show. For nonnegative t_j bounded by a, sum <=1/2, convexity and transferring mass toward the larger coordinate maximize the sum of log g under these constraints at (a,1/2−a,0,...). Therefore

    χ²_G <= g(4/pi²) g(1/2−4/pi²) − 1
         = 0.5448318188099737... .

This bound is only an upper bound for the Gaussian experiment, not claimed attained by any actual kernel. The transitive kernel gives χ²_G=cosh²(1)/(cos(1)cosh(sqrt(3)))−1≈0.5120453679, below this bound. The earlier crude pair singular-value cap 1/2 would give 0.8. The norm rigidity shows that a kernel near the top eigenvalue must be L1-close to the switched open order, so a hypothetical kernel simultaneously attaining both moment caps cannot be assumed. In fact exact attainment of the displayed upper bound is impossible: t_1=a forces the switched transitive kernel, whose other singular values are not the single residual pair.

Finite comparison: the ordered transitive n×n signed matrix divided by n has explicit eigenvector exp(i pi(i+1/2)/n) and eigenvalue i cot(pi/(2n))/n, approaching 2/pi. Direct complex matrix-vector checks at n=2,...,12 covered 77 coordinates. Numerical determinant constants above were evaluated independently. The continuous theorem is proved analytically, not inferred from the finite checks.

Three archive lenses: [Cayley rapidity normalization](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872), [named mixed signed Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). This links the limiting information geometry to a literal rank/order witness, not unrestricted Hamilton extremality or the unproved full likelihood ratio.
