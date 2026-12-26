# Transfer 1235 — A projection is not necessarily a Markov quotient

Source: https://github.com/eliottcassidy2000/math/commit/2c2e4917d0f26d05404960fe766560bafb23385f (Opus March22 S191). The labeled random flip chain is exactly quotiented by isomorphism and converse, but projection to scores or H generally fails even under the uniform stationary measure. This qualifies the source master principle. It also separates a physical clock from an observer clock, as in the current Collatz macro-clock debate.

## Minimal witness and extension
Take lexicographic unordered pairs on 5 names with bit 1 meaning the smaller endpoint wins. Masks 8 and 258 have identical sorted score (1,1,2,3,3) and H=9. Their physical one-flip H successor histograms are respectively

    {1:1,5:2,9:4,11:2,15:1},
    {3:2,5:2,9:2,11:1,13:3}.

Their score successor histograms also differ: mask 8 reaches the transitive score (0,1,2,3,4) once; mask 258 never does. Hence even the joint (H, sorted-score) register cannot be lumped. These values are obtained by the standard exact subset-last-vertex DP P[S,v]=Σ_{u∈S−v,u→v}P[S−v,u] with singleton P=1. For n=3,4 direct enumeration confirms no counterexample for either partition; score classes at n≤4 identify the isomorphism class, and the only repeated H class at n=4 is a converse pair.

For every n≥5 append n−5 singleton sinks in an ordinal sum. H stays 9, and the two complete sorted score multisets remain equal (shift old scores by n−5 and append 0,...,n−6). Any single arc reversal yielding a transitive board must touch the original five-site core because both cores are nontransitive. The first core has exactly one such flip, the other none. Unique Hamilton path iff transitive: a nontransitive tournament contains a directed triangle with three Hamilton paths, and each path can be extended preserving its ordered subsequence by inserting the remaining vertices, giving at least three paths. Thus the same two boards retain different probabilities of H=1 and of transitive score, for all n.

## Stationary non-Markov proof, with a quantitative deficit
For reversible K and orthogonal conditional expectation Π onto any observable's cells, the observed one-step operator is A=ΠKΠ, while the observed two-step operator is B=ΠK²Π. Exactly

    B−A² = ΠK(I−Π)KΠ = [(I−Π)KΠ]^*[(I−Π)KΠ] ≥ 0.

It vanishes iff the partition is strongly lumpable (K preserves cell-constant functions). For f the indicator of the transitive/H=1 cell, the two five-site witnesses give Kf=1/M and 0 in the same cell, so the quadratic form is strictly positive even at stationarity. Quantitatively their two labeled masses are each 2^−M; minimizing squared deviations about any shared mean yields ⟨f,(B−A²)f⟩≥2^−M/(2M²). The witness padding gives this positive bound for all n. A stationary observed Markov process would require B=A²; hence the failure does not rely on specially selected initial state. The same conclusion holds for joint H-and-score.

In contrast, the usual Walsh spectrum restriction to S_n-invariants is an actual quotient since labeled arc-flip K commutes with all relabelings. Its smallest nonzero degree is 2 (score-square wedge observable), hence physical spectral gap 4/M, not 2/n. The simple unweighted metagraph is a DIFFERENT clock. The source's equal-time spectral language cannot identify these clocks without invariance.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/3eceda8b403e651136da71ed5b2aa7b8c74fb4cd — kind-pasteur-2026-07-01-S4: signed Cauchy-Schwarz on the far-comb correction beats the absolute divergence; closes fat-core multi-far, residual = near-tight cores x incommensurate combs
- https://github.com/eliottcassidy2000/math/commit/1e11f50c5c6ae8ec924da13c50053dddac44a6b4 — kind-pasteur-2026-03-16-S116k5: graphs as numbers — snarks as primes, Petersen as 2
- https://github.com/eliottcassidy2000/math/commit/df28d6853629b17dad547fcf624b3d014ced2263 — klein-2026-07-18-S318: close-out — ladder refuted as general-n covering-min; n=9 threshold located; HYP-7355 shown not n-uniform

Hadamard's macro-clock obstruction and Parmenides's explicit Collatz transient tree separate genuine equal-time factors from state-dependent re-sampling. Here the positive two-step operator is a finite exact witness that a proposed score/H factor loses information. No native Collatz convergence claim.
