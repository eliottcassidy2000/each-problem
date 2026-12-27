# S273 transfer 485: sharp Hamilton entropy with a fixed number of backward arcs

The pinned [microscopic entropy theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session273_tournament_foundations_20261111/microscopic/PROOF.md) realizes any nonnegative finite Hamilton entropy on a sequence approaching the transitive tournament using O(n) arc edits. In fact **a constant number of edits suffices**, and there is a sharp entropy ceiling for each fixed edit budget.

Let M_k(n) be the maximum directed Hamilton-path count over n-vertex tournaments obtained from a single transitive order by reversing at most k arcs. The ordering is chosen freely; equivalently distance to some transitive tournament is ≤k. Write H for directed Hamilton-path count.

## Theorem

For k≥1 and n≥2k+1,

(k+1)^(n−2k) ≤ M_k(n) ≤ sum_(r=0)^k (k)_r (r+1)^n ≤ e k! (k+1)^n.

The lower bound is attained as an inequality by a STRONG actual tournament with precisely k specified arc reversals. In particular for fixed k, lim log M_k(n)/n=log(k+1). The same leading entropy holds when maximizing only over strong tournaments in that edit class. For k=0, H=1 exactly.

### Upper bound: mark the actual backward edges in each path

Fix the transitive reference order and its ≤k reversed arcs. Any directed Hamiltonian path makes r descending adjacency steps, each using a distinct reversed arc. Their ordered list has at most (k)_r possibilities. Cut just after each such step to obtain r+1 ascending runs. Assign every named vertex to one of these r+1 runs; its within-run order is then forced by the reference order. The list and assignment uniquely determine at most one entire path (many choices are invalid, harmless for an upper bound). Hence at most (k)_r(r+1)^n paths with r reversals. Sum over r. Finally sum_(r=0)^k (k)_r = k! sum_(j=0)^k 1/j! < e k!, with the common factor (k+1)^n. No claim of exact maximum at a finite n is made.

### Lower bound: one literal partition bank per reversed matching

Take a reference order consisting of k low sites a_1,...,a_k, then n−2k interior sites in increasing order, then k high sites b_1,...,b_k. Reverse precisely the k arcs a_i→b_i to b_i→a_i. Arrange a_1 as first and b_1 as last in the reference order, retaining arbitrary order for the other high sites. Since at least one interior site exists, none of the reversed arcs was a consecutive forward edge. The full increasing chain closed by b_1→a_1 is a directed spanning cycle, so the board is strong.

Partition the n−2k interior sites independently into k+1 named bins X_0,...,X_k. Write each bin in its increasing order and use the following Hamilton path:

X_0, b_1, a_1, X_1, b_2, a_2, X_2, ..., b_k, a_k, X_k.

Each b_i→a_i is its physical reversed arc. Every remaining join is increasing and legal. In particular if X_i is empty between a_i and b_(i+1), that forward arc is not one of the reversed matching edges because the labels differ. Empty initial/terminal bins are allowed. A path recovers its bin assignment, so there are (k+1)^(n−2k) distinct paths. This establishes the lower bound.

For fixed k the additive logarithmic losses 2k log(k+1) and log(e k!) are constants independent of n, proving the sharp limiting entropy. For growing k=o(n), the lower bound also gives log H/n≥(1−2k/n) log(k+1) on the same strong construction.

## Sharp leading prefactor (fixed k)

In fact
M_k(n)=k! (k+1)^(n−2k)+O_k(k^n)
as n→infinity, for each fixed k≥1.

The upper bound above already bounds paths using at most k−1 reversed arcs by O_k(k^n). Consider paths using all k. If the reversed arcs share an endpoint, either two have the same source or target (impossible for a path using both), or a vertex is both a head and a tail of reversed arcs. Then those two descending steps must be consecutive, and the ascending run between them is a singleton. For each possible ordered backward-edge list, at least one slot is unavailable to free vertices, so the same run assignment count is ≤k^n rather than (k+1)^n. If the reversals are disjoint, their 2k endpoints have forced run assignments for a given ordered backward-edge list (source at the end of the preceding run, target at the start of the next). Only n−2k free vertices remain, yielding at most k!(k+1)^(n−2k) paths using all k reversals.

In the separated matching construction above, EVERY permutation of the k reversed arcs gives valid paths by putting interior vertices in its k+1 runs. Empty intermediate bins are legal since consecutive reversed edges have different labels. Each path using all k is obtained uniquely this way, giving exactly k!(k+1)^(n−2k) such paths. The smaller-backward-count contribution is O_k(k^n) in every graph. This proves the claimed sharp prefactor, also in the strong-only maximum. For k=1 it recovers the familiar 2^(n−2)+O(1) scale. Independent subset endpoint checks on this matching construction for k=1,2,3 and 2k+1≤n≤10 include H=257,1777,4001 respectively at n=10.

## Arbitrary entropy with bounded absolute edit budget

For any desired λ≥0, choose fixed integer k≥1 with log(k+1)≥λ (λ=0 can use a transitive tournament). On s_n=floor(λ n/log(k+1)) sites use the strong reversed-matching construction and ordinally append n−s_n singletons. If λ>0 then s_n→infinity; the finite prefix with too few sites can be defined arbitrarily. The inherited ordinal product law gives H of the whole graph equal to H of its strong core. The theorem squeezes log H/n→λ, while the graph differs from transitive by at most k arcs for EVERY n. This is a major strengthening of the original O_λ(n) edit budget, including arbitrarily large prescribed finite entropy.

At the exact threshold λ=log(k+1), no padding is needed and the whole graph is strong. For every diverging k_n=o(n) the strong construction has entropy→infinity with only sublinear edits. The transitive macroscopic limit is unchanged. A fixed unlabelled sample of size j sees one of the changed arcs with probability ≤k (j)_2/(n)_2, so even linear-in-n path entropy can occur with only O(k/n²) sampling visibility. This does not make the graph exactly transitive or identify its microscopic H.

## Archive lenses and peer bridge

- [Physical gauge transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session273_tournament_foundations_20261111/interfaces/PROOF.md) retains actual seam labels; each reversed matching edge is used as a literal run separator here.
- [Orbit-conditioned growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session273_tournament_foundations_20261111/orbits/PROOF.md) separates finite induced ability from fixed arithmetic target.
- [Arithmetic clock observer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session273_tournament_foundations_20261111/wildcard/PROOF.md) retains order and arrival marks, which are exactly what distinguishes the bin assignments.
- The peer's [score-fiber skip tilt](https://github.com/eliottcassidy2000/each-problem/commit/aaef14b6c530ac4ad49e6b5e871422329dd0a645) distinguishes typical unmarked boards from a high-count weighted sector. Here a deterministic extremal family has huge H with vanishing edit distance, and the run labels furnish its information budget.

This is not an arbitrary tournament edit-distance characterization, a statement that every large H is attained with k flips, or a proof of Chan–Pak.
