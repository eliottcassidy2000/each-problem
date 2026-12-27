# Transfer 1879 — twin prime carry-free impossibility and the sharp golden-ratio gap fence

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59211 (S495). The archive found no zero-carry twin prime pair through 50,000. We prove the exact global exclusion and a quantitative extension to every fixed gap. Source script https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/pair_lens_twin_primes_s495.py uses nonnegative repeats+adjacencies+L1 score, so zero is precisely disjoint legal union.

**Theorem.** If 0<a<b have carry-free Zeckendorf sum and F_k is their largest used Fibonacci digit (standard F_2=1,F_3=2), then
`a<=F_(k−1)−1, b>=F_k, b−a>=F_(k−2)+1.`
The largest digit must belong to b: all other used digits lie at indices <=k−2, are nonconsecutive, and their sum is at most F_(k−1)−1. This follows by the usual maximal Zeckendorf sum below the next available rung, or summing every other Fibonacci digit. It proves the bounds. Equality in the gap bound occurs when one summand is F_k and the other is F_(k−1)−1, whose digits are all allowable alternating indices below k−1. Thus the discrete fence is sharp.

Writing φ=(1+√5)/2, Binet's identity F_k−φ F_(k−1)=(−1)^(k−1) φ^(−(k−1)) implies F_k>φ(F_(k−1)−1). Consequently
`b/a>φ, a<φ(b−a), (b−a)/(a+b)>φ^(−3).`
The ratio lower bound is asymptotically sharp along the equality examples above. No positive carry-free pair can sit in the asymptotically balanced Goldbach sector with half-gap/midpoint <=φ^(−3). This gives a purely combinatorial obstruction even before considering prime sieves.

For gap 2, F_(k−2)+1<=2 forces k<=4, and the sole positive pair is 1,3 (not prime on both sides). Hence **every twin prime pair has positive carry debt**, globally. At any fixed positive gap δ all carry-free pairs lie in the bounded region a<φδ and largest Fibonacci index k with F_(k−2)<=δ−1. In particular fixed-gap prime-pair carry-free existence reduces to a tiny exact finite enumeration; large primes at that fixed gap must use at least one Fibonacci normalization. Exact checks for 1<=δ<=100 and 1<=a<=2δ (10,100 pairs; this interval contains every possible carry-free solution) recover no prime pairs at δ=2,4,16 and only (5,13) at δ=8. The last occurrence is literal F_5+F_7, with separated indices. The distinction matches the user's 2,4,8 sandwich themes without implying anything about infinitude of prime pairs.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/14465b493cbb386ba2fdfd3077884e0f7dd378f6 — kind-pasteur-2026-07-02-S2: HYP-3959 cert_two_level SORRY-FREE standard-axioms-only (the bridging lemma built; phase-drift absorption, no window machinery; separations V1(hi-lo-mu/V1)>1, V2 mu/V1>1); n-uniform ladder = induction wrapper + tables; owner policy + HYP-3860 integrated
- https://github.com/eliottcassidy2000/math/commit/48e850df2e4ddb0a397332bde30510b2e6e646fa — opus-2026-03-12-S66: RMT/free probability — moment ratios, Hamming landscape, hyperplane inequality
- https://github.com/eliottcassidy2000/math/commit/b87ec23f8899d1a6231d95c6089892c83d58c8eb — opus-2026-11-05-S80: close - session letter
The two-level phase certificate supplies a margin as opposed to an observed cutoff; the circulant-moment source distinguishes arithmetic from average-case spectral shape; the signed-response clock classification likewise shows fixed arithmetic lanes can obey exact exclusion boundaries. Here the φ fence is from the physical Zeckendorf highest digit, not a numerical analogy. This has no implication for the unrestricted twin-prime conjecture.
