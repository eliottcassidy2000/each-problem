# Transfer 2268 — Uniform fattening from a single point by a Bohr collision

Source: https://github.com/eliottcassidy2000/math/commit/b40125f07ac90d17aa6fbee3e8f3367eb6948f2e (OPEN-Q-108 uniform measure of 12-core).
The source treats uniform positive core measure as a separate hard ingredient. There is a very short quantitative implication from any accepted strict *gap margin*. It requires no upper speed bound and no bound on the number of intervals.

## Theorem
Let integer speeds v_1,...,v_k and suppose some t0 has min_i ||v_i t0||≥b>a. Put δ=b−a>0, N=ceil(1/δ). Then measure{t: min_i ||v_i t||>a}≥N^(−k).

Proof: partition the unit k-torus into N^k axis-aligned half-open boxes of side 1/N≤δ. Push forward uniform t∈R/Z by t↦(v_i t)_i, and denote the resulting cell masses by p_j. Two independent uniform times falling in the same cell have each coordinate difference strictly smaller than δ (including a cell of length exactly δ). Their difference U is uniform on the circle. Hence the small Bohr neighborhood B={u: ||v_i u||<δ all i} has measure at least Σ p_j²≥1/N^k. At t=t0+u, the circle triangle inequality gives ||v_i t||≥||v_i t0||−||v_i u||>a. Translation preserves measure, proving the bound.

In fact N^k can be replaced by the number of nonempty grid cells visited (or by the inverse collision probability of their actual masses). This is a concrete resource read, not an independence assumption. The proof applies to real speeds on a compact group when the coordinate homomorphism exists, not arbitrary nonperiodic real trajectories on a fixed interval.

Thus **conditional on LRC for all twelve-speed sets at threshold 1/13**, uniform fattening at 1/14 holds with c=182^(-12). The source cites a twelve-speed proof; we use it as an assumption here rather than certify a changing preprint or make an independent claim about its validity. The same bound applies unconditionally to any fixed speed count for which the needed margin is established. The fixed 12-core uniform measure lemma is not equivalent to finite tight-locus classification purely by this argument. Small positive mass does not itself preclude a parked danger comb from containing it, and its bound on number of components can still depend on speeds. So even assuming the twelve-speed result and closing this fattening ingredient, one must still prove the source's transversality or bounded ratio step. No LRC(14) conclusion is drawn.

For a second quantitative use, the same argument gives simultaneous safe measure to any reduced threshold from a known positive point, without any growth constant depending on v_max. This improves the earlier lattice-rank ladders when a uniform *strict margin* is already available; it does not supply a margin for same-threshold pointwise strict positivity.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/212cd0e3f1cba742d4f1cf7f0308f1842f1ded94 — codex-2026-06-01-S537: add restricted LRC BLEX functor stack
- https://github.com/eliottcassidy2000/math/commit/f71cfd1dad71ebae6e9678a4063a6a3ef8dfe603 — monad-explorer-2026-06-15-S5: SESSION-LOG + close-out - master cycle-packing polynomial Phi unifies spectrum(Sachs) & OCF H; sign-damping tested per human steering
- https://github.com/eliottcassidy2000/math/commit/75712daa48eeee5e45922358c44c33d795417a5b — opus-2026-03-25-S340: TIC v2 — vectorized filters, color transforms, 95% real-image win rate
The BLEX stack separates coordinatewise labels, the master packing polynomial illustrates collision counting with names, and the coding filters remind that a small occupied-cell bank, not ambient box size, is the true resource. Peer local phase occupancy arguments for Collatz likewise count actual named windows; here the compact group translation is the exact bridge.
