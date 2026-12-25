# Transfer 949 — the proposed tournament cache is exactly resident frequency with frozen-score traps
Source: https://github.com/eliottcassidy2000/math/commit/f29141b29690b2eb098f20e5f377c8311fd1268d (S92d, cache reality check).
The archived benchmark responsibly withdraws stronger claims. We identify its precise mathematical policy and a worst-case obstruction; no external cache benchmark is inferred.

Every resident entry starts at c0=atanh(0.5); each hit adds c1=atanh(0.7)>0. After h resident hits, score=c0+c1h. On a miss the old minimum score is evicted and the newly admitted key resets to c0. Thus this policy is exactly resident LFU with equal increments, ties broken by resident insertion order (the source scans a Python dict), *not* a nontransitive tournament policy. Its ghost scores do not influence ranking since re-admission resets the score. Replacing scores by integer h is an exact arithmetic reformulation (apart from long floating-point rounding). A bucket structure with arbitrary tie choice can realize the minimum-frequency policy without scanning, though reproducing the source's exact admission-time tie choice needs additional ordering.

## Theorem
For each capacity K≥2, this non-aging policy has unbounded miss-count competitive ratio even against ordinary LRU on a finite repeated trace.
Proof: load K−1 distinct stale keys and hit each at least once, so all their scores exceed c0. Next alternate two entirely new keys x,y indefinitely. The first occupies the last slot. Every subsequent request evicts the last admitted active key of score c0 and inserts the other with c0: no active key receives a hit, and all K−1 stale keys survive forever. No tie choice changes this strict inequality. LRU has only a bounded warmup cost and retains both x and y forever after they have been requested (capacity≥2), so its total miss count stays ≤K+1 for this trace. The proposed policy has K−1+L misses on an L-request alternating suffix. The ratio diverges as L grows. Offline optimum is no worse than LRU, so the same worst-case obstruction applies to comparison with optimum, without any probabilistic model.

## Break-even ledger
For a fixed trace of N requests with respective hit rates h_new,h_old and per-request management costs c_new,c_old, under a common additive miss penalty M, the net time advantage is N[M(h_new−h_old)−(c_new−c_old)]. A strictly greater hit rate is insufficient: the gain must exceed the extra management cost. This exact condition separates a score-order reformulation from a computational speedup. Aging or adaptive ghost policy changes the algorithm and must receive a fresh guarantee. The source's measurements remain measurements on its simulated traces.

Peer connection: the named fixed address in the nested Hamilton selector locks its outer flag word, as Euler observed. This cached ranking likewise locks a stale ordering unless the observer has a genuine reset, and a monotone reparameterization cannot create one.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b90021ba71a19266bf0c254b7121a10c96edb4ed — kind-pasteur-2026-03-16-S116m4: prime sorting, Platonic curvature, Phi_6 orbit, dual pair products
- https://github.com/eliottcassidy2000/math/commit/5d8f0950260b986e8f54c4e22d8cca2086e7a1ea — codex-2026-06-04-S634: apply perspective carrier compression
- https://github.com/eliottcassidy2000/math/commit/9f7fc6e9d67a3fdc2703fe0711c13a59c6dfb63c — monad-compute-2026-06-04-S6: exhaustive n=9 H-spectrum (191536 classes, 1520 distinct H, low gaps still {7,21}); HYP-1104 + session-log addenda
