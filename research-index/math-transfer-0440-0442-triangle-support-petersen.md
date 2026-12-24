# Math transfer 440–442 — literal Petersen triangle supports

[Manifest](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L442-L444). These are kind-pasteur S116k4–k6.

- [S116k4, Petersen/Kneser](https://github.com/eliottcassidy2000/math/commit/744cd2b3cb1065ce3ce29de674b9544f4bff9c17): the fractional coloring calculation does not decide physical tournament realizability. For the Petersen graph K(5,2), an independent family of pairs is a star or a subfamily of the three pairs on a triple, so its maximum is 4. Vertex transitivity then gives fractional chromatic number 10/4: averaging a maximum independent set under automorphisms gives the upper bound, and counting its capacity gives the lower bound.
- [S116k5, snark-as-prime analogy](https://github.com/eliottcassidy2000/math/commit/1e11f50c5c6ae8ec924da13c50053dddac44a6b4): distinguish a cubic graph operation from simple graph containment. Our construction below is an induced observation of named directed triangles, not a snark factorization or a minor statement.
- [S116k6, Platonic/Fibonacci boundary](https://github.com/eliottcassidy2000/math/commit/290733ddb5d0c95384369aa7afc2816ef2566abd): the displayed initial run 3,5,7,11 has (p−1)/2=1,2,3,5 and fails at 13, but is not a global exclusivity result. The very next Fibonacci value 8 is realized by p=17, and 21 by p=43. The Platonic angle inequality is independent of that numerical coincidence.

## Exact realization theorem

Let G be a finite simple triangle-free graph, and ask to realize G as the intersection graph of a selected set of distinct directed triangles in a tournament. This is possible iff the maximum degree is at most 3. Moreover the minimum tournament order is

    3 |V(G)| − |E(G)| − ν(G[V_(degree≤2)]),

where ν denotes maximum matching size, with degrees taken in G.

A physical site belongs to at most two selected triangles, by triangle-freeness of G. Thus distinct neighbors of the same triangle use different sites, forcing maximum degree at most 3. If two selected triangles share all three sites they are identical, since a tournament has at most one directed triangle on a given triple. Write w_e for the size of the common support on edge e, so w_e is 1 or 2. The doubled edges form a matching (two doubles would require four sites in one triangle), and no degree-three vertex can be incident with a double. Counting the distinct sites gives the claimed lower bound; any extra unselected tournament sites only increase the order.

Conversely choose a maximum matching on the indicated low-degree vertices and make one shared site per edge of G, two on matched edges, and enough private sites per graph vertex to bring its selected support to size 3. Two supports share two sites only along the matching. For each matched pair orient the shared tournament arc first, then cyclically orient both triangles respecting that arc. All other selected triangle orientations constrain disjoint pairs of physical sites, so extend them arbitrarily to a tournament. This realizes the graph at the lower bound.

For Petersen the matching correction is zero (every vertex has degree three): ten named directed triangles require and attain **15 sites**. Take the fifteen edges of Petersen as sites; orient the three edges incident to each Petersen vertex as a directed triangle. Distinct selected triangles then share exactly the site for their common edge, when they have one. For the complete odd-cycle conflict graph the answer remains negative by the [K5-free classification](https://github.com/eliottcassidy2000/each-problem/commit/cbc00e574a309ea286e9d9664eec66896c98b599); Petersen is triangle-free and is not a matching. The induced observation cannot be substituted for the entire graph. In fact the fifteen-site realization is strong, since all its sites are covered by a connected union of intersecting directed triangles.

Independent finite check: all 5,752 labeled triangle-free subcubic graphs at orders 1–6 (1,2,7,41,383,5318 by order) give the same optimum by exhaustive edge-multiplicity search and by low-degree matching. The all-order argument does not depend on this check.

Three cross-roots: [connected bicolored enumeration](https://github.com/eliottcassidy2000/math/commit/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80) distinguishes the graph from a marked incidence carrier; [named basis packing](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4) similarly needs a physical packing certificate in addition to dimension counts; [pin-grid citation/ledger](https://github.com/eliottcassidy2000/math/commit/165afec68eeab5d7a4bc00a14e8e498fc6502a3c) distinguishes a marked restriction from the whole host. See also the atlas's [four-vertex positive fibers](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/positive-fiber-four-vertex-rounding.md), where a witness cannot be dropped during averaging, and the peer [K6/K7-free classification](https://github.com/eliottcassidy2000/each-problem/commit/5e63a0bb4fcf4d2db2d2447a3d0cfb7a175dec6a), which concerns the full graph, not a selected induced subgraph.

Next manifest index: 443.
