# One-target Collatz history entropy: only the weighted zero-frequency atom can pay a linear excess

Use [Plasma's weighted block inequality and pair argument](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L1831-L1936) as an input, not a new verification of its global dependencies. Here is a weakening of the fixed-lag decorrelation hypothesis which also quantifies the obstruction. It concerns distributions on legal parity words, not forward convergence.

Let W be a random length-H shortcut word legal at one positive target y, which can vary with H. Denote p_i=E W_i and assume Σ|p_i−a_i|=o(H), with 0≤a_i≤p_* where f(p)=H₂(p)−p log₂3 has its positive root p_*. Logarithms are in bits. Put

    λ_i = 0 if a_i≤1/3,   log₂(3a_i/(1−a_i)) otherwise,
    X_i = λ_i (W_i−p_i),
    dν_H(t) = H^(-1) E |Σ X_i exp(2πit i)|² dt    (unit circle).

The weights are bounded. Along **any** subsequence with weak limit ν of these measures,

    limsup [Ent(W)−Σ f(a_i)]/H ≤ (1/2) √ν({0}).

In particular an excess of ε bits per step along a subsequence requires at least 4ε² mass at frequency zero in every further spectral limit. This is a shrinking-neighborhood conclusion, not a test only at t=0 for each H. An atom at any fixed nonzero frequency, including parity, costs nothing at this scale.

## Proof

On each block B use factors (1−r_i,3r_i) on (0,1), where r_i=max(δ,a_i) for fixed 0<δ<1/3. **Cap only the product of the factors with a_i>1/3 at one**, leaving the low factors outside that cap. This gives weights at most one and the sum at each odd count j is at most 3^j, since the uncapped product is 3^j times a Bernoulli product probability. All weights are positive. The uncapped expected cost is at most

    Σ f(a_i) − H log₂(1−δ) + o_δ(H)

by the source's marginal replacement and divergence bound. For the high subproduct its negative logarithm equals

    Σ_{high in B} f(a_i) − Σ_{i in B} X_i + Σ_{high in B} λ_i(a_i−p_i).

Since f(a_i)≥0, clipping adds in expectation at most

    (1/2) E|Σ_{i in B} X_i| + Σ_{i in B} λ_i |a_i−p_i|.

Here the factor 1/2 is exact for the positive part of a centered variable.

Fix b. Apply the weighted entropy inequality on length-b partitions for **each** of the b offsets. For clarity, condition on the two end scraps of total length <2b: the fixed terminal scrap and y determine the middle target, so the source bound applies to the conditional middle word with the very same prechosen weights. Average back and charge the scraps at most 2b bits. Each full b-window occurs once in this sum. With X zero outside the observation interval, the averaged clipping cost divided by H is at most

    (1/(2bH)) Σ_{j=0}^{H−b} E|Σ_{i=j}^{j+b−1} X_i| + o(1)
    ≤ (1/2) (∫ |b^(-1) Σ_{r=0}^{b−1} exp(2πirt)|² dν_H(t))^(1/2) + o(1).

Use Cauchy–Schwarz and then Parseval including the zero-padded edge windows in the square sum. The remaining count-list cost per site is ≤log₂(b+1)/b+o_b(1). First send H to infinity along the chosen subsequence, then b to infinity (the normalized squared kernel is bounded by one and converges to the indicator of zero), finally δ to zero. This proves the claim. Bounded mass and existence of subsequential weak limits follow from Parseval.

## Strict separation on genuine arrivals

Apply [the source's prescribed profile theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L59-L82) with exponent zero, even H, n=H/2, and target 1. Fix 0<η<p_*−1/2. Take the equal mixture of the two supplied laws for profiles 1/2±η(−1)^i. The common comparison profile is a_i=1/2. The deleted sets cost o(H) coordinates. At each fixed positive lag h, outside o(H) pairs the covariance is η²(−1)^h+o(1), so the source's absolute pair-error criterion fails linearly at every lag. But the spectral limit is

    (log₂3)² [(1/4−η²) dt + η² δ_(1/2)]

by its Fourier coefficients, including the diagonal. Thus the bound applies even on this fixed-target family of strict arrivals. It does not assert that this mixture attains the upper bound.

## Check against the source's counterexample

The [two-regime construction](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L1937-L1998) instead mixes different means on an entire macroscopic middle block. For the mixture before subsampling, write α for the probability of the all-ones regime, p for its mixed middle profile and L/H=1/(M+2). The variance of the conditional mean given the regime alone puts at least λ(p)² α(1−α)(2/3)²/(M+2) at zero. Indeed the conditional means differ by 2/3 on this block up to o(H) total error and all other weights vanish. The normalized squared Fourier sum of a consecutive block converges to a point mass at zero; an o(H) bounded ℓ¹ perturbation is negligible in normalized ℓ². Thus the new criterion does not accidentally exclude the known failure mechanism.
