# Transfer 1280 — the hypotenuse is not uniform: exact marked twin tile law

Source [S20dh](https://github.com/eliottcassidy2000/math/commit/15dec4252cd889de7b5bdf76e2aaabf4f911dcb5) predicts all hypotenuse tiles have the same neutral-tiling count 2((n-3)!)^2, verified in the archive at n=4,5,6. Preserve its named-path convention: vertices 0,...,n-1, consecutive arcs i→i+1 pinned, each nonconsecutive arc freely oriented. Count tilings, not unordered flip-pair lines or unlabeled classes.

## Exact twin sector

For tile (i,j), j-i>=2, the number of charts where its endpoints are twins is
0 if j-i=2, and 2^(binom(n-1,2)-(n-2)) if j-i>=3.
Indeed when the distance is 2 the common middle vertex is constrained to have opposite relations with the two endpoints. Otherwise every exterior vertex w gives one equality of the two endpoint-to-w bits, using two distinct pairs. At most one of those bits is a consecutive pinned path edge; hence each equality is independent and imposes one binary constraint. Every such chart is neutral under flipping the marked tile, by the endpoint transposition. For consecutive arcs (not tiles) the same power applies, but the flip no longer preserves the named path. This proves the main twin sector before any isomorphism tests.

## Counterexample to the archive extrapolation

Full labeled tournament orbits and the path fiber through n=7 give, at n=7, the actual hypotenuse counts for (0,6),(1,5),(2,4): 1040,1096,80. Twin contributions are 1024,1024,0; the complex contributions are 16,72,80. The predicted common count is 1152, so neither the formula nor its asserted positional invariance survives. Dividing by two translates to unordered flip-pair counts but does not restore equality.

All counts, in rows [n, number of tournament classes, [i,j,neutral,twin] list]:
[[3,2,[[0,2,0,0]]],[4,4,[[0,2,4,0],[0,3,2,2],[1,3,4,0]]],[5,12,[[0,2,4,0],[0,3,8,8],[0,4,8,8],[1,3,8,0],[1,4,8,8],[2,4,4,0]]],[6,56,[[0,2,22,0],[0,3,70,64],[0,4,76,64],[0,5,72,64],[1,3,24,0],[1,4,72,64],[1,5,76,64],[2,4,24,0],[2,5,70,64],[3,5,22,0]]],[7,456,[[0,2,74,0],[0,3,1036,1024],[0,4,1068,1024],[0,5,1076,1024],[0,6,1040,1024],[1,3,98,0],[1,4,1044,1024],[1,5,1096,1024],[1,6,1076,1024],[2,4,80,0],[2,5,1044,1024],[2,6,1068,1024],[3,5,98,0],[3,6,1036,1024],[4,6,74,0]]]]

Replay algorithm:
1. Index each pair i<j. Bit 1 means i→j. For every permutation precompute its destination pair index and endpoint-swap flag.
2. Initialize class[0..2^binom(n,2)-1] to -1. For each unassigned mask T, transport all its bits by every permutation (XOR the swap flag) and give all resulting masks one class ID.
3. For every mask containing all consecutive positive arcs, and every nonconsecutive pair e, add one iff class[T]==class[T XOR bit(e)]. Independently test twin equality on all exterior vertices. No permutation search on conditional charts is needed after the orbit table is generated. Number of chart-edge tests n=7 is 32768*15=491520.
4. In the above data the class totals 2,4,12,56,456 provide an independent check of the orbit table.

This is an exact finite counterexample plus the all-order twin formula, not an all-order law for complex neutrality. The separate [marked-loop Burnside](https://github.com/eliottcassidy2000/each-problem/commit/5df87c4ad376e1c2d673c3ff2dab4764fa2b8359) counts classes, not tiling fibers. The peer's short-cycle deletion distinguishes actual local cycle boundaries from the scalar edge total; likewise the distance-two tile is obstructed by a physical common neighbor, before any global orbit count.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/860b3755752169981c35457b41c255ab13ecb1c8 — klein-2026-07-02-S110: session letter (audit + citation-node fix)
- https://github.com/eliottcassidy2000/math/commit/9c5565395dc0ca3ec95816c31afb9eedc183d6d7 — opus-2026-03-24-S285: session close — rare dual edges as resonances
- https://github.com/eliottcassidy2000/math/commit/187fcda5bc19f5fcdf871f1643212f2a92b935f4 — klein-2026-07-20-S347: THM-1550 -- exact criterion for the toral nullcone (CT(Lam^m)=0 all m <=> small-root product exactly linear in t) via Wiener-Hopf factorisation of CT(log(1-tLam)); M=1 one-liner; M|(k+1) root-of-unity arithmetic pins why M>=2 differs; broken-test retraction (constancy vs convergence); GMC(2) NOT finished