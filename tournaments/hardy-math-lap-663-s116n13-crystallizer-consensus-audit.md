# S116n13 transfer: preference crystallizer oscillation, strict repair, and exact bottleneck consensus

[Archived crystallization engines](https://github.com/eliottcassidy2000/math/commit/ea471e2cf72f8fe804f2815dbdc8c2556d4ac42c) gives executable Engine 1: form a weighted majority tournament, repeatedly choose the arc with smallest current *signed* vote margin among all directed triangles, reverse it, and stop at 100 flips or when no directed triangles remain. Engines 2,3,6 reuse it for ranking, tradeoffs and anomaly detection. The archived examples mostly had no initial cycles. Its returned variable described as H is actually the remaining directed-triangle count, not the Hamilton-path count. Neither successful finite example nor deterministic iteration guarantees convergence, and flipped arcs are not a statistically identified anomaly class.

## Literal period-two failure at the first possible order

Give the six majority directions on four sites as follows:
    1→0, 2→0, 0→3, 2→1, 3→1, 3→2,
with distinct positive margins M,1,M+1,2,3,M+2, for integer M≥4. This can be realized by supplying exactly the indicated number of winner-loser votes per pair in the archive's vote-list convention.

The unique cheapest arc on a directed triangle is 2→0 (triangle 2→0→3→2). Reversing it creates the directed triangle 0→2→1→0. It now has signed margin −1 and all other edges positive, so the next step reverses the very same edge. The original state returns. The process repeats forever; a 100-step cutoff returns the original cyclic tournament. No choice of tie-breaking is involved. On three sites a directed triangle is the only possible cycle and one reversal makes it transitive, so four is the smallest possible order.

## Exact triangle Lyapunov repair

Let d(u) be the current outdegree and C the number of directed triangles. By the unique top vertex of a transitive triple,
 C=binom(n,3)−Σ_u binom(d(u),2).
Reversing u→v changes the two degrees to d(u)−1,d(v)+1, so the decrease in C is exactly d(v)−d(u)+1.

In every directed triangle at least one edge u→v has d(v)≥d(u), since the three degree differences sum to zero. Only permit edges belonging to a directed triangle and satisfying this degree inequality. Among them choose the lowest current signed margin, as before. Every flip now strictly decreases C, by a positive integer, and whenever C>0 a permissible arc exists. Hence at most the initial C flips produce a transitive tournament. This is a real potential-based terminating version, with explicit worst-case finite budget, unlike the original cap.

The repair does NOT approximate weighted disagreement uniformly. On the four-site family above, initially degrees are (1,1,2,2) and the only eligible arcs are 1→0,0→3,3→2. The cheapest eligible arc is 1→0 at cost M. Then the unique cheapest eligible arc is 2→0 at cost1. The order 0,3,2,1 results, final weighted disagreement M+1. But the order 1,0,3,2 disagrees only with 2→0,2→1,3→1, total cost6. Hence the final cost/optimal ratio is unbounded with M. Termination and weighted quality are two distinct guarantees.

## A non-oscillating alternative with an exact different objective

The weighted objective appropriate to an ordinal consensus may instead be *lexicographic fidelity* to a declared priority list, not minimum total disagreement. Sort majority arcs by decreasing margin, with a fixed declared tie order; accept each arc unless adding it would produce a directed cycle in the accepted DAG. At the end return any topological order. For every rejected arc u→v, the earlier accepted graph already contains a path v→u, so every eventual topological order necessarily disagrees with this rejected arc. All earlier accepted arcs remain feasible. Conversely whenever a new arc can be added, there exists a total ordering obeying all accepted arcs and the new one, by acyclicity.

By induction on priority this is exactly the lexicographically maximal agreement bit vector over all total orders (the previous rejected arcs are already forced reversed by paths of accepted arcs). Since every unordered pair appears, the final order is unique for the declared priority. Acyclic acceptance also takes only binom(n,2) tests.

The algorithm minimizes the largest reversed majority-edge margin, not necessarily their sum. More invariantly this exact optimum is
 B(T)=max_(directed cycle Γ) min_(e∈Γ) weight(e), with B=0 for an acyclic board.
Every order rejects an edge from each directed cycle, giving the lower bound. All arcs of weight >B form a DAG, so an order extending them attains it. Equivalently, the descending acceptance algorithm skips an arc of weight w only when the earlier accepted reverse path gives a directed cycle all of whose edges have weight ≥w, so w≤B. This must use cycles of the threshold subgraph, not only directed triangles of the complete majority tournament: on a directed four-cycle give the cycle arcs weight M and both chords weight1. Every triangle contains a chord, so the max-min triangle margin is ≤1 while every ranking loses an M arc. The named long cycle is the missing mark.

The weighted threshold can also give a partial order, if one wants to honestly preserve unresolved high-priority tradeoffs: at any fixed threshold form the graph of strong arcs and collapse its SCCs. Its condensation is a DAG and an SCC with more than one vertex is an explicit conflict certificate, not proof of fraud or noise. The ranking objective must be chosen independently of the iteration.

## Exhaustive small-order replay

For all labeled tournaments through n=6 (one board per arc-mask; positive margin 1+k on lexically enumerated edge k, so distinct fixed absolute weights), replayed the literal signed-minimum and strict-degree-gated versions. Repeated state detection replaces the archive's arbitrary cap.

|n|boards|original loops|original terminates|max gated flips|
|---:|---:|---:|---:|---:|
|1|1|0|1|0|
|2|2|0|2|0|
|3|8|0|8|1|
|4|64|10|54|2|
|5|1024|504|520|4|
|6|32768|26302|6466|8|

All observed loops had period2 (no general period classification asserted). The gated method terminated on every board, and at each step an independent triangle-count calculation agreed with the exact decrease. The original n=6 loop fraction under this named priority law is 26302/32768; this is not an empirical statistic about real preference data.

Replay: enumerate masks 0≤m<2^binom(n,2); for each current state compute d and list directed edges u→v with a witness w satisfying v→w→u. Original picks smallest signed weight (positive iff present in the initial mask). Gated version filters d(v)≥d(u) then uses the same choice. Reverse one bit; compare new triangle count from C formula, store all states until transitive or repeated. This directly reproduces the table without random sampling.

Three archive lenses: [Landau score-square triangle read](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [path reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [leading terms versus local traps](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4). The graph of chronological scholarly results could use the accepted-DAG priority rule, but a score, proof review and rank priority are different observables. The [recent physical fixed-score switch capacity](https://github.com/eliottcassidy2000/each-problem/commit/fd574f0227e14942fb98b3ea3bf4b035bd0da609) illustrates the same need for explicit admissibility instead of assuming that a count implies a legal change. This is an algorithm audit and a scoped consensus theorem, not human preference validation or an assertion about Hamilton-count extrema.
