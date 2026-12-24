# Synchronized odd-run budget: retain the first odd slots, and sort the mismatches too

Extends [Hadamard's exact odd-clock envelope](https://github.com/eliottcassidy2000/each-problem/commit/b2b509d408c622ce52eb26d360683d3fd88819cf) and [the physical dyadic matching-run charge](https://github.com/eliottcassidy2000/each-problem/commit/edbdbcb04bd0fad78ef904f2d491a088fb740979). Same pair and height-population hypotheses; this improves the deterministic retained-weight price, not extraction of a pair at a permanent population maximum.

For a matching run R of ordinary length L containing t odd inputs at offsets i_j (j=0,...,t−1), set V=Q_a 2^L. The peer's sharp per-position envelope is
    Q_(a+i_j) = Q_a 2^(i_j)/3^j ≤ V 2^(−t)(2/3)^j = w_Rj.
All these inequalities attain equality simultaneously when the t odd inputs occur at the end. Crucially the source's sorted-visit bound permits **an arbitrary retained set of odd occurrences**, so there is no need to retain a suffix or to keep every odd mismatch.

## Exact relaxed optimum
For a fixed run budget k, retain its FIRST k odd inputs. The discarded envelope is exactly
    3V 2^(−t)(2/3)^k [1−(2/3)^(t−k)]
    ≤ V/(2·3^k) for k<t, and zero for k=t.
The last inequality follows by writing u=t−k≥1 and maximizing 3(2^(−u)−3^(−u))=1/2 at u=1. This saves the base-three rather than base-two tail for the same observable. It is sharp for matching finite words at the given L,t,k; actual synchronized runs may be more constrained.

The corresponding marginal reductions w_Rj decrease geometrically. Thus the exact minimax certificate **given the run envelope and measured odd mismatch weights** is simply the sorted top K across all w_Rj AND all individual Q_i at mismatching odd x-inputs. No whole-run knapsack is needed. For an allowed discarded mass Δ/2, sort all envelope entries nonincreasing, subtract the prefix until remaining total ≤Δ/2. The minimum number of retained entries is this K. If some fixed K selected subset did better it would have greater sum than the top K, impossible. Within each run the chosen entries are necessarily an initial odd prefix; mismatches are singleton items, individually retainable or discardable. The worst-case box envelope has simultaneous equality for the independent relaxed run profiles. We do not claim every combination of such profiles is one physical synchronized pair. Full actual Q weights, if available, supply a still tighter sorted selection.

Since the actual omitted mass is bounded by the relaxed omitted mass, applying the original sorted-visit inequality to those K retained odd occurrences gives the same necessary inequalities K>7G/8 and νK²>(7G/12)^3 under that source's population/repetition hypotheses. But the new K is always <= the old budget, and the comparison no longer automatically incurs m_x slots.

## Exact replay

Same starts 1..150 and 160 shortcut steps, same 1,310 pairs meeting with identical value and count, same first correction threshold and allowance Δ/2, scaling Q and A by 3^160. For every matching run, use w_Rj and independently compare each underlying exact Q_i (5,023 odd occurrence checks). The total retained slots across the pair bank are:

| observer | total |
|---|---:|
|previous sharp last-odd-prefix DP (reproduced)|7,502|
|first k odd envelope, all odd mismatches mandatory|7,497|
|first k odd envelope, odd mismatches sorted with it|5,026|
|actual full odd weights, including mismatches, sorted|4,740|

Sorting mismatches with the earlier odd runs improves the first-prefix-only result on 942/1310 pairs. For (2,127), H=30, the mandatory-mismatch method requires 11 occurrences, the relaxed joint observer only 7, and the exact full observer also 7. For (11,79), H=23, the last-odd method requires 8, first-odd 7, exact matching plus all mismatches 6, demonstrating the strict run-direction distinction.

Replay algorithm: create the exact integer arrays (value,J,Q*3^160,A*3^160) for each start through time160. For each pair with equal value/J at any common time, find first H where either A≥Δ, relabel x to that trajectory. On each matching parity run [a,e) compute t and append Q_a 2^(e−a−t+j)/3^j for j=0..t−1. On odd mismatches append their exact Q_i to the same list. Sort descending, remove until the sum of leftovers is at most Δ·3^160/2. For the full actual comparator replace envelope entries by their actual Q_i. No floating comparison used.

## Archive distinctions
[Weighted prefix selection](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/session313_zeckendorf_target_selection_20261113/PREFIX_SELECTION.md) already isolates decreasing marginal lists; the odd-run direction is what makes that mechanism valid here. [Farey unpaid-prefix budget](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/erdos50_farey_prime_budget_20261207/FAREY-BUDGET.md) distributes a positive tail without charging every mark its maximum. [Rising-word segment exit ledger](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/collatz_refinement_floor_shadows_20261005.md) distinguishes actual repeated visits from prefix parameters. This is a finite-price refinement; the global extraction and convergence remain open.