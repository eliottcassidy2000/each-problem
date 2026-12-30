# S29 transfer: the critical continuous Burnside base has a sharp 1/n window

Source https://github.com/eliottcassidy2000/math/commit/60df94cd4130c6106a2b8072ff4113ece75669da asks for the true critical base in the simple-graph Burnside perturbation. The following asymptotic resolves that specific crossover, with an all-support tail argument rather than just the leading transposition.

For S_n acting on unordered pairs, let Δ(σ)=binom(n,2)−number of pair orbits of σ. Set Z_n(b)=Σ_{σ∈S_n} b^{-Δ(σ)}; identity fraction in the Burnside sum is 1/Z_n(b). For each fixed real κ>−2,
    b_n=exp((2 log n+κ)/n)
gives
    Z_n(b_n) → exp(e^{−κ}/2).
For κ<−2 the normalized sum diverges (at least n! b_n^{−binom(n,2)}). No claim about the endpoint κ=−2 is needed for the critical identity fraction. In particular the unique root b_c(n)>1 with identity fraction 1/2 for n≥3 satisfies
    n log b_c(n)−2 log n → −log(2 log 2).
This is sharper than merely saying b_c→1. All logarithms in this note are natural. The interpolation base is a real analytic weight, not necessarily an integer number of graph colors.

## Proof: sparse support gives a transposition gas

Let t be the moved support of σ, f=n−t its fixed points, k the number of nontrivial cycles, d=t−k, and let l_i≥2 be those lengths, multiplicities m_l. Then d≥t/2. Put
    δ_mix=½ Σ_{i<j}(l_i+l_j−2gcd(l_i,l_j)) ≥0.
The exact number of pair orbits is binom(f,2)+fk+Σ floor(l_i/2)+Σ_{i<j} gcd(l_i,l_j), so
    Δ ≥ d(n−t/2)−t/2+δ_mix.
For t≤n/log n and fixed κ, this gives b_n^{−Δ} ≤ n^{−2d} e^{C d} for an absolute constant C depending only on κ, for all sufficiently large n. The class size is ≤n^t/∏_{l≥2}l^{m_l}m_l!, and 2d−t=Σ(l−2)m_l. Thus on the sparse-support regime each class weight is bounded by
    ∏_{l≥2} [e^{C(l−1)} n^{−(l−2)}/l]^{m_l}/m_l!.
Summing the upper majorant over *all* multiplicities, contributions with some l≥3 are O(1/n), since the sum of their activity weights is O(1/n) and the length-two activity is bounded. For a fixed j of disjoint transpositions, t=2j, Δ=j(n−j−1) exactly (moved/moved and moved/fixed pair orbits), and class size (n)_{2j}/(2^j j!). Its normalized weight tends (e^{−κ}/2)^j/j!. The same summable majorant controls the tail of j. Hence the sparse part tends exp(e^{-κ}/2).

## Dense support has vanishing mass: the actual missing uniform bound

Stirling gives for the class size N
    log N ≤ d(log n−1)+S+O(log n),
    S=f log(n/f)+Σ_{l≥2} m_l log(n/(l m_l)),
with zero-factor convention. Put q_l=m_l/k. Its mean l is t/k. Entropy H(q)≤1+log(t/k), by comparison with a geometric distribution with that mean. Consequently S≤O(t+t log(n/t)), since f log(n/f)≤t and k log(n/k)+k log(t/k)=k log(n/t)+2k log(t/k). This bound holds uniformly across partitions.

For t>n/log n, combining with the energy bound yields
    log[N b_n^{−Δ}] ≤
    −d(f/n)log n −d[1+κ(1−t/(2n))] + S
    −((2 log n+κ)/n)δ_mix + O(log n).
Here the t/2 error in energy contributes O(log n), included explicitly. We claim the right side is ≤−c t for some c>0 and all sufficiently large n, uniformly in this regime when κ>−2.

To prove uniformity, suppose otherwise and take a subsequence of purported counterexamples. If f/n stays bounded away from zero, the first negative term of order t log n dominates S=O(t log log n+t) and the O(t) terms. Thus f/n→0 and t∼n; S=O(n). If δ_mix/n² stays bounded away from zero, the mixed penalty alone overwhelms S. It remains to prove S=o(n) along subsequences with f=o(n) and δ_mix=o(n²).

If k=o(n), use the displayed entropy bound to obtain Σ m_l log(n/(lm_l)) ≤ k log(n/k)+k[1+log(t/k)]=o(n); also f log(n/f)=o(n). Otherwise pass to a subsequence where k/n≥η>0 and the distributions q_l converge coordinatewise. Their means are uniformly bounded, so they are tight. Two distinct length classes of positive limiting mass would contribute Ω(n²) to δ_mix, impossible. Hence q concentrates on one fixed length l₀. Its entropy tends zero by uniform bounded mean: the tail of mass ρ has entropy at most ρ log(1/ρ)+ρ[1+log(C/ρ)]→0, after first choosing a large cutoff so ρ is uniformly small. Moreover the **vertex** mass of outlier lengths is o(n): writing m=m_(l₀)∼k and using l_i+l₀−2gcd(l_i,l₀)≥l_i−l₀, the mixed penalty between l₀ cycles and outliers is at least
    m/2 ·[Σ_out l_i − l₀ #(outliers)].
Since m≥ηn/2 and #(outliers)=o(n), δ_mix=o(n²) forces Σ_out l_i=o(n). Therefore l₀ k/n→1, and
    Σ_l m_l log(n/(l m_l)) = k[log(n/k)+H(q)−Σ q_l log l] = o(n).
For the last equality, the upper bound follows from Σ q_l log l≥q_(l₀) log l₀ and the preceding limits; the expression is nonnegative by definition. This proves S=o(n).

Returning to the dense case, d≥t/2∼n/2 and the constant bracket tends 1+κ/2>0. Drop the two nonpositive terms to get log weight ≤−c n, contradiction. This establishes the claimed uniform −ct bound. There are at most exp(O(√n)) partitions (the elementary partition estimate follows from the partition Euler product, or the classical partition asymptotic), while t>n/log n; summing these dense weights tends zero. Together with the sparse part this proves the theorem.

For κ<−2, Stirling and Δ≤binom(n,2) give log Z≥−(1+κ/2)n+O(log n), tending +∞. To locate b_c, note that all nonidentity terms have positive Δ for n≥3, so Z decreases continuously from n! to 1. Since −log(2log2)>−2, take κ just below and above this constant, apply the proved limit, and squeeze.

## Interpretation and checks
At criticality, the finite support of the energy-weighted distribution consists asymptotically of disjoint transpositions with Poisson mean log2 (conditioned or normalized as the partition weights are divided by Z). In fact the unnormalized j weights converge (​log2)^j/j!, and the total tends2. This describes the identity crossover for the simple-graph unordered-pair action, not that of all group actions, tournaments or the original unweighted class count. In particular it is not a claim that a fixed number of corrections recovers exact A000088.

Archive lenses https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e (deletion-contraction comparison), https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872 (Cayley rapidity), https://github.com/eliottcassidy2000/math/commit/2264cf3469c23d0c575cb97057b967361a2e1c59 (single-star peel). Contrast to the previous converse-layer proof https://github.com/eliottcassidy2000/each-problem/commit/3d4b323f161f0cefd6ada9eb6c071bd40dcf5c52: here the sparse dominant support remains finite, while the oriented-graph anti-Burnside fixed shore drifts logarithmically. The decisive suppression of dense mixed cycle lengths is another first-appearance phenomenon analogous to Hardy's weighted contact cutoff rather than a generic perturbation slogan.
