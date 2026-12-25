# Synchronized pairs Appendix A: sharp linear Wasserstein stability of near saturation

Follow-up to the fully read owner-supplied *Synchronized pairs in the Collatz map*, Appendix A.1 (SHA256 7a622fd478760c2c65de277f0149c943540361cffbfdf4dfafc92a6282d58c12). Use exactly the same limiting assumptions as [sharp interval bound](https://github.com/eliottcassidy2000/each-problem/commit/ba189f3f9d65538be4c897f1c27f6e5b64b5f55d) and [heterogeneous atom capacity](https://github.com/eliottcassidy2000/each-problem/commit/c5dbe24aa2eb64c0528d240ba860a50b9ae82991): circle of circumference one, λ=ln2, C=1/(2λ), positive phase measure μ of mass M∈(0,1], F(θ)=∫2^(−{θ−t})dμ(t)≤C and dF=−λF dθ+dμ/2. Put δ=1−M and G=C−F≥0. Then ∫G=Cδ and

    μ=dθ−2dG−2λG dθ.

Let U be uniform probability and use W₁ for geodesic transport on the unit circle. Define normalized reciprocal phase law ν=μ/M.

**Theorem (sharp first-order stability).** Under these abstract assumptions,

    W₁(ν,U) ≤ δ/M (1/ln2 + 1/4).

In particular, for the supremum over all admissible phase measures of mass 1−δ,

    lim_(δ→0+) sup W₁(ν,U)/δ = 1/ln2 + 1/4.

Thus near saturation needs genuinely near-uniform reciprocal phases in transportation distance at LINEAR rate, although interval discrepancy has sharp √δ scale and total variation need not tend to zero. This sharp metric stability is a separate conclusion from the source's exact mass-one rigidity.

## Upper bound

For every real 1-Lipschitz periodic test φ, subtract its uniform mean (which does not affect transport duality). Then |φ(t)|≤1/4, because its mean is zero and ∫_circle dist(t,x)dx=1/4. Also |φ'|≤1 a.e. By integration by parts with the positive bounded-variation deficit G and the measure identity,

    ∫φ d(ν−U) = M^(-1)[2∫φ' G−2λ∫φ G]
      ≤ M^(-1)(2+λ/2)∫G
      = δ/M (1/λ+1/4).

The same bound for the negative test and Kantorovich–Rubinstein duality prove the assertion. This is valid also for atomic and singular continuous μ: φ is continuous absolutely continuous on the circle and BV integration by parts is legitimate (or smooth-approximate without increasing Lipschitz constant).

There is additionally a canonical probability completion with no normalization:
    η = μ+2λG dθ = U−2dG.
The missing mass δ is exactly filled by the policy density 2λG. Hence W₁(η,U)≤δ/λ. It is a transport comparison, not a claim η still satisfies the original profile cap. In fact the circle transport identity is exactly W₁(η,U)=2 inf_c∫|G−c|, by applying integration by parts and optimizing the derivative in [−1,1] with zero total mean; choose a median of G, with a balancing derivative on the median set. The same representation for ν is M^(-1) inf_c ∫|2G(t)+2λ∫_0^tG(u)du−δt−c|dt. Both formulas are literal circular transport, with the integration constant eliminated by the median.

## First-order extremizer (and different metrics really differ)

Use the already verified sharp phase profile with one empty arc [0,T), density one on its complement and an atom a=(1−exp(−λT))/λ at T. δ=T−a, G(t)=C(1−exp(−λt)) on [0,T), zero outside. For δ small T<1/2, choose the unit-circle distance test φ(t)=dist(t,0)−1/4, so φ'=1 on the deficit arc and φ(t)≤T−1/4 there. It gives

    W₁(ν,U) ≥ δ/M (1/λ+1/4−T).

Here δ=λT²/2+O(T³). Together with the upper bound this proves the sharp first-order constant, in fact the two-sided bound differs only by O(δ^(3/2)). For η the same example has G=0 on more than half the circle, so median zero and W₁(η,U)=2∫G=δ/λ exactly.

By contrast, equal N-atom phase configurations from the earlier finite-phase theorem have M=N(1−2^(−1/N))/λ increasing to one, yet normalized ν remains purely atomic: TV(ν,U)=1 at *every* N. In that example W₁(ν,U)=1/(4N) by transport to nearest equal grid points, so W₁/δ→1/(2λ), strictly smaller than the localized gap extremizer constant. The scalar mass deficit alone cannot control TV or enforce one particular geometry of near-maximal phase populations.

The new quantitative targets for actual synchronized windows are now explicit: proving a nonvanishing (or lower-scale-controlled) transport discrepancy of their reciprocal phase law would give a positive mass loss via the inequality. Conversely if they saturate the bound, all fixed Lipschitz phase tests must vanish at least linearly in the mass deficit. Weak limit is crucial; no assertion that a given ordinary Collatz sample approaches or violates saturation, and no large-deadline upper bound.

Three archive lenses read: [folded Erdős 935 circular deconvolution](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/research/heraclitus-erdos935-folded-phase-circle-deconvolution.md) gives a sharp weak inverse from a TV output error; here the one-sided cap supplies a positive deficit measure with a strictly sharper mass-dependent coefficient. [Gilbreath two-exponential overflow inverse](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/research/gilbreath-overflow-optimal-noisy-inverse-and-single-twin-window.md) has square-root noise stability, not this first-order cap structure. [Mersenne two-block sharp histogram window](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/research/hardy-littlewood-two-block-mersenne-sharp-histogram-window.md) distinguishes a genuine TV assertion from weak convergence. [Lagrange's entrance-error plateau](https://github.com/eliottcassidy2000/math/commit/f7d45727ddcd2164c0ef7fc770f02ebf170f2696) is another reason to retain the metric and exact scale: a renewal-series profile is not an exact total-variation constant for a physical path. The present transport theorem gives a separate necessary phase test for reciprocal saturation; ordinary Collatz is open.
