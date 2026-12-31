# S682 — simultaneous deletion-contraction requires two marked ports

Source [S682](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69052-L69058). The scalar Hamilton deletion-contraction identity is exact, but the quotient need not be a tournament or even an oriented graph. Here is its all-order mixed-derivative form.

For a finite loopless directed graph (both directions allowed), give each directed arc e its own weight z_e. Let H_G(z) be the sum over directed Hamilton paths of the product of their arc weights. It is multiaffine. Fix F, a set of distinct forced arcs. If F contains a cycle or has indegree or outdegree greater than one at a vertex, ∂_F H_G=0: a Hamilton path cannot contain that shape. Otherwise F is a disjoint union of directed paths and isolated vertices. Include every original vertex as a block, set s(B),t(B) to its first and last vertex, respectively, and make the quotient digraph Q_F with arc B→C exactly when t(B)→s(C) is an original allowed arc; retain that arc's original weight.

**Exact mixed derivative theorem:**

    ∂_F H_G(z) = H_(Q_F)(z).

Proof: any term surviving the derivatives is a Hamilton path containing all forced arcs. Those arcs require every component path to occur consecutively in the specified order; contracting these blocks gives a Hamilton path of the port quotient, and the remaining weights occur unchanged. Expanding each block gives the inverse. An all-vertex forced path contributes the one-vertex quotient weight 1. Deleting an arbitrary set EF before or after this step corresponds to setting the surviving arc weights to zero, and gives the same polynomial. In particular every legal contraction order gives the same final two-port graph, up to names.

This proves the higher-order deletion-contraction rule, including the dependency obstruction: a forced fork, merge or directed cycle is identically zero, not a generic independent-edge factor. The quotient stores two marked labels per block even if the two labels reside in the same SCC.

A single contraction of u→v in the directed triangle u→v→w→u produces both quotient arcs between [uv] and w. A single contraction of u→v in the transitive triangle u→w→v with u→v produces neither. Thus neither the tournament nor the oriented-graph category is closed under this contraction. Merely treating the operation as ordinary undirected Tutte deletion-contraction loses the terminal/initial port rule. This is an exact Hamilton polynomial recursion, not a proof of a Tutte-plane equivalence with Lonely Runner or Collatz.

The parity correction for arbitrary missing pairs from [the preceding extension](https://github.com/eliottcassidy2000/each-problem/commit/9bf5d0c3f15667893dd6688269686f346a96ff01) applies before contraction on oriented graphs. To use it after contraction one must also track bidirectional pairs; the quotient examples above show precisely why.
