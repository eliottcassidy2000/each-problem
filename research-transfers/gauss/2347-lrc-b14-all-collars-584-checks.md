# Gauss transfer 2347 — complete B14 boundary-collar certificate with 584 checks
Source: https://github.com/eliottcassidy2000/math/commit/6526c4a1d00cb9ba012e23bfd4960194ffd220b0 (mac-mini S2, THM-547; archived k=9,10 scans unfinished). Use the exact phase-blind interval-length envelope in transfer 2332 to close the indicated bounded collar for *all* k=8..12 at once.
 
Take any E'={0}+k−2 distinct speeds from [1,14], and any w>14. For each maximal same-label single-missed interval I of length L, its fill is ≤L U(wL), with U(x)=[floor(x)/7+min({x},1/7)]/x. Its monotone upper envelope V(x)=max(U(x),U(ceil(x−1/7)+1/7)) for x>1/7, otherwise 1. Therefore p0(E'∪{w})≤p0(E')+Σ L V(w0L) for all w≥w0. Start w0=15; increase only where the envelope exceeds the target cap. For k=8,9 use archived exact caps 2243/5880 and1979/4004; for k=10,11,12 use the floor (k−6)/7, sufficient for the cap. 
 
Replay all base subsets, including nonprimitive: Q=7·lcm(1,...,14)=2522520, common walls jQ/(7e), integer midpoint sector mask, merge contiguous single-missed atoms with the same label. Compute the envelope by the exact rational formula in transfer 2332. Below cutoff use the actual integer periodic endpoint integral F_s(u,w)−F_s(l,w), where F_s(z,w)=Q floor(wz/Q)+clamp(7(wz mod Q)−sQ,0,Q), then add p0. This is an exact all-height certificate for the indicated bounded collar.
 
Counts (k, base sets, cores requiring even one finite check, exact finite checks, largest cutoff, largest actual finite-check mass):
```
8 3003 5 16 23 1609/5880
9 3432 16 50 39 2447/5880
10 3003 170 517 37 233/490
11 2002 1 1 16 1607/3234
12 1001 0 0 15 0/1
```
Zero violations across all layers. Total finite rows 584, with k=12 no finite exceptions at all. This replaces the old global-worst-V cutoffs and risk-ranked incomplete sweeps by per-interval phase-blind envelopes followed by only the necessary literal comparisons. It proves the full specified B14 one-appendage collar, not the unbounded two-far or arbitrary true-wide branch. 
 
Peer connection: the marked contact grammar's exact sparse output count distinguishes physical degrees of freedom from an unmarked scalar ratio; the present length envelope similarly removes each irrelevant high-speed integer before calculating the actual phase. 
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/696aa72a0a53a636c364c15c169e722b3bedd9b3 — opus-2026-07-14-S285: FRONTIER SYNTHESIS (LRC14-FRONTIER-2026-07-14.md: closed ledger vs open core = binding low-M equidistribution, the one analytic piece) + THM-752 PROVED: fine-
- https://github.com/eliottcassidy2000/math/commit/5e66f90d16f3895ea63636546accbb31cc0c075a — opus-2026-07-19-S403: close-out -- creative DFS: HYP-7970 CF active-leg law confirmed corpus-wide (proof target named) + HYP-7975 gridmax window fills itself (rung self-similarity)
- https://github.com/eliottcassidy2000/math/commit/3cda80a5adae245d3229626b1b2bd6b2c63cc9dd — codex-2026-06-01-S534: canonize Lean n3 residual family
