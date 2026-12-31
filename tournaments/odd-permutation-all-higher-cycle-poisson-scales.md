# Every fixed odd-cycle length has its own Poisson onset

Use [Shannon's odd-permutation species](https://github.com/eliottcassidy2000/each-problem/commit/b04dd78c270ba2ce440313aff553940c8c20923c). For k labeled letters with only odd cycles, weight each permutation by θ^(number of cycles), θ=2g. Let Z_k be its total weight divided by θ^k (identity weight). The earlier three-cycle crossover occurs at k³/θ². There is a direct proof of the corresponding onset of EVERY fixed odd ℓ≥3, even when the numbers of all shorter allowed cycles diverge.

Adjoin the kth letter. If fixed, its contribution to Z_k is Z_(k−1); putting it in a cycle of length j odd≥3 contributes (k−1)_(j−1)/θ^(j−1) times Z_(k−j). Thus Z_k is nondecreasing and
1 ≤ Z_k/Z_(k−1) ≤ Σ_{j odd≥1}(k/θ)^(j−1) = 1/[1−(k/θ)²]
whenever k<θ. In particular if k/θ→0, every fixed-index ratio Z_(k−L)/Z_k→1, without evaluating the huge partition function.

For c_ℓ the number of cycles of length ℓ, literal marking of r ordered disjoint ℓ-cycles gives the exact factorial moment
E[(c_ℓ)_r] = (k)_(rℓ) Z_(k−rℓ) / [ℓ^r θ^((ℓ−1)r) Z_k].
Consequently if k^ℓ/θ^(ℓ−1)→λ in [0,∞) with k,θ→∞, then E[(c_ℓ)_r]→(λ/ℓ)^r, and factorial moment convergence implies c_ℓ→Poisson(λ/ℓ) in total variation on the nonnegative integers. For any j>ℓ odd, the expected count bound is ≤k^j/(j θ^(j−1)), so the total long-cycle probability is O((k/θ)² k^ℓ/θ^(ℓ−1))→0. In contrast, for fixed odd j<ℓ with λ>0, E[c_j]~k^j/(jθ^(j−1))→∞. The same two-factorial-moment identity shows relative variance tends to zero: E[(c_j)_2]/E[c_j]²→1, hence c_j/E[c_j]→1 in probability.

So at the five-cycle onset k⁵/g⁴→λ, c5 has mean λ/80, shorter c3 concentrates at a diverging mean if λ>0, and all cycles ≥7 vanish w.h.p. At each higher odd rung the existing lower-cycle cloud need NOT be sparse, but all fixed marked deletion ratios stay near 1. This extends the species theorem, not the physical Walsh component count, and no bijection to literal tournament supports is asserted.
