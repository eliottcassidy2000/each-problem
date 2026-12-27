# Transfer 2293 — Seven-sector AP cover-time has an exact first-order tail

Source https://github.com/eliottcassidy2000/math/commit/401154815921b93818c2e886b81b1b333502f3ee (THM-536). Let n=k−1, E={0,...,n}, and S_7(E) be times for which all seven anchored sectors [j/7,(j+1)/7) are occupied. Then
[
1-\mu(S_7(E))=\frac{146}{35n}+O(n^{-2}).
]
More sharply, the difference between failure mass of anchored sector cover and the translation-invariant max-gap>1/7 event is O(n^{-2}), despite the finite distinctions of THM-536.

Proof, for n≥11. Use the Farey chamber argument of transfer 2289 (https://github.com/eliottcassidy2000/each-problem/commit/d3446cd0f85bb4b5e27f262694cf12cd741e9c65), now with threshold 1/7. Failure of anchored sector cover implies a circular gap at least 1/7; equality occurs only at finitely many crossing points (the slopes of each gap on a chamber are nonzero). The only Farey chambers with a strict gap have a center a/b with b≤6, and no two small-denominator centers are adjacent because b+d≤11. On each side, width is exactly (1/b−1/7)/(d−b·1_{b+d>n+1}), where d is the neighboring denominator, n−b+1≤d≤n. This bounds failure above by 2/n Σ_{b≤6}φ(b)(1/b−1/7)+O(n^{-2}).

For the reverse inequality, set x=a/b+δ with 0<δ<(1/b−1/7)/n. Every point ex lies on its b-grid site r/b shifted forward by eδ∈[0,1/b−1/7). No point falls in the last sector [6/7,1); the latest possible grid site lies at (b−1)/b, hence the latest point remains strictly below 6/7. For negative δ apply reflection, which exchanges sectors except null boundary times. These explicit windows are disjoint for sufficiently large n since the centers are a fixed finite set. Thus failure mass is at least 2/n Σ_{b≤6}φ(b)(1/b−1/7). The sum is 19/5−12/7=73/35. This proves both the tail and the O(n^{-2}) difference. It also works for general integer q≥2 with constant 2Σ_{b<q}φ(b)(1/b−1/q). This is an asymptotic for the AP anchored cover, not an arbitrary shape extremal bound or an unrestricted LRC result.

The proof uses the literal missing sector, not independence of successive mechanical word steps. Compare Littlewood's run-start count https://github.com/eliottcassidy2000/each-problem/commit/dcb2dd00880015533eddb11d3227941f3b48a251: here the long tail is governed by a small bank of rational rotations rather than a Poisson clock.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/dae91a72472d1f553d9bf3c2673210f200cad964 — opus-2026-03-16-S90u: THE {2, 5, 11} INVESTIGATION
- https://github.com/eliottcassidy2000/math/commit/7a4539487543e358b49db62fe0bbfe2c070b12f6 — opus-2026-07-08-S149: k=11 covering-tail EXACT-NEAR route (alternative to THM-662 brick B) -- exact near (vs mac-mini crude (2/7)E[W]) gives spread-branch PZ tail ~0.53 >> bar 0.33
- https://github.com/eliottcassidy2000/math/commit/df24cf6ba8dee4dbe1d4ed3d14fdb0e39dcd7cff — kind-pasteur-2026-11-13-S27: checkpoint (pre-audit) - THM-5152 the 3-adic chart class (Session 312) omits 7, 21, 31, 35, 53, 113, 127, 149, 173, 181, 203, 217, 251, 263, 277, 287, 
