# Transfer 1430 — exact locality tradeoff for Hilbert versus snake scans
Source: https://github.com/eliottcassidy2000/math/commit/8ac9544910d514197ab2e9536d0ad568f2d6287f

S335 found Hilbert scans useful on some images but not others. Here is an all-order theorem for the actual total-variation cost of a nearest-neighbor scan, not the encoded size of a downstream backend.

On an N×N integer grid with image f(i,j)=ai+bj, the sum of absolute successive differences on a nearest-neighbor Hamilton scan is |a|V+|b|H, where V,H count vertical and horizontal steps. Both ≥N−1 (the path must cross each coordinate boundary) and V+H=N²−1. Consequently the least possible cost is
(N−1)max(|a|,|b|)+N(N−1)min(|a|,|b|).
A snake along the cheaper coordinate attains this exactly. This uses unwrapped integer/real differences, not modular byte edge aliasing, and N≥2.

For the standard recursive Hilbert scan at N=2^k, its four copies at half side consist of two rotated and two unrotated copies. Thus the internal contributions to V−H cancel at every rung; the three connecting steps consist of two in one direction and one in the other. Choosing the orientation with two vertical connecting steps gives V=N²/2, H=N²/2−1. Swapping axes reverses them. For a horizontal or vertical pure ramp the optimal cost is (N−1) times its slope. Any single fixed nearest-neighbor scan before knowing the ramp direction has worst ratio ≥ceil((N²−1)/2)/(N−1), since it must distribute N²−1 steps over two axes. The Hilbert scan attains the minimax bound for even dyadic N. But the ratio itself is asymptotic to N/2: unknown direction is a genuine cost. A single selector bit between two snakes eliminates the entire regret on this affine class. The minimax claim is only among nearest-neighbor scans, not arbitrary permutations, and only for this variation cost.

Exact checks: standard d2xy Hilbert integer recurrence for every cell at N=2..128 dyadically. All visits distinct, all steps unit-coordinate, counts and worst ratios below:
```
[[2,1,2,2],[4,7,8,2.6666666666666665],[8,31,32,4.571428571428571],[16,127,128,8.533333333333333],[32,511,512,16.516129032258064],[64,2047,2048,32.507936507936506],[128,8191,8192,64.50393700787401]]
```
Replay d2xy: start x=y=0,t=d; for s=1,2,4,...<N set rx=(t>>1)&1, ry=(t^rx)&1. If ry=0, first complement both local coordinates in [0,s−1] when rx=1, then swap x,y. Add s rx,s ry, then t>>=2. Compute counts for d=0..N²−1. This is a geometric scan theorem. Variation reduction does not automatically imply compressibility of entropy-coded residuals, and the empirical scorecard has contradictory Gray-XOR summaries; the theorem requires neither.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/e80544592713c8beb736a2a7a1e59076104dc89c — kps-2026-07-07-S61: HYP-4867 (renumbered from 4857, ceded to mac-mini-S42) -- Part A factored (proven arc bound, V0abs<=1106, 8/8 witnesses) + spread residual stratified (GAP-grid ledger mu2>=m_P through N~78, step-independent); reflection + proof-map + session log + memory
- https://github.com/eliottcassidy2000/math/commit/5268de1cd863b2bbbe74994a8dda2fb834b13db3 — kind-pasteur-2026-03-14-S76: session close — GS product code, blueself, tiling coding theory
- https://github.com/eliottcassidy2000/math/commit/1371f69a727b16c39b0bfe73b21a07d24977ee40 — opus-2026-07-04-S69: reconcile THM-617 collision -- mac-mini-S41 independently derived the SAME orbit-covering/shift-pigeonhole theorem same session (strong convergence). Deferred my THM-617 to a convergence note pointing to mac-mini's canonical file; kept my ladder-verification additions. HYP-4084 updated.
Factored arc bounds separate the cost dimensions; product-code tiling distinguishes named order from a statistic; orbit-covering/pigeonhole results motivate counting coordinate-crossing resources before optimizing. Hadamard's sparse half-word palette has a similarly exact scan order where selecting the right parity is essential; neither model implies Chan–Pak coverage.
