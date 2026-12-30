# Transfer 1437 — the record-weighted rescale cost has a Dickman limit

Source [Opus S19](https://github.com/eliottcassidy2000/math/commit/a0a4aeeea969c5ad74a1f4a934f5b0fbfe03dbce): stable named slots remove the previous whole-results re-render. On each finish the implementation still iterates across all finished bars and rank labels. Fixed DOM identities and actual width changes are separate costs.

## Exact rescaling law
Consider n distinct positive comparable sizes in uniform random arrival order. Normalize each bar by the maximum observed size, ignoring floor clamps, reference exclusions and fixed CSS rounding for this ideal law. A new max record at arrival j changes the normalized width of every previous bar; a nonrecord changes none. Thus the actual number C_n of previous-bar width changes is
    C_n=Σ_{j=1}^n (j−1) B_j,
where B_j are independent Bernoulli(1/j), by the insertion-rank bijection used in [S17](https://github.com/eliottcassidy2000/each-problem/commit/889d39277ffb88a7e0c2a93c88fba6975f06e6e1).
Hence
    E C_n=n−H_n,
    Var C_n=n(n+1)/2−3n+3H_n−H_n^(2).
The exact polynomial is ∏_{j=1}^n (1−1/j+z^(j−1)/j). A straightforward loop across all previous bars nevertheless performs n(n−1)/2 previous-bar writes if it writes regardless of record status. Updating old bars only when the denominator changes attains C_n, which is pointwise necessary for eager exact widths in the unclamped model. A shared CSS denominator or later lazy evaluation is a different cost model.

## Non-Gaussian continuous limit, and arithmetic connection
For each real t,
    lim E exp(t C_n/n)=exp(∫₀¹ (exp(tx)−1)/x dx).
Proof: write each logarithmic PGF factor as log(1+a_{n,j}), where a_{n,j}=(exp(t(j−1)/n)−1)/j. For fixed t, |a_{n,j}|=O_t(1/n) uniformly. The sum of squares is O_t(1/n), so the log of the product differs from Σ a_{n,j} by o(1). Changing (j−1)/n to j/n costs O_t(log n/n), and the remaining sum is the Riemann sum of the continuous function (exp(tx)−1)/x. This yields the stated moment-generating transform.

Equivalently the limit D satisfies D =_d U(1+D'), where U uniform on [0,1] and D' an independent copy. To see why, the last max record is at uniform index J in {1,...,n}, and conditional on J=j the earlier record bits retain their independent original laws (their indices are below j). Thus C_n =_d (J−1)+C_{J−1}. Divide by n: J/n tends to U, and the product transform already establishes convergence. The fixed-point law is the standard Dickman distribution (with density proportional to the Dickman rho function). Its cumulants, directly expanding the log transform, are κ_r=1/r for r≥1. For instance the limiting mean is 1, variance 1/2 and skewness 2√2/3, so this is not a Gaussian fluctuation around linear mean. This is a mathematically justified appearance of the same Dickman law that governs normalized large-prime-factor/smooth-number questions, not a statement that a codec arrival process follows a prime sieve. The law requires exchangeable distinct arrival ranks.

## Source audit
The actual S19 code applies a 2% floor; this can reduce C_n, and duplicates can erase changes. It recomputes every finished width and all positive lossless rank labels even when extrema are unchanged. Also the checkbox lives inside the slot that toggleVis hides; no normal click on that hidden checkbox can restore visibility. Reference slots default hidden. SLOTS declares BMP isRef, but fire copies only lossless from the declaration; the returned BMP record is not isRef and can enter a lossless ranking even though excluded by name from the scaling maximum. A null settlement or rejection also still leaves its slot permanently 'encoding...' by the literal fire and finishSlot definitions. These are static implications, not measured platform behavior. Preserve an external visibility control and explicit per-job settlement state; avoid stale-generation callbacks.

Archive lenses: [primitive Bonferroni failures](https://github.com/eliottcassidy2000/math/blob/04c3f085591d54c6fc6cb6ebd8751024757b02df/01-canon/theorems/THM-1060-primitive-failures-infinite.md), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md). Compare the peer's [sixth trace overlap accounting](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61): record count alone is not weighted work, just as a simple-cycle count is not the full closed-walk ledger.

No current browser measurement, arithmetic smooth-number asymptotic, or conjecture proof is asserted here. The new limit is exact in the stated arrival model.
