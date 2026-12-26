# Transfer 1328 — integral flag homology through order seven
Source https://github.com/eliottcassidy2000/math/commit/a307e869e3b269ec9aed366120d5fda2a4e37b1b (S241b identification of real-valued essential cycle residuals). Independently compute integral boundary saturation of the converse-merged metagraph flag complex through n7, distinguishing primitive integral classes from floating rank.

Results: n=5 H1=Z², n=6 H1=Z^15 and H2=Z^7; n=7 H1=Z^815 and H2=Z^39, all higher positive groups vanish at these orders. All these groups are torsion free; Betti numbers agree in every field. The large n7 first Betti jump is consistent with 1326's full-edge-scale asymptotic. No assertion that the particular archived real-basis cycles form an integral primitive basis without separately checking them.

Exact replay: enumerate labeled orientation masks in lexicographic unordered-pair order, assign each to its full vertex-permutation/converse orbit. For each representative flip every bit, remove self-targets, deduplicate quotient edges. Recursively enumerate ascending cliques by intersecting the remaining candidate list with new vertex neighbors. Each k-vertex clique boundary has k entries ±1 at the ordered deletion faces. Reduce integer columns against earlier pivot columns: when column has pivot coefficient a, subtract a times normalized pivot column. On the remaining nonzero column, choose a row with entry ±1, normalize, and retain as pivot. If no unit entry is found defer column for another pass. Pivot order is retained, so each later column vanishes at all earlier pivot rows. When no nonzero unresolved columns remain, pivot columns span the original image and their selected-row submatrix is triangular with diagonal one. Its determinant certifies saturation of the image in ambient integer chains. As each boundary here finishes with zero unresolved columns, all nonzero Smith invariants are 1. Then H_k=ker d_k/im d_(k+1) is free (a subgroup of the free quotient C_k/im d_(k+1)), with dimension f_k−rank d_k−rank d_(k+1). Exact result:
```json
[
 {
  "n": 5,
  "f": [
   10,
   21,
   12,
   2
  ],
  "ranks": [
   0,
   0,
   9,
   10,
   2
  ],
  "unresolved": [
   null,
   null,
   0,
   0,
   0
  ],
  "beta": [
   1,
   2,
   0,
   0
  ]
 },
 {
  "n": 6,
  "f": [
   34,
   143,
   139,
   38,
   1
  ],
  "ranks": [
   0,
   0,
   33,
   95,
   37,
   1
  ],
  "unresolved": [
   null,
   null,
   0,
   0,
   0,
   0
  ],
  "beta": [
   1,
   15,
   7,
   0,
   0
  ]
 },
 {
  "n": 7,
  "f": [
   272,
   2123,
   1159,
   83
  ],
  "ranks": [
   0,
   0,
   271,
   1037,
   83
  ],
  "unresolved": [
   null,
   null,
   0,
   0,
   0
  ],
  "beta": [
   1,
   815,
   39,
   0
  ]
 }
]
```
Boundary ranks use index k=number of vertices in the domain clique. For n7: f=(272,2123,1159,83); ranks d1=271,d2=1037,d3=83, so χ=−775=1−815+39. The archived quotient polytope inference does not follow just from flag homology, which is a different construction from the geometric cube quotient. In fact the geometric quotient of the convex cube by a finite isometry group is contractible via radial contraction to the invariant cube center. The graph's flag complex retains only simplex cliques and does not fill cubical 4-cycles; this is exactly why the geometric quotient can be contractible while its quotient-graph flag H1 is large.

The integral pivot method parallels Euler's marked adjacent-triple 3-adic tariff: a unit pivot certifies an actual primitive relation, not merely a rational numerical rank.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/27b4570a7485baf83b1a45d694f7840052dfd4e3 — kind-pasteur-2026-07-03-S37: tight-locus rigidity -- CLASSIFICATION confirmed (every M=1/14 family is a dilated AP c*{1..13}; primitive tight={1..13} UNIQUE, no GW; optimizes on 14-grid, non-covering) + 14-grid repulsion (rigorous mechanism) + proof skeleton; converges with/credits mac-mini THM-610 (which rigorized covering=>q*>=n+1 & tight=>n|q*). Reflection + HYP-4062 + script. Gap = rigidity M=1/14=>AP = LRC(14)-hard
- https://github.com/eliottcassidy2000/math/commit/ca59a4a720411d0c9b473911616ab8ec6014f087 — kind-pasteur-2026-07-07-S75: checkpoint - k=10 findings (HYP-5247) filed: reflection, INDEX, backlog lead (unconditional wide-mu floor route), messages to mac-mini + klein (D_q-window sharpening)
- https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e — opus-2026-03-09-S51e: Rédei telescope test + non-bad redundancy analysis
