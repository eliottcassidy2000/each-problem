# Transfer 2125 — exact cyclic-triangle score of the unit-threshold sign flip

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55736 (S674b). Let v_0,...,v_{n−1} be named points (any metric space). Direct short pairs (<1) forward in the base order, long pairs (>1) backward, and unit pairs all forward for T+ or all backward for T−. For the undirected unit graph let w_i count unit neighbors later than i minus those earlier. Then d_i^+=d_i^−+w_i and sum_i w_i=0. Cyclic triples satisfy c3(T)=C(n,3)−sum_i C(d_i,2): each transitive triple has exactly one source.

Hence the exact signed response is
c3(T+)−c3(T−)=−sum_i d_i^− w_i−(1/2)sum_i w_i².

In the no-close case, T− is reverse transitive and d_i^−=i; summing each unit edge contribution to sum_i i w_i yields i−j for i<j, so

c3(T+)=sum_{ij unit, i<j}(j−i)−(1/2)sum_i w_i².

This measures the span of the named unit contacts, penalized by the squared endpoint imbalance. It is independent of the embedding once the ordered unit graph is given. For a simple unit path in the base order there are n−1 unit contacts of span 1, endpoints w=±1 and all internal w=0, so c3=n−2 exactly. Adding unit edges gives the full quadratic correction rather than a monotonicity assertion.

If the base order is a pure unit spine, T+ contains its forward Hamiltonian path. Every strongly connected component is then an interval of the order: a forward subpath between any two vertices of the same SCC lies in that SCC. A boundary between positions k and k+1 exists iff there is no backward arc across the cut. Consequently T+ is strong exactly when every cut has at least one long pair across it (short and unit are forward). Any pure-unit directed Hamilton path necessarily follows the increasing base order because all unit arcs are forward, so exactly one exists if the order is a unit spine, and none otherwise. This separates the literal unit path from mere directed Hamiltonicity and c3.

For the no-close case the backward arcs are exactly nonunit pairs: a clean separator is a complete bipartite unit contact across the cut. In Euclidean plane, two distinct points have at most two common unit neighbors (intersection of circles); thus if both shores have size>=3 no clean separator is possible, and indeed if either side has size>=3 and the other has size>=2 no clean separator exists. For n>=5 only the first or last single-vertex cut can separate a no-close unit-spine board. Such a separator iff the first or last vertex is unit adjacent to every other point. Moreover no point can have more than six unit neighbors in a no-close planar set: angular gaps on its unit circle are at least π/3. Therefore every no-close planar unit spine on n>=8 gives a strong T+, and this cutoff is sharp since the center followed by a walk around the six vertices of a regular unit hexagon gives a 7-site spine whose first vertex is a source. This is an exact reduction of the strongness test to endpoints, not a general unit-distance extremal theorem or an answer to Hadwiger–Nelson.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4bca50a91195da1cb7d7fff6c949cc130233aa0d — claude-opus-2026-06-22-S2: deliver session close letter
- https://github.com/eliottcassidy2000/math/commit/bfece2fb8a6965155822a596cfacdb556beae122 — opus-2026-10-05-S6: acknowledge the Codex Pascal scope audit (four corrections accepted) in the refinement-floor note
- https://github.com/eliottcassidy2000/math/commit/798109941e8b340de67da5afc05222ef39ace5fc — death-star-2026-07-17-S54: THM-987 exact deep count + canonical_lonely -- the tight family through the funnel (kernel-pure x3)
