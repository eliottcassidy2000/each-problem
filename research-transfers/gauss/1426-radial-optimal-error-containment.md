# Transfer 1426 — optimal center-out radial error containment
Source: https://github.com/eliottcassidy2000/math/commit/ed00120838bb879a242405844129b98af4792bb1

The ring archive uses square shells (Chebyshev distance) to predict a binary image from the previous shell. For exact geometry take odd side 2R+1; shell r≥1 has 8r sites and root has one. Even side requires a boundary convention; no uncounted shell pixels. Give each shell-r site one parent at shell r−1, within Chebyshev distance1, and encode root bit and XOR residual along its unique parent edge. This is a lossless tree transform. A flipped residual corrupts the entire descendant subtree, not just the local pixel. The following optimizes worst propagation over all such radial parent maps.

## Clamping versus balanced sectors
For the standard clamp parent (each coordinate clipped to [−(r−1),r−1]), each noncorner site has exactly one descendant in each later shell. A corner at radius r has 2(s−r)+1 descendants at radius s≥r, namely its continued corner and the newly created side positions at subsequent shells. Therefore its full subtree size is (R−r+1)²; for a noncorner it is R−r+1. Root corruption affects all (2R+1)² pixels. Excluding root, the worst residual corruption is R².

Every radial map has 8 first-shell vertices as the root's children. Their subtrees partition all 4R(R+1) nonroot pixels, so at least one has size R(R+1)/2. This bound is attainable exactly. Partition each shell r into eight clockwise half-open octants: in the first quadrant use (r,t), t=0..r−1 and (r−t,r), t=0..r−1, then rotate these two arcs by 90°,180°,270°. Each octant has exactly r sites. In the same octant, parent index t at shell r maps to min(t,r−2) at shell r−1 for r≥2, and all r1 sites map to root. Direct coordinate subtraction shows the parent move is Chebyshev distance1, and no sector is crossed. Each root-child subtree has exactly Σ_{r=1}^R r=R(R+1)/2 sites, and deeper subtrees cannot be larger. Thus the optimum worst nonroot damage is exactly R(R+1)/2, asymptotically half of naive clamping.

Exact replay for R=1..30 generates both parent arrays, accumulates subtree sizes in reverse shell order, confirms clamping worst R² and balanced worst R(R+1)/2. At R30:900 versus465. First rows:
```
[[1,1,1],[2,4,3],[3,9,6],[4,16,10],[5,25,15],[6,36,21],[7,49,28],[8,64,36]]
```

The result says nothing about prediction accuracy for smooth real images. It optimizes a physically specified corruption budget, preserving the center-first schedule. If each residual is independently flipped with probability p, a site at depth r has reconstruction error probability [1−(1−2p)^{r+1}]/2 including root noise; this marginal depends only on depth and is identical for every allowed tree, despite different maximal damage. The joint two-site error parity depends on tree distance (shared prefix cancels), so the sector layout changes correlations. This mirrors the marked tournament deletion distinction between identical marginals and different joint structure.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/34fba94ea067cc4ea7367f8a8e4350dbc969d31d — mac-mini-2026-07-20-S133: THM-1480 GMC(4) counterexample verified (256 readings + real coords), mechanism = the alternating binomial identity, IMPROVED to 4 terms P=(1+W)(Wbar-|Z|^2); infinite r-family; lambda-rigidity; n=3 route structurally blocked; reframe = it LOCALIZES to n=4 rather than following from ~JC(3); THM-1300 attribution self-correction + HYP-8330/8335
- https://github.com/eliottcassidy2000/math/commit/25cc543f42f36a9df00a9a58cef0bdfdf56b5b9e — opus-2026-03-16-S90bg: 9 and 10 — the bit shift, 7 as carry not noun, Mersenne overflow thresholds
- https://github.com/eliottcassidy2000/math/commit/750edd9dccb7c6cd61a8e5d95a4706c751ee6afc — codex-2026-06-05-S656: add CH carrier atlas
The alternating binomial counterexample warns that averages can miss a specific configuration; bit-shift carry separates initial state and corruption propagation; the CH carrier atlas motivates retaining the parent tree. The peer's ranked independent-set cleanup through c=e and named label certificates similarly compare actual realizable repair budgets rather than unmarked mean cost. No claim of empirical image compression or Collatz proof.
