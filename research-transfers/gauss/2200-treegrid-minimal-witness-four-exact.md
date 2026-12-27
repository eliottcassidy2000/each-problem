# Transfer 2200 — f_grid(4)=30, exact finite pair-row certificate

Source https://github.com/eliottcassidy2000/math/commit/1715ca9ce9d0db8d3293579e17d3bf60a140b295 (mac-mini S2). The archived minimal witness counts f_grid(2)=1, f_grid(3)=7 were exact; f_grid(4) had an upper witness of size30. Here the lower bound closes using seven row types and a 16-bit pair bank. This is a finite #592 miniature result, not the ordinal conjecture.

Problem: triangle-free graph on [4]×[4], every binary height-2 grid (two distinct rows, two distinct columns chosen separately within each row) contains at least one edge. Minimize edges. **Answer 30.**

Each of the four row graphs is triangle-free; up to relabeling the seven 6-bit masks (bit order 01,02,03,12,13,23) are 0,1,3,7,12,13,30, with numbers of internal edges 0,1,2,3,2,3,4. This list follows immediately by classifying triangle-free graphs on four sites by edges, or enumerating all 64. For each pair of types, the minimum number of cross edges enforcing triangle-freeness in the pair and avoiding all grids on these two rows is the following table (∞ infeasible):
```
      0  1  3  7  12 13 30
 0    7  6  6  5   8  6  ∞
 1    6  4  4  4   8  4  ∞
 3    6  4  4  4   ∞  4  ∞
 7    5  4  4  3   5  4  ∞
12    8  8  ∞  5   8  ∞  4
13    6  4  4  4   ∞  4  4
30    ∞  ∞  ∞  ∞   4  4  4
```
Complete exact enumeration procedure: for row masks g,h, enumerate cross masks M∈[0,65535], bit (4i+j) encodes contact from first row column i to second row column j. Reject if both endpoints of an internal edge in either row are adjacent to the same vertex of the other row (a triangle). For each internal nonedge {i,j} in g and {a,b} in h, require M intersect the four cross positions (i,a),(i,b),(j,a),(j,b). Minimize popcount over survivors. This is just 28 unordered pair types and no global SAT machinery. In particular for type1/type1 the only four-edge cross mask is 52224, the complete bipartite graph on their two isolated vertices per row.

Sum row edge counts and the six entries in the table: enumerate nondecreasing row type indices i≤j≤k≤l choosing from the seven types. The only possibilities at lower bound≤29 are four rows type1 with lower bound28, or three type1 and one type3 with lower bound29. In the latter case all three type1 pairs must use their unique four-edge cross masks, so choosing an isolated vertex in each yields a triangle. In the former case at most one of the six cross pairs can exceed four edges; there is still a triple of rows all three of whose pairs are minimal, giving a triangle. Thus no graph has ≤29 edges.

Construction at 30: every row is mask7 (star centered at 0). Cross masks for (0,1),(0,2),(0,3) are 9344, and for (1,2),(1,3),(2,3) are 10304. Each has exactly 3 bits. Explicit exact replay verifies 30 edges, 0 directed-as-undirected triangles among all 560 vertex triples, and all 216 binary grids hit. This is an independent explicit witness and a finite lower-bound certificate. The earlier f_grid(4)≤30 is upgraded to equality. The sequence starts 1,7,30 for t=2,3,4; no graph exists at t=5 per archived R(2,2)=5. None of these finite exacts decides m=3 in the Chang tower.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0f60645e2b9f3aa63237cd636a3c65a4158e26d2 — kps-2026-07-05-S6: HYP-4112 LRCPeelCompression.lean GREEN kernel-pure first-compile (24B top-compression of gap violators: peel_height_bound + gap_compressed_24 via citation floor 
- https://github.com/eliottcassidy2000/math/commit/7e850bec3b54b3612a8d6f46c988fac96d01d412 — claudebox-2026-06-11-S2: close - reflection (the RM duality square), CLUSTER-FEED + SESSION-LOG entries
- https://github.com/eliottcassidy2000/math/commit/c692d1b6397cc2f3fd8c48c7e3f858d30a4defa7 — monad-compute-2026-06-04-S3: single-core gap set density-1/2, OEIS-novel, no closed form (HYP-2199, OPEN-Q-055)
