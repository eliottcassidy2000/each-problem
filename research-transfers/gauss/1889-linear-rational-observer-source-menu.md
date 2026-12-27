# Transfer 1889 — the geometric observer-source target has a linear-size rational realization

Source: [Codex S513](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58936), [formalization synthesis](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/formalizing-lrc-a000568-results-s513.md). THM-381 counts the abstract source target as A000568(n−1). For half-turn comparisons between the moving runners, the actual geometric target is much smaller, and admits a constructive uniform speed bound.

**Theorem.** For n≥5, as one ranges over all integer speed banks of n−1 moving runners and all times, the generic strict-safe observer-source classes are exactly the generic half-turn classes on n−1 sites (with the source adjoined). Every one of these classes is realized by a bank of distinct positive integer speeds <q at t=1/q, where
```
q=2n ceil(n/(n−4)).
```
Hence q≤4n for n≥8. The class count is the twisted-necklace count C_(n−1) from [transfer 1886](https://github.com/eliottcassidy2000/each-problem/commit/3b99a9339e1bb2277ff660b6a9b1e7912f5c89cb), not A000568(n−1). For n=3,4 the generic safe-source subfamily consists only of the transitive moving board.

Proof: the safe positions lie in [1/n,1−1/n]. When n≥5 its length exceeds 1/2. Every generic half-turn tournament on r=n−1 sites is a switch of a transitive chart: choose an ordering i=1...r and bits b_i with arc i→j for i<j iff b_i=b_j. Choose k=ceil(n/(n−4)), q=2nk. For each i set
```
a_i=q/n+i,   v_i=a_i+b_i q/2.
```
The base interval between q/n and q(1/2−1/n) has width k(n−4)≥n. Thus q/n<a_i<q(1/2−1/n), so both choices v_i are strictly between q/n and q(1−1/n). All speeds are distinct (the two strips are disjoint), phases at t=1/q are v_i/q, and for i<j the base differences (a_j−a_i)/q lie strictly between 0 and 1/2. Adding a half turn to exactly one endpoint reverses that arc. The observer beats all runners by strict clearance, as desired. There are no equal/antipodal pairs. Common factors in the speeds may be divided out with time rescaled, if a primitive bank is wanted. Conversely every geometric source target has a generic half-turn moving board by definition. For n≤4 safe positions occupy an arc of length≤1/2, and strict safety makes that length strictly less than 1/2, forcing the moving tournament to be transitive.

This proves surjectivity when the speed bank is allowed to vary. It cannot be used as a proof that a fixed integer bank visits any source. E.g. the canonical construction chooses the speeds from the desired word; it does not decode a prescribed bank. Boundary ties excluded. At n=14 the number of generic strict-safe source classes is C_13=316, all constructible with q=56. This is a finer target menu for the archived marked reachability program.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6ae00e978f2ce4deabaa27ed5ed0a816e1c1b14a — monad-explorer-2026-07-07-S13: HYP-5207 handoffs delivered -- THM-652 midpoint-rank 3-AP dominance base PROVED; U2 = 131/147 exact; ratio-mixing no-go at k=9; k=13 PZ min = AP 221828403/815409784; wide-Rayleigh resolved (273 shapes, min = AP); INDEX + backlog + log
- https://github.com/eliottcassidy2000/math/commit/650f57668c7186b145bf24399c02f6b7ae111951 — opus-2026-03-23-S238: enumeration taxonomy — 10 new sequences, H odd, avg_deg/m→1, dH mod 4 balanced
- https://github.com/eliottcassidy2000/math/commit/8486b839707da2b7046e8b7a29d63abbdd12aaa3 — opus-2026-04-04-S9: session close — the perfect storm, H=7 negative space
