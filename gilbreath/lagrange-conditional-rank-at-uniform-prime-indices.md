# From vector sampling to actual prime indices: simultaneous conditional min-entropy

The [pruned rank bank](https://github.com/eliottcassidy2000/each-problem/commit/ce06259977ab3f9e5c4077249054365dee00c469) and [conditional guessing argument](https://github.com/eliottcassidy2000/abstract-structures/commit/b97e76d27418100e87d4c5d329b68fdc35a11369) chose a subfamily of distinct prime-gap vectors. Here we replace that law by **uniform sampling of the actual starting prime index**, with every occurrence counted. There is no pruning, no lower prime-tuples conjecture and no assumption of independent prime gaps.

Take W=log X, w=log W, m→∞ with m² log w=o(w). Choose i uniformly among indices with X≤p_i and p_{i+m}≤2X. Take the m consecutive half-gaps, their finite adjacent absolute difference triangle and the report C of all signs (tie positive), least dyadic upper buckets (zero separate), and parities throughout. Possible exact probes are all cells and the total half-span. In a fixed report every probe is linear in the m sources; let r be the **rational rank** of the corresponding rows.

**Theorem.** With probability 1−o(1) over i, simultaneously for all probe sets A and targets B, at the reports C and A-values a actually obtained,

    max_b Pr(B=b | C, A=a) ≤ W^(−d) exp(O(m² log w)),
    d = r(A ∪ B) − r(A).

The probability inside this statement uses the full original index law, **not** conditioning on the high-probability event. If d=0 the target is exactly determined. If d>0 the conditional support has size W^(d+o(1)), and min-entropy is d log₂ W + o(log W). This applies to adaptive exact transcripts: fixing the question-answer path imposes exactly those readings for a deterministic policy. Independent coins may be fixed before applying the result.

For example, the local apex has nearly log₂ log X bits of uncertainty even after giving away C and the exact total span on almost all windows. Its coefficient at the left endpoint is ±1 and it kills constants, so it is independent of the span row for m≥2. In particular its unconditional probability of taking a value ≤(log X)^(1−η) tends to zero for every fixed η>0. This concerns the **moving interior**, not the apex starting at prime 2.

## 1. Uniform multiplicity bound

By the prime number theorem the number of available indices is ≍X/W. Summing spans over them charges each actual prime gap at most m times, so the probability of span >m²W is O(1/m). Restrict attention to reports arising on shorter windows. Every other window with such a report has each half-gap ≤2m²W by its bucket, hence its full span is ≤4m³W. This last bound is what permits a statement about the original conditional law.

For any specified such vector let 0=h₁<⋯<h_k≤4m³W be its cumulative ordinary offsets, k=m+1. The number of occurrences is at most

    X W^(−k) exp(O(k log w)).

Here is the needed [Selberg upper sieve](https://terrytao.wordpress.com/2013/06/08/the-elementary-selberg-sieve-and-bounded-prime-gaps/) calculation with growing k. Take Z=X^(1/10), y=Z^(1/(4k)), P=⌈5m³W⌉. Sieve only by primes P<p≤y; exactly k different residues are forbidden for each, and y<X. For squarefree products d of these primes write ν(d)=k^ω(d), g(d)=ν(d)/d and h(d)=∏_{p|d} k/(p−k). The simultaneous forbidden count in [X,2X] is Xg(d)+O(ν(d)) by CRT. All divisor sums below are on these products, including 1.

For weights λ₁=1 supported on d≤Z, the square of the sum over d dividing ∏(n+h_i) majorizes survivors. The main quadratic form is

    Σ_{a,b} λ_a λ_b g(lcm(a,b))
      = Σ_d h(d)^(−1) (Σ_{d|a} λ_a g(a))²,

by expanding 1/g(gcd(a,b)). Put G=Σ_{d≤Z} h(d) and choose the inner sums equal to μ(d)h(d)/G for d≤Z, zero thereafter (μ is Möbius). Inversion gives λ₁=1, main factor 1/G and

    |λ_d| = [h(d)/g(d)] Σ_{s≤Z/d, (s,d)=1} h(s) / G ≤ 1,

since the bracket equals Σ_{a|d} h(a) and all products a·s are distinct and ≤Z. The error is O(Z⁴) by ν(lcm(a,b))≤ab. We did not need to sieve at any primes dividing offset differences.

Without the cut d≤Z the sum is ∏(1−k/p)^(−1). In its normalized product law, E log d = Σ k log p / p ≤ k(log y+O(1)) < (log Z)/2 by [Mertens' estimates](https://ford126.web.illinois.edu/sieve2023.pdf). Thus G captures at least half by Markov. Also

    log G ≥ k Σ_{P<p≤y} 1/p − O(1)
          ≥ k log W − O(k log w),

since log y=W/(40k), log P=O(w) and log k=O(log w). This proves the displayed bound, absorbing the negligible error. Dividing by the number of indices, each particular vector in a short report has probability ≤W^(−m) exp(O(m log w)).

## 2. One counting argument over all transcripts

The number of possible short reports is exp(O(m² log w)): each of O(m²) cells takes O(w) bucket labels and constantly many other symbols. There are exp(O(m²)) subsets of probes. For fixed report and A of rank a₀ there are at most

    W^a₀ exp(O(m log m))

answer vectors, by choosing a basis; each value has O(m³W) options. Discard indices whose (C,A) answer event has **unconditional** probability below W^(−a₀) exp(−C₁ m² log w), for any A. Taking the absolute C₁ large enough, the union bound just given costs o(1), in addition to the span exception. The discarded indices remain in all conditional probabilities.

Now fix the resulting C,A and any specified B answer. The combined rank is a₀+d. Pinning the m−a₀−d nonpivot coordinates gives at most (2m² W)^(m−a₀−d) source vectors. Multiply by the individual-vector probability bound and divide by the retained event's probability. This gives the theorem. Conversely d extra independent probe values suffice, each taking O(m³W) possible values, giving the matching log support bound.

A binary decision tree with b further answers can guess the exact target with probability at most 2^b times the displayed bound (one guess per leaf). In particular this explains why physical index weighting cannot remove an entire independent coordinate of uncertainty at these widths. It does not bound the cost of a predicate already implied by a bucket. Nor does it treat a globally growing cone of depth comparable with its prime index.
