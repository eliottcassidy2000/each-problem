# Transfer 945 — exact streaming cycle detection requires quadratic information
Source: https://github.com/eliottcassidy2000/math/commit/9dfdfc63d26f8418203ab49f3c6f896f88b3b51d (S92 applications inventory, especially microservice/dependency cycle monitoring).
The archived score-cancellation sieve can be a heuristic, but an exact detector has a basic information bound. No real service or external system is targeted.

## Theorem
Consider an insertion-only stream of simple directed graph edges on 2m named vertices, asking after any insertion whether the graph contains a directed cycle. Every deterministic exact one-pass monitor needs at least m² bits of retained state in the worst case; for worst-case error ε<1/2 a randomized monitor needs at least m²(1−h₂(ε)) bits (public random tape allowed).

Proof: split vertices into A={a_i} and B={b_j}. For arbitrary binary m×m matrix X, stream exactly arcs a_i→b_j with X_ij=1 in fixed order. This graph is acyclic. Given any queried coordinate (i,j), next insert b_j→a_i. A directed cycle exists iff X_ij=1: without the named reverse edge from a_i to b_j, the only return arc cannot complete a cycle, as all other arcs go A→B. Therefore the monitor state is a one-way encoding supporting every bit query; two different matrices require different deterministic states. For random X uniform, public randomness R independent of X, state S, every bit can be decoded with average error at most ε from S,R and its coordinate. The binary entropy bound gives H(X_ij|S,R)≤h₂(ε), whence H(X|S,R)≤m²h₂(ε) by subadditivity. Hence state bit length ≥I(X;S|R)≥m²(1−h₂(ε)). A reverse two-cycle is allowed in a general dependency digraph. If the graph class forbids opposite arcs, replace the query by b_j→c→a_i with a single extra vertex c; the same proof works for cycles of length 3. Total vertices 2m+1, same quadratic bound.

An elementary score counterexample even for oriented digraphs: A path 1→2→3→4→5 and the graph 1→5 plus 2→3→4→2 have identical named indegrees and outdegrees, yet one is acyclic and one contains a directed triangle. Net score and per-item observation totals cannot certify the property. This is consistent with transfer 939 and Lagrange's residual flow refinement; a named edge observer reads more than aggregate degrees.

The bound concerns exact or bounded-error detection on arbitrary streams; it neither rules out O(1) amortized updates with large memory nor quantifies the usefulness of a statistical warning signal in a restricted workload.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/fe3c470462410da8027f37a712d7308a6bdae137 — kind-pasteur-2026-07-16-S128c34: THM-927 quintic wall (S5 unsolvable wall location + exact avoidance polynomial p(1)=0, anti-Lee-Yang) + HYP-7140 + session log
- https://github.com/eliottcassidy2000/math/commit/72a1b97e3d9c9694710f0dcdcfab4105da4f4454 — kind-pasteur-2026-03-14-S93: session close — rational archaeology, CF of 0.27, Fibonacci ratios, 7 ideas
- https://github.com/eliottcassidy2000/math/commit/425f8b93047163c577a87901b8c85bcd5e050ada — opus-2026-03-14-S71k: session close — Baer-Fibonacci-discriminant unification
