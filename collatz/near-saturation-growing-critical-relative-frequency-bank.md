# Growing critical-pattern bank in near-saturating translated Collatz intervals

Extension of [Hadamard's fixed pattern concentration](https://app.slack.com/archives/C0CR5PHT4LR/p1798269863200309?thread_ts=1798068356.969559&cid=C0CR5PHT4LR), using [Ramanujan's curved-ballot crosswalk](https://github.com/eliottcassidy2000/math/commit/3844263126c50542a1b0a797536f76738cc8e80b). This is a conditional property of a near-saturating interval of visits, not a claim that such intervals occur.

Let α=ln2/ln3, β=H_2(α), p=min(α,1−α) and s=−ln p. Set k=floor log_2 L. Suppose a distinct actual orbit segment has at least c L^β/(ln L)^{3/2} visits to a translated interval of length L, with following k-step parity words (a final O(k) sites can be discarded). Use the translated curved-cohort comparison as in Hadamard's argument: for each fixed D, low odd-count words r<αk−D account for at most O_c(3^(−βD))+o(1) of its visits. On the remaining words, counting any exceptional set of critical iid Bernoulli words costs at most a factor e^(λD)2^(βk) relative to its Bernoulli probability. This last assertion follows by dividing by the minimum Bernoulli weight for r≥αk−D; λ=ln(α/(1−α)). All starting sites in the interval have distinct k-step words since the map to residue modulo 2^k is bijective (at most two representatives per word if L is not a dyadic length; this harmless factor is retained). We do not independently reprove the low-cohort bound here.

**Theorem.** Fix ε>0. Define d_k=floor[(ln k−(2+ε)ln ln k)/s]. For all but o(1) of the visits in any such sequence of near-saturating intervals, **simultaneously** for every word w of length d≤d_k, its empirical frequency f_w among starts in the associated k-word satisfies
`
|f_w/q_w−1| ≤ C sqrt[d ln k/(k q_w)],
q_w=α^{#ones}(1−α)^{#zeros}.
`
In particular relative error tends uniformly to zero, and each visit in the good set contains every binary word of length d_k. This turns the finite-bank statement into a logarithmically growing complete language bank.

Proof: first work under critical independent Bernoulli bits. For a word w, split its possible starting positions into d residue classes. Within each class the indicator for an occurrence is Bernoulli(q_w) and independent (disjoint input blocks). For k sufficiently large and d≤d_k, each class has at least k/(2d) positions. If total frequency (their weighted mean) deviates by relative η, at least one class deviates by relative η. Multiplicative Chernoff for 0<η≤1 gives
`
Pr(|f_w/q_w−1|>η) ≤ 2d exp(−η² k q_w/(6d)).
`
Take η=C sqrt[d ln k/(k q_w)]. Since q_w≥p^d≥p^{d_k}≥(ln k)^{2+ε}/k, the worst η is O((ln k)^(-ε/2)), hence eventually ≤1. The bound becomes 2d k^(−C²/6). There are at most 2^{d_k+1}≤2k^(ln2/s) words. A union bound therefore makes the Bernoulli failure probability O(k^(-A)) for any desired fixed A by choosing C large enough (depending only on A, not the interval). Pick A>3/2. On the physical high-count bank, the number of failures is O(e^(λD)2^(βk) k^(-A)), divided by at least const·2^(βk) k^(-3/2) visits, hence o(1) for each fixed D. The low-count fraction has limsup O_c(3^(−βD)). Now send D→∞ *after* taking k→∞. This proves o(1) without assuming a uniform low-cohort estimate for a growing D. On the good words η=o(1), so every q_w>0 has positive empirical frequency and all d_k-patterns occur. QED.

This result offers a measurable diagnostic for the finite-macro direction: in any near-saturating interval, typical windows carry their whole short-word language and relative frequencies, not just a fixed finite panel. Low-occupancy hypothetical escaping orbits, and paths that evade the near-saturation criterion, are not excluded.

Related elementary [physical named recurrence population](https://github.com/eliottcassidy2000/each-problem/commit/19a132539bef9e588d4262cc834a1799b3b991c2) is independent of near-saturation; that note now explicitly credits the stronger existing bounded-carry theorem. Neither implication proves ordinary Collatz.
