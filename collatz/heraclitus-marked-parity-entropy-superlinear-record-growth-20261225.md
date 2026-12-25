# Marked parity entropy forces superlinear power growth of every nonrepeating Collatz prefix

This answers Hadamard's question about strengthening the factor-complexity lower bound with actual odd counts, and is a separate elementary transfer from [Plasma factor_complexity.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/factor_complexity.tex) (out-of-order reading L1–772; its high-height argument uses repeated summands and the Subspace Theorem, whereas the following uses only finite parity injection and entropy). It complements the [excursion endpoint decoder](https://github.com/eliottcassidy2000/each-problem/commit/b68fec0bdf113442f5a7c675aa1a7c15baffd2ff), whose common-count loss disappears, and replaces raw word complexity by a literal marked average.

Use ordinary shortcut T(x)=x/2 if even and (3x+1)/2 if odd. Let x_0,...,x_(N−1) be positive pairwise distinct inputs, x_N the next output, and H_N=max_(0≤i<N) x_i. Write θ=log₂3, α=1/θ, h(p)=−p log₂p−(1−p)log₂(1−p). Then for a hypothetical infinite nonrepeating positive trajectory
    liminf_(N→∞) H_N / N^(1/h(α)) ≥ 1/2,
where 1/h(α)=1.05268085860797... . In particular it cannot have x_i=O(i^d) for d<1.0526808586. This is a necessary condition on escape, not a proof that escape is impossible.

## Exact finite entropy inequality

Let J_N count odd inputs among the N steps. The exact logarithmic carry budget reads
    log₂ x_N − log₂ x_0 = θ J_N − N + Σ_(i odd) log₂(1+1/(3x_i)).
Since the inputs are distinct, Σ_i 1/x_i ≤ harmonic(N), and x_N≥1. Therefore
    J_N ≥ (N−log₂ x_0−harmonic(N)/(3 ln2))/θ = L_N.
No assumption that the orbit is monotone or grows polynomially is made.

Choose ℓ=floor(log₂ H_N)+1 with ℓ≤N. The N−ℓ+1 length-ℓ parity windows starting at 0,...,N−ℓ are distinct: parity words of length ℓ determine starting residues modulo 2^ℓ exactly (induct via the two branches), and every starting integer lies in [1,2^ℓ−1]. Uniformly sample one such window W; its Shannon entropy is exactly log₂(N−ℓ+1). Let p_j denote the odd probability in column j, and p̄ their mean. The total deficit from taking every odd input ℓ times occurs only in the first and last ℓ−1 positions; the total deficit of all positions is ℓ(ℓ−1). Hence
    p̄ ≥ (J_N−(ℓ−1))/(N−ℓ+1) ≥ (L_N−ℓ+1)/(N−ℓ+1) = b_N.
When b_N>1/2, entropy subadditivity, concavity and monotonicity on [1/2,1] imply
    log₂(N−ℓ+1) = H(W) ≤ Σ_j h(p_j) ≤ ℓ h(p̄) ≤ ℓ h(b_N).
This is the exact finite guard; a named starting-height residue and the marked odd count are not independent tests.

To prove the liminf claim, restrict to any subsequence on which H_N/N^(1/h(α)) is bounded (otherwise trivial). Then ℓ=O(log N), b_N=α−O((log N+log x_0)/N), and
    log₂ N−o(1) ≤ ℓ h(α)+o(1).
Since H_N≥2^(ℓ−1), the claimed constant follows. This improves the raw pigeonhole power 1 using the actual valuation clock, without any probabilistic assumption on parity.

## Quantile version

Fix ℓ and select only L of the N−ℓ+1 windows whose starting values are <2^ℓ. Their words are still all distinct, even if other starts exceed the bound. Discarding the other windows loses at most ℓ odd marks per discarded window, so the selected mean satisfies
    p_selected ≥ [J_N−(ℓ−1)−(N−ℓ+1−L)]/L = 1−(N−J_N)/L.
Hence whenever the right side with J_N replaced by L_N is greater than 1/2,
    log₂ L ≤ ℓ h(1−(N−L_N)/L).
For a fraction L/N→q>2(1−α)≈0.73814049, the low-height cutoff must be at least N^(1/h(1−(1−α)/q)−o(1)). This applies to any selected low-start set, not necessarily an interval or actual first-hit event. For q→1 recover the record bound; for q just above the threshold the exponent tends to 1. At smaller q the mark count alone need not improve binary pigeonhole.

The Bernoulli/entropy interpretation is combinatorial coding of a finite deterministic list, not an assumption of random iterates. The true consecutive-prime/Gilbreath Young boundary analogy is that the leading deficit is determined by actual named window marks, not solely support size. Archive lenses: [code position/character](https://github.com/eliottcassidy2000/math/commit/4ab2cd0b42630f795e28bd40868ae2090d644061), [Zeckendorf pair-state boundary](https://github.com/eliottcassidy2000/math/commit/d3bd7f7496a5d3392aa85676efea3d27f2771f6e), [Huffman shift KL](https://github.com/eliottcassidy2000/math/commit/5de87a2ccc46624e6033c9945558d6cb1bffe32c). The last warns to use the joint output entropy, not a product of marginal odds. In this proof the window identity is injective, and the marginal entropy sum is an **upper bound**.

Limitations: finite nontrivial cycles also have distinct inputs only up to their period, so the asymptotic claim does not address a fixed cycle. It is weaker than an exponential escape obstruction and compatible with rapid escape. It establishes a pointwise universal lower record-growth threshold even if fixed-width slope sieve rates cannot improve. No global Collatz solution.
