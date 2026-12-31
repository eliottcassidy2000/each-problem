# S20x: full Hamilton plateau components, not just one greedy escape

[Actual S20x](https://github.com/eliottcassidy2000/math/commit/0686e7d848c097113f328de9222f9b36aa595650), five scripts, five output files, messages, reflection and session summary fetched. In this archive SC means self-converse, NOT strongly connected. The source's contradictory "non-SC has no cycles" is a finite empirical statement only at order5 in that convention; its order6 count is not contradicting Camion.

Independent all-32768-board n6 subset DP and exact breadth-first search of same-H cube edges:
- H37 forms ONE connected level component of size3600. Exactly720 vertices are local (weak) maxima, and the component has 8640 outgoing strictly increasing darts.
- H45 has 30 components of size8 and 240 singleton components, 480 vertices total.
Thus every H37 weak maximum can escape without descending, not merely the one source greedy witness. Every other nonmaximum vertex has an immediately higher neighbor. This yields a complete order-six nondecreasing ascent theorem when all equal-level edges may be explored. It does not make the full landscape a single plateau or imply the same at n≥7.

Replay: calculate H for each bit mask by the usual end-path subset DP. BFS within each equal-H set, accumulating component vertices, number with no higher neighbor, and number of neighbor incidences toward higher H. Every cube bit uses XOR 1<<k. The source's summary loop for n3..5 incorrectly uses bits XOR k instead of XOR (1<<k), hence conflicting local-maxima tables. Its earlier actual n5 arc scan was correct (64 maxima H15, 120 minima H1). Classifying vertices into max/min/saddle and taking max−saddle+min is NOT the Euler characteristic of a cubical complex, nor a discrete Morse function proof: the full cube is contractible, and its graph skeleton has V−E. Plateaus require an explicit lower-star/discrete matching construction to assign topological indices.

The exact level-component result is a finite graph statement independent of any unproved Morse or geometric tiling claim. The [complete flip-spectrum audit](https://github.com/eliottcassidy2000/each-problem/commit/cf224a61bf14961feef52dff589bacc1596d81cf) separately establishes the n5 missing delta10 and its return at n6; directed arc contraction needs the named two-port digraph, not an ordinary tournament subboard.
