# Transfer 1113 — Exact width of the Hamilton ascent poset is not level width

Source https://github.com/eliottcassidy2000/math/commit/e8d60926dd755fe8e607970074676896f64002d6 (KPS S20aj). The archive sets width=max number of classes sharing H, a lower bound for the actual reachability-poset width, and defines sources/sinks only by global extrema. This misses incomparable classes on different levels and nonglobal strict sinks. Our preceding transfer gives the actual sink profile; this one computes true width through n7.

For each n construct the strict one-flip DAG with edges H increasing, and take its transitive closure (reachability). By Dilworth's theorem, width equals number of classes minus maximum matching size in the bipartite graph with left/right copies of each class and an edge i_L→j_R iff j is reachable from i. Maximum matching gives an upper certificate (minimum chain cover); an explicit antichain from alternating reachability gives the lower certificate. The exact results are:

| n | classes | largest H level | true width |
|---|---:|---:|---:|
|3|2|1|1|
|4|4|2|2|
|5|12|3|3|
|6|56|6|9|
|7|456|15|35|

At n6 an antichain of nine representatives is (314,140,154,24,147,81,178,72,28), in lexicographic bit convention lower→higher for bit1. Their H values respectively (15,15,29,23,23,23,15,15,23). At n7 one 35-element antichain consists of masks
792,1650,1196,5619,1075,610,316,1078,4654,1269,550,4715,819,1394,675,292,665,296,352,613,184,1521,306,700,822,1395,272,565,664,369,745,309,570,677,1388.
Its H ranges from 37 to75. The maximum matching sizes are 47 at n6 and 421 at n7. These certificates use true reachability, not merely direct-edge independence.

Replay: build reps, hs, adj as in Transfer 1112; sort by decreasing H and compute reach[i]=union over strict successors j of {j}∪reach[j]. Use augmenting paths for bipartite maximum matching. From unmatched left vertices, follow nonmatched forward edges and matched backwards edges to reachable sets Z_L,Z_R; the maximum antichain is the set of labels in Z_L but not Z_R, and width is N−matching size. This is exact on the finite graph. Level width is not a valid shortcut, and there is no all-order width law established here.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/8f310e67456c0860da4036365dd0eb04fa032c12 — opus-2026-03-22-S204: session close — Platonic solids, G_5+ non-planar, creative interchange
- https://github.com/eliottcassidy2000/math/commit/a5b4839da2a1752a6094d017c583be131bad795d — kps-2026-06-22-S30: measure-level D(E)<=p0(E) formalized (LRCDenseCovers extended)
- https://github.com/eliottcassidy2000/math/commit/e153c5379bc859af42de03f032e61d63b7a22cd1 — kind-pasteur-2026-03-21-S18x: Where the Tower Reaches — 8 domains from proteins to consciousness
The Platonic metagraph's nonplanarity illustrates global features beyond equal V,E; measure-level containment and the tower applications remind us that removing an intermediate constraint changes the object. Actual comparability, not the scalar H ordering, is the binding relation.
