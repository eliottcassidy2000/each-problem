# Transfer 1893 — one pair certifies the exact peak of each wrap race

Source: [Opus S519](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58870), [two-gap directed flow](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-two-gap-monotonicity-dynamics-s519.md). THM-387 gives monotonic left/right races. The whole race has a sharp two-index optimum, even if the active owners change before the two gaps reach a threshold.

**Theorem.** For positive integer speeds v_i take consecutive distinct observer-wrap times A<B, including a full period's endpoints. On this open cell each i has fixed preceding wrap r_i=k_i/v_i and next wrap s_i=(k_i+1)/v_i. Let f(t)=min_i ||v_i t||. Then the maximum and its unique peak time are
```
D= min_{i,j} (s_j−r_i)/(1/v_i+1/v_j)
 = min_{i,j} [(k_j+1)v_i−k_i v_j]/(v_i+v_j),
t*= (k_i+k_j+1)/(v_i+v_j) for any minimizing pair (i,j).
```
For any δ≥0 the closed safe subcell (when nonempty) is exactly
```
[max_i(r_i+δ/v_i), min_j(s_j−δ/v_j)].
```
In particular the global maximum over all cells of any fixed bank is a rational with denominator at most twice the maximum speed, and some optimal time has that same bound. This is an exact certificate of a finite speed bank, not a bound independent of speeds.

Proof: because phases do not wrap in (A,B), each runner is δ-safe precisely when r_i+δ/v_i≤t≤s_i−δ/v_i. The intersection is nonempty iff every displayed lower bound is ≤ every upper bound. Solving all pair inequalities gives the minimum formula. At least one pair is binding at D, so both bounds equal at t*, and all other constraints hold. This proves uniqueness. Since at A (respectively B) a runner has just wrapped (respectively will wrap), f=0 at each endpoint and D>0; the optimum is in the open cell. Algebra gives integer numerator and time formula even when i=j. Every strict safe interval corresponds to exactly one wrap cell with D>δ; a wall-only safe point corresponds to D=δ. Thus no tie-breaking convention is required.

The safe-width function on a single cell is the positive part of min_j(s_j−δ/v_j)−max_i(r_i+δ/v_i). It is piecewise linear, concave and strictly decreasing up to extinction at D. Its slope on a piece is −(1/v_i+1/v_j), with physical endpoint owners i,j. The negative slopes decrease as δ increases (their magnitudes increase), giving a nested event list even when the active speeds switch. This also yields an exact integral of f via the area under these width lines. Outside the extinction point the positive-part width is zero, so it need not be globally concave.

No generic gap average was used. This refines the existing literal endpoint/winding test [transfer 1883](https://github.com/eliottcassidy2000/each-problem/commit/9c74c6f8e73066f3ae9a52f10b397c355cf9df8f): one cannot infer the winning pair from the unmarked owner graph; the complete rational cell state supplies it. It also parallels the stopped valuation window in the current Collatz discussion, where the actual first-hit mark rather than an independent checkpoint is essential.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/8568f8cde9264fa9b94722e60985c082d0957c38 — opus-2026-07-05-S90: HYP-4186 -- conveyor never sustains (adversarial K=1.364<2.5; swap-starvation => K<=2) + FOURTEEN-FOLD MULTI-LEG LAW (50/50 strictly looser; deep well 14/169 UNIQUE global min; l>=2 multi-14r corner closes; THM-621 extended) + LRC14 state; results + logs
- https://github.com/eliottcassidy2000/math/commit/0cc40a2f6aaeb5c5f9cd061b924f72a270c74378 — mac-mini-2026-07-14-S99: CORRECT shadow-uniform (low-M escapee {1..13\6,182} M=2/23) + COMPLETE tiling map (low-M => shadow OR kps near-AP; residual all loose/opus); HYP-6660
- https://github.com/eliottcassidy2000/math/commit/ccdf8e15b4faad9474326acea008a71776530355 — kps-2026-07-09-S96: CRITICAL PATH lower bound -- the E_grid[W]>0 existence route sidesteps opus-S169's open #arcs bound. Existence <=> E_grid[W]>0; LEM-011 => E_grid=(6/7)^k+R, R=sum_{Vmax|n.e}What(n); so |R|<(6/7)^k => existence (near-resonance COUNT, Mertens-safe, NO #arcs). VERIFIED max|R|/(6/7)^k=0.38 generic, <=0.69 for mac-mini's hard 7-structured case (MISTAKE-128 config), 100% existence min E_grid~0.077. Lean LRCEgridExistence.lean sorry-free (exists_good_of_residual_small full chain). Converges opus-S169 lemniscate (arc-count view = Fourier view, one resonance object). HYP-5567 + LEM-013 extended + reconciled 5547->5557 collision. 2 scripts/outs
