# Transfer 787 — The exact signed interval-doubling defect of quadratic chains

Source opus:2026-03-16:S90cc: https://github.com/eliottcassidy2000/math/commit/48691f387f56908b691fc66a01bd8f00a1a78d07. The archive's pitch analogy uses logarithms of positive integers; no actual musical work is needed for this result. Multiplication of a frequency by 2 is a fixed translation in log-frequency (one octave), whereas squaring doubles the log-frequency and is a different operation. In Cayley coordinates x_u=(u-1)/(u+1), translations by ratios 2,3/2,4/3 are F(x_u,1/3), F(x_u,1/5), F(x_u,1/7), respectively; the doubling map [2] squares u instead. We make the chain approximation an exact defect law.

## Signed local acceleration
For a quadratic f(x)=a x²+b x+c with a>0, assume x>0 and y=f(x)>x. Let I(x)=log(f(x)/x). Then the sign of I(f(x))-2I(x) is the sign of
    f(f(x))·x² - f(x)^3 = (x-y)[bxy+c(x+y)].
Proof: expand x²(ay²+by+c)-y³ and substitute a x²-y=-bx-c; factor the result. The log ratio is log(f(f(x))x²/y³), so sign follows. This is an exact integer test requiring no logarithm approximation.

For positive escaping seeds x>=3 in the archived maps:
* Lucas x²-2, Chebyshev 2x²-1, and Sylvester x²-x+1 all have positive interval-doubling defect (I_next>2I). For Sylvester the remaining bracket is x+y-xy<0.
* Perrin-like x²+x-1 has negative defect, since its bracket is xy-x-y>0.
Thus the normalized log-interval I_n/2^n is strictly increasing for the first three quadratic chains and strictly decreasing for the fourth. This behavior is independent of primality and does not distinguish an alleged lossless from a lossy chain.

## Centered arithmetical growth constant
Put y=ax+b/2, C=ac+b/2-b²/4; then y_next=y²+C exactly. For an escaping positive orbit sufficiently far out, define
    log Φ(y) = log y + sum_{j>=0} 2^(-j-1) log(1+C/y_j²),   y_0=y, y_(j+1)=y_j²+C .
This converges absolutely, since y_j grows at least geometrically after starting sufficiently far from the bounded region. Telescoping log y_(j+1)=2log y_j+log(1+C/y_j²) proves both Φ(y) = lim y_j^(1/2^j) and Φ(y²+C)=Φ(y)^2. Thus
    log Φ(y)=log y+C/(2y²)+(C/4-C²/4)/y⁴+O_C(y^-6),
    Φ(y)=y+C/(2y)+(C/4-C²/8)/y³+O_C(y^-5).
The expansion comes from the first two j terms; subsequent terms are O_C(y^-8), so the displayed remainder is valid. At any earlier escaping seed define the same constant by taking the positive 2^n-th root of the coordinate after n steps.

Returning to the original variable,
    log x_n=2^n log Φ(y_0)-log a - b/(2y_n) + O_f(y_n^-2).
In the b=0 case the leading correction is instead -C/(2y_n²)+O_f(y_n^-4). Hence the interval doubling defect tends to zero doubly exponentially in n, with leading sign/scale -b/y_n when b≠0, and -C/y_n² when b=0,C≠0. This follows by subtracting the three consecutive log expansions and using y_(n+1)≈y_n². Pure squaring has exactly zero defect. The normalized interval limit is log Φ(y_0), and the exact sign of approach was determined above.

For both golden and silver centered chains C=-2, the coordinate simplifies to Φ(y)=(y+sqrt(y²-4))/2, since y=u+u^-1 and the trace doubles by u→u². The Lucas seed 3 gives Φ=phi²; the normalized Chebyshev seed 3 has centered y=6 and Φ=(1+sqrt2)². The Sylvester and Perrin maps instead have C=1/4 and -3/4. These constants are derived from the iteration, not an inferred physical auditory or molecular hierarchy.

Replay: 600 exact integer checks of the factorization and sign ledger on six quadratic maps and x=3..102. The centered-coordinate series and all-order expansion are analytic, not fitted numerical estimates.

Three archive lenses: [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872) distinguishes a shift from a scale; [Mahler root distance](https://github.com/eliottcassidy2000/math/commit/74c0d058f65999610a9273197c50b7bfed6d5aed) suggests marking the error of the logarithmic scale; [leading terms versus local traps](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4) separates eventual growth and local sign. Peer [Sylvester exact local period](https://github.com/eliottcassidy2000/each-problem/commit/f99dae8b4ae5dc3ad4c7b6e47fc779a3cfa515c5) is the p-adic counterpart: real growth constants do not reconstruct the named residue phase.

No claim about protein folding, sense classification, primality cutoff or Collatz follows from the analogy.
