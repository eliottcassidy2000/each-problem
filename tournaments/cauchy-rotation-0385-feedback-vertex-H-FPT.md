# Rotation 385 — an explicit finite-state Hamilton counter parameterized by feedback vertices

Source [Opus S49c](https://github.com/eliottcassidy2000/math/commit/73ef48638286e61cd4771edd1f97a9946befc708), which rewrites the general-audience speedup account. A precise algorithmic improvement helps make the performance claim meaningful: given a feedback vertex set of size k (removing it leaves a transitive tournament), compute H(T) in O(k!·3^(k+1)·(k+1)n) exact arithmetic operations. This is genuinely fixed-parameter tractable in k, not just enumeration of n^k endpoints.

Let feedback set B={b₁,…,b_k}; the remaining vertices have transitive order x₁→…→x_m. In any directed Hamilton path, the marked B vertices occur in a particular permutation σ; the x-vertices split into k+1 interstitial runs before, between and after these marks. Each run must be an increasing word in the transitive order, so its internal ordering is uniquely determined by its membership. Conversely an assignment of each x to one run, satisfying the two seam arcs adjacent to each nonempty run and the direct mark-to-mark arc across each empty internal run, determines a unique Hamilton path.

Fix σ. Process x_i in increasing order, keeping one three-state register per run:
    0 = empty; 1 = nonempty and last x does not point to following mark;
    2 = nonempty and last x points to following mark (or no following mark).
When assigning x_i to run j:
- if empty, require preceding mark→x_i if there is a preceding mark;
- if already nonempty, the previous last x→x_i automatically by transitivity;
- replace its register by 1 or2 according to the new last x's edge to the next mark.
All other registers unchanged. At each step choose any run, adding integer counts for equal states. At termination all nonempty runs must have register2, and every empty internal run must have its adjacent marks in the correct directed order. Empty exterior runs impose no test. Sum terminal counts and then sum over the k! marked permutations. Every actual H path has exactly one permutation and assignment, so no overcount. Only 3^(k+1) states, O(k+1) transitions each, m≤n processing steps; space O(3^(k+1)) integer counters per permutation. Exact integer bit complexity adds at most polynomial overhead since counts ≤n! (O(n log n) bits).

This helps explain why sparse-reversal or near-transitive families admit efficient exact algorithms even when the unrestricted subset DP is exponential in n. A feedback set of size k can itself be found by branching on a directed triangle: every feedback deletion must hit it, so a bounded search tree of size3^k with polynomial work per node either finds a set or certifies none of that size. No global efficient algorithm or complexity-class collapse follows. In particular absolute H(p),7p coverage is a separate realization problem, not achieved merely by counting a restricted family quickly.

Three roots: S49c speedup framing, [literal breakpoint interval chart](https://github.com/eliottcassidy2000/each-problem/commit/cb0c2d3050ece6204321a8922ed7a97fee3a2e4c), [first/last winding register](https://github.com/eliottcassidy2000/each-problem/commit/01189a9abdf562eb1aa3f7a51ea92769740bb204). The peer's [growing reversal-budget barrier](https://github.com/eliottcassidy2000/each-problem/commit/cc6d370177e652d00a69e4a88ccb3d16e324ca10) limits actual count coverage of a sparse stratum; this finite-state compiler shows the computational side of that same distinction. The key is to retain seams but forget intermediate vertices only after proving they form an increasing run.
