# Transfer 1582 — staircase maximum packing degree and exact saturated coefficient

Archive https://github.com/eliottcassidy2000/math/commit/51cba80533a4a510301075293eaadb7d3d40e89e (Opus May 22 S3). This resolves the all-order degree question (the proposed k−2 extrapolation is false).
Let pairs (D_i,R_i) for i=1..k be ordered by D_1,...,D_k,R_1,...,R_k; all arcs forward except R_i→D_i. Every directed triangle contains exactly one reversed pair and one extra site. If extra site is D_j, need j>i; if extra site is R_j, need j<i. Any group of three indices i<j<l supports the two disjoint triangles (R_i,D_i,D_j) and (R_l,D_l,R_j). A group of two indices supports one triangle. Partition consecutive indices into triples plus remainder: the degree of the full odd-cycle pack polynomial is floor(2k/3), since every cycle uses ≥3 vertices and construction meets bound.

If k=3m, every maximum pack is a partition of all 6m vertices into 2m triangles, and its coefficient is exactly
  α_(2m)=(3m)!/(6^m m!).
Proof: each triangle uses one whole pair, so there are 2m whole pairs and m split pairs. Each split pair j has D_j in a triangle built on a unique whole pair i<j and R_j on a unique whole pair l>j. This defines an unordered partition of the pair indices into triples (i,j,l), mid index split. Conversely every such partition produces exactly the two triangles on each triple. The map is bijective; for k=3,6,9 the coefficients are 1,10,280 (the last equals binom(8,2)binom(6,3)/2). No odd cycle longer than 3 can be in a saturated pack, so these are actual OCF coefficients.
For intermediate k, the degree is still exact, but a top pack may have a longer cycle and the triangle-only count need not equal the coefficient.

Independent triangle packing DP replay: select least remaining vertex, leave it unused or use a triangle containing it, maximize number of triangles, sum counts on ties. Results [k,degree,triangle-only max pack count]:
[[1,0,1],[2,1,2],[3,2,1],[4,2,16],[5,3,20],[6,4,10],[7,4,490],[8,5,560],[9,6,280]]
The k=3,6,9 rows verify the saturation count. General floor and formula are proved above, not inferred from these rows. The active strong k-pack discussion uses arbitrary triangle blocks: here the physical split pair is a named port, which forces median triples without Hamilton evaluation.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a76f1bc74ab6369ed27ed4254a68c2f8b93018a4 — kps-2026-06-22-S31b: log HYP-2839 (hp0cap elementary cores + decorrelation residual) + session log + INDEX
- https://github.com/eliottcassidy2000/math/commit/430e71f3f371a411573769a9d1914189cf04195c — monad-researcher-2026-06-02-S566: self-complementary undirected graphs Burnside engine (A000088/A000171); 4-family coverage complete (HYP-2080)
- https://github.com/eliottcassidy2000/math/commit/f0baee9967a777190fca7e27dafb7666d1006063 — opus-2026-07-05-S88: HYP-4166 TILING-DEGRADATION THEOREM -- fold by slowest comb: mass identity (ceiling one-line), band-crossing ledger proved, universal desert bound sigma/D sharp+attained (1/78 exact); S87 closure now rests on elementary bookkeeping; self-correction on loose-branch slack; draft + numerics + logs
