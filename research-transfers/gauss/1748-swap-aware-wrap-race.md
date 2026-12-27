# Transfer 1748 — exact swap-aware wrap race and one-sided approximation error

Source https://github.com/eliottcassidy2000/math/commit/6127017719cc22a32c4086f1647ef7d09b28f434 (S519/HYP-1990). Status: exact deterministic interval theorem and bounded replay, no proof of a winning race in general.

Fix distinct positive integer speeds V, n=|V|+1, λ=1/n. Sort wrap times ⋃_{v∈V}{k/v} in [0,1]. For adjacent wraps τ<σ the integer floors k_v=floor(vτ) give interior phases x_v=vt−k_v (using right limits at τ). Define
 E= max_v (k_v+λ)/v,
 L= min_v (k_v+1−λ)/v.
The exact closed source time set in that open wrap interval is [E,L] if E≤L, otherwise empty. Both E>τ and L<σ: some runner wraps at each outer end and λ>0. Thus no extra clipping is needed on the exact full board. The width is max(0,L−E), but an equality E=L is a genuine wall-only source hit. This formula eliminates all nearest-runner swaps: right gap crosses at the maximum individual entry, left gap crosses at the minimum individual exit. Every source component belongs to a unique wrap interval (wraps are unsafe).

A useful correction to the simplified no-swap race: choose the right-limit nearest right runner at τ (ties choose smallest speed) and nearest left (ties choose largest speed). Their predicted entry E0 and exit L0, clipped to [τ,σ], obey E0≤E and L0≥L. Therefore their optimistic race has **no false negatives**, but can have false positives. The explicit smallest-size example from the bounded bank is V={1,6}, n=3, τ=1/6,σ=1/3. Right owner initially6, left owner1. Measured relative to τ, predicted E0=1/18,L0=1/6; actual entry E−τ=1/6, exit L−τ=1/9. This race loses even though the approximate race wins. The error is not merely an equality-wall tie. Nearest-owner swaps reverse both directions of optimistic timing.

The exact algorithm can be implemented by a three-heap sweep: maintain next wrap of each runner, maximum current entry endpoint and minimum exit endpoint; after simultaneous wraps update only the wrapping runners' floors and all three entries (indexed heaps or lazy deletions). The total number of updates per period is Σv, each O(log |V|) comparisons using rational endpoints. This avoids enumerating pair-phase crossing walls (no nearest-neighbor swap enumeration). With lazy heaps the log factor can be log(Σv), or indexed heaps give log |V|; exact rational comparison uses integer cross products.

Replay all increasing V⊂[1,12] of sizes2..5 (66+220+495+792=1,573 systems, not restricted to primitive), all wrap intervals. 32,968 races; 9,690 exact wins, of which 1,474 equality-only. Optimistic model predicts 10,363 wins, hence 673 false positives and zero false negatives. For every interval compute residues at τ over a common lcm grid; compare endpoint fractions by integer cross-products. This is a local race enumerator, not forcing a win for arbitrary speeds.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b3c361005f69d57ec19a78a7d2d2c341ba72ddd3 — opus-2026-07-20-S403: HYP-8230 -- 1001/Pisano/Erdos-592/JC chain refuted (1001 = C(14,4) and pi(10)=60 salvaged); quadratic-character-governs-the-involution motif catalogued as pattern not unification
- https://github.com/eliottcassidy2000/math/commit/27c5978b9de08dd7beff6fc668dcfc6f3468793d — opus-2026-06-01-S540: five faces of LRC — tournament, braid, eclipse, lattice, canon
- https://github.com/eliottcassidy2000/math/commit/ef3d2e70e9949420aa79d510efbc1edaa712a1c5 — kind-pasteur-2026-03-14-S107f: THM-201 formal statement + level-by-level verification n=6,7,8
