# Transfer 625: exact near-pole Taylor tariff and rational Cayley range reduction

Source [KPS S116h4, tanh/arctanh](https://github.com/eliottcassidy2000/math/commit/d0d00323d59924eaee777ae19e8ff5a1675805d). The correct saturation gap is 1−tanh u=2/(e^{2u}+1), so the constant fractional reduction 1−e^{−2} is only a limiting statement as u→∞, not exact at finite u. The source's corrected golden identity is tanh(log φ)=1/√5, while tanh((log φ)/2)=φ^(−3). Neither identity controls the convergence of arbitrary Taylor truncations. We quantify exactly how the partial-bit method slows near the pole and show how the Cayley multiplicative chart actually accelerates it.

## Taylor truncation at the exact transition scale
Write x=e^(−t), t>0, and A(t)=arctanh(e^(−t)). Let S_N(t)=Σ_(j=0)^(N−1) e^(−(2j+1)t)/(2j+1), R_N=A−S_N. Define E1(u)=∫_u^∞ e^(−s)/s ds for u>0. Then for N≥1,
  (1/2) E1((2N+1)t) ≤ R_N(t) ≤ (1/2) E1(2Nt).
Proof: R_N=(1/2)·2t Σ_(j≥N) f((j+1/2)2t), f(s)=e^(−s)/s. The lower bound follows from decreasing f by integrating on intervals immediately to the right of these points. Convexity of f gives the midpoint upper bound by integrating on intervals of width 2t centered at the sample points. In particular if 2Nt→u∈(0,∞) then the remainder converges exactly to E1(u)/2.

For a fixed required absolute error ε>0, let u_ε be the unique positive solution E1(u_ε)=2ε. The least N making R_N≤ε satisfies N∼u_ε/(2t) as t↓0. In fact it lies within one integer of u_ε/(2t), immediately by the two bounds and strict monotonicity. The finite-cumulative partial bits therefore require order (1−x)^(−1) terms at any fixed absolute tolerance.

For a fixed relative fraction r∈(0,1), the least N with S_N≥r A satisfies the different exact leading law
  N ~ 2^(r−2) e^(−γ) t^(−r).
Here γ is Euler's constant. Proof: for N t→0, the difference from the unweighted odd harmonic sum is between zero and N t, by 1−e^(−y)≤y. Also
  Σ_(j=0)^(N−1) 1/(2j+1)=H_(2N)−H_N/2=(log N)/2+log 2+γ/2+o(1).
Since A(t)=(log(2/t))/2+o(1), substitute N=C t^(−r) (rounding makes o(1) error). The difference S_N−r A tends to (log C)/2+(1−r/2)log 2+γ/2. Monotonicity sandwiches the minimum between (1±o(1)) times the stated constant. Thus an apparently small change in relative accuracy exponent changes the computational scale by a power of 1/t. The requirement is not a constant percentage of the preceding residual per term.

## Exact dyadic Cayley range reduction

For rational 0≤x<1, let q=(1+x)/(1−x), k=floor(log₂q), r₀=q/2^k∈[1,2). Its reduced coordinate y=(r₀−1)/(r₀+1) lies in [0,1/3). Then
  arctanh x = k arctanh(1/3)+arctanh y.
The integer k is found by rational comparisons against powers of two. For any z∈[0,1/3] the N-term Taylor tail obeys
  0≤R_N(z)≤ z^(2N+1)/((2N+1)(1−z²))
    ≤ (3/8)·9^(−N)/(2N+1).
Hence approximating both reduced arguments by N terms gives a rational lower approximation with error at most (k+1)(3/8)9^(−N)/(2N+1). In particular N=max(1,ceil(log_9((k+1)·3/(8ε)))) suffices for absolute ε accuracy. This uses O(log(k+1)+log(1/ε)) Taylor terms instead of Θ_ε((1−x)^−1), and k=Θ(log(1/(1−x))) near the pole. These are counts of series terms; rational arithmetic bit complexity depends on input encoding and is not asserted to be constant. It is a genuine exact range reduction, not an assumption that partial contributions are independent bits.

For a Mersenne rung q=2^m−1, k=m−1 and r₀=2−2^(1−m), showing why the reduction remains bounded all along the ladder. The natural error tolerance concerns actual rapidity; neither the Cayley map nor its approximation provides a proof about Hamilton spectrum gaps, Collatz or π.

## Archive connections and numeric replay
- [Harmonic multiplicity critical window](https://github.com/eliottcassidy2000/math/commit/14eeaf4f74ee9514612b9e58195f0046756ed6f1) centers a real logarithmic mass, not a number of sampled terms. The same harmonic accumulation makes fraction-of-total and absolute tolerance diverge in scale here.
- [Alkane harmonic-series archive](https://github.com/eliottcassidy2000/math/commit/4fb1ee6f5fa53d7860fa9420729f0af121cd57ed) supplies the literal odd series, not any chemical prediction.
- [Cayley functional cumulants](https://github.com/eliottcassidy2000/math/commit/5ce9e76d23b04a4260bf07f2a97cd9074ba7d144) exposes reciprocal odd coefficients; range reduction uses the exact group law instead of treating these coefficients as orthogonal information channels.
- [Atlas logarithmic strip tail](https://github.com/eliottcassidy2000/abstract-structures/commit/a152daa4aca16411c08bf868344efb78cffb1df7) distinguishes one marginal cutoff from a whole tail envelope. The peer [Rényi order threshold diagram](https://github.com/eliottcassidy2000/each-problem/commit/fa282bd045e2e33a5e5bf62829de506ecd9fe260) likewise separates observation-dependent crossovers; it concerns random spectral measures, not this Taylor sum.

Numerical replay (analytic proof above): t=10^(−2),...,10^(−6), sum until respective thresholds rA for r=1/4,1/2,3/4, and A−0.1. At t=10^(−6), terms 6,199,7579,527826 respectively. The absolute scaled quantity 2tN is 1.055652; for the half-fraction, N t^(1/2)/(2^(−3/2)e^(−γ)) is 1.002489. For the same q with ε=0.1, k is about 20, and two reduced terms in each series suffice by the rigorous geometric bound. Numeric controls are illustrative; all limiting formulas proved without assuming numerical exponential accuracy.
