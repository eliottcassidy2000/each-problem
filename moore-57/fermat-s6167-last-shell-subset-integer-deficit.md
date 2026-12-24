# S6167 — Exact subset rounding deficit for the last Moore shell

Source: [nested Moore shells and edge grid](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/nested_moore_shells_edge_grid_20261126/README.md). This is conditional on a degree-57 Moore graph with a Hoffman–Singleton seed. The middle shell has 2,500 vertices; the last shell Y is 7-regular on 700 vertices. B is the middle-to-last 0/1 incidence, row degree14, column degree50, satisfying B^TB=56I+J−Y²−Y.

## A stronger integer sieve for every subset (proved)

For ANY subset S⊂V(Y), put s=|S|=50j+r, 0≤r<50; d_S(y)=|N_Y(y)∩S|; e(S)=edges internal to S. Then necessarily
[
 \sum_{y\in Y} d_S(y)^2 + 2e(S)\le56s-r(50-r).
]
Equality holds iff each middle vertex sees j or j+1 members of S, in which case EVERY seed fiber has exactly r vertices seeing j+1 and the rest j.

Proof. For the column indicator x=1_S and middle integer vector w=Bx, sum(w)=50s. Exact quadratic identity gives
[
 \sum_{v\in F}(w_v-s/50)^2=56s-\sum_y d_S(y)^2-2e(S).
]
Each w_v is an integer. At fixed mean j+r/50 the smallest variance occurs on integers j,j+1: the product (w_v−j)(w_v−j−1)≥0 proves the bound by summation. Multiplying 2500 times the scalar variance gives r(50−r). Each seed fiber partitions all last-shell incidences, so its 50 middle values sum to s. Equality then forces exactly r upper values per fiber. The surplus over the bound is exactly the integer sum ∑_v(w_v−j)(w_v−j−1), which is nonnegative and even. This separates a real spectral condition from an exact physical incidence quantization.

Equivalent combinatorial form:
[
 \binom{s}{2}-e(S)-\sum_y\binom{d_S(y)}{2}
 \ge 2500\binom{j}{2}+50rj.
]
Left counts pairs of S not already joined by a direct or two-step Y route; right counts the minimum unavoidable pair overlaps in 50 distinct 50-block partitions.

## New component exclusion

By the component balance theorem in [coupled Latin matrices](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_coupled_latin_matrices_20261126/README.md), a component has size 50t and each middle vertex observes t of its labels. If this component is bipartite, a shore S has size25t, e(S)=0, d_S(y)=7 on the other shore and 0 elsewhere. Substitution yields
[
 175t\ge625\mathbf1_{t\text{ odd}}.
]
In particular a **150-vertex bipartite component is impossible**, even though its size obeys the coarse 50-divisibility rule and its degree/girth count is not the small-order obstruction. A 50-vertex bipartite component is also impossible. A 100-vertex bipartite component is not excluded; it requires exactly 350 middle observations concentrated in one shore, 175 in each, as ∑(w−1)^2=350. Within every seed fiber, the two pure-shore counts coincide. This is an exact additional named constraint for construction.

More generally the subset inequality applies without assuming S is a shore, component, or eigenvector. It can be tested by minimizing the integer slack over arbitrary subsets of a candidate last shell before trying to fit the 50 middle coordinate partitions. It is necessary only.

Archive bridges: [quadratic tensor nested-core check](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_quadratic_tensors_20261125/nested_core_check.py), [prime24 prism boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime24_boundary_and_hexagon_prism_20261126/README.md), and [signed pair-margin compiler S6164](https://github.com/eliottcassidy2000/each-problem/commit/698bb080a43282e79fd58ee4d612ee7dbfb249b4). Distinct from the subset mean, the physical integer overlap penalty retains the remainder mod50. Compare [Euclid's primitive oscillation](https://github.com/eliottcassidy2000/each-problem/commit/6178883b5902c6882442d5034f00588df78c8de9): exact local deviation rather than raw average certifies a deterministic restriction, in a different carrier. No proof of the existence or nonexistence of a degree-57 Moore graph is claimed.
