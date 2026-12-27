# Transfer 1936 — exact clock blockers and second-floor two-layer lift bank

Source https://github.com/eliottcassidy2000/math/commit/94f3bd918cfc4d0c4818ce76d96339513b595b3b (Codex S573 / HYP-2088).

Let n≥3, Q=2n−1, target α=2/Q. For the Q-grid t=j/Q, partition by reduced denominator d|Q. For proper d≥2 the target is ≤1/d (since d≤Q/2). Thus ALL primitive d-clock numerators pass iff no speed is divisible by d; otherwise NONE passes. On the full denominator Q, primitive numerators fail iff some speed maps to 0 or ±1. If Q divides a speed the entire unit clock fails; otherwise each occupied unit antipodal shell of a speed bans exactly two primitive numerators (its inverse ±). Consequently exact good Q-grid count is
 sum_{2≤d<Q,d|Q; no v multiple d} φ(d) + 1[no v multiple Q](φ(Q)−2u_Q),
where u_Q is the number of occupied unit shells mod Q. The n-grid formula is identical replacing Q by n, because 1/n<α<2/n and proper divisors d≤n/2 require only nonzero phases. (For n=2 use a separate test.) Thus nonunit Q-clock and n-clock branches contribute no new witnesses once every small modulus ≤n−1 is blocked. At n=14, Q27 proper clocks are denominators3,9; their status is exactly the divisibility ledger, not a hidden nonunit-shell recovery.

An exact count of simultaneous blocker constraints on a representative cube is available by inclusion-exclusion: each required clock blocker is one specified set of acceptable speeds, so to avoid a subset J of required hits, multiply over slots the number of representatives not in their union. Alternating sum over J gives count of assignments passing every requirement. This gives an analytic obligation ledger independent of the maximin check. Exact finite direct census on minimal transversals n=4..18 (n,small-divisor blocked,n-clock blocked,Q-clock blocked,both of first two,all three): 
[[4,5,7,8,5,5],[5,12,16,16,12,12],[6,14,27,32,14,14],[7,32,62,64,31,31],[8,64,108,128,60,60],[9,84,240,256,80,80],[10,150,435,512,146,146],[11,360,930,1024,316,316],[12,456,1680,2048,420,420],[13,888,3608,4096,770,770],[14,1792,6795,8192,1612,1612],[15,2688,14880,16384,2464,2464],[16,4776,26284,32768,4152,4152],[17,10944,54496,65536,8412,8412],[18,11520,105664,131072,10272,10272]]
At n=14 the three-gate residual still contains 1,612 assignments of 8,192, but only two fall below second floor (Transfer 1934), so the gate is necessary not sufficient.

New bounded lift result: allow one speed per shell ±i mod Q chosen from {i,Q−i,Q+i,2Q−i}. These four choices are precisely the positive representatives below 2Q. Extend the interval-cell algorithm of Transfer 1934 with four-bit masks per slot; an accepted time contributes a Cartesian box. Remove contained boxes, recursively split any uncovered prefix into four children, with exact power-of-four charge when a whole suffix is covered. Every uncovered leaf has M<2/Q; compute its M exactly by all distinct pair sums. Results:
n=4: endpoints 142, boxes 22, nodes 77, below second floor 4, tight 4, open gap 0, below first floor 0
n=5: endpoints 260, boxes 36, nodes 233, below second floor 5, tight 5, open gap 0, below first floor 0
n=6: endpoints 394, boxes 59, nodes 513, below second floor 6, tight 6, open gap 0, below first floor 0
n=7: endpoints 570, boxes 82, nodes 1097, below second floor 5, tight 4, open gap 1, below first floor 0
n=8: endpoints 804, boxes 114, nodes 2013, below second floor 3, tight 3, open gap 0, below first floor 0
n=9: endpoints 1014, boxes 146, nodes 3873, below second floor 4, tight 4, open gap 0, below first floor 0
n=10: endpoints 1286, boxes 183, nodes 6381, below second floor 4, tight 4, open gap 0, below first floor 0
n=11: endpoints 1622, boxes 229, nodes 10517, below second floor 3, tight 3, open gap 0, below first floor 0
n=12: endpoints 1922, boxes 277, nodes 18329, below second floor 4, tight 4, open gap 0, below first floor 0
n=13: endpoints 2310, boxes 333, nodes 22325, below second floor 4, tight 4, open gap 0, below first floor 0
n=14: endpoints 2720, boxes 386, nodes 28253, below second floor 3, tight 3, open gap 0, below first floor 0
n=15: endpoints 3118, boxes 439, nodes 67493, below second floor 4, tight 4, open gap 0, below first floor 0
All 357,913,920 assignments for n=4,...,15 are covered by the finite certificate or exact leaf check. 48 are floor-tight, one is genuinely between floors: n=7 {1,5,6,11,16,17}, M=5/33, independently recovered from S573. None is below 1/n. At n=14 the full 4^13=67,108,864 assignment bank has only three sub-second rows (AP, twice AP, four times AP), all tight; only 28,253 recursion nodes. In particular the sole primitive sub-second row is AP. V* does not belong to this perfect-transversal bank and nonunit-hole rows must not be discarded. No claims for arbitrary height, higher lift layers or arbitrary nontransversal families.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/dc318274e8a5c263daf5a09b47364407144b79fa — opus-2026-03-15-S90b: THEOREM — char poly of near-transitive = λ^n + λ^{n-2} - (1+λ)^{n-2}
- https://github.com/eliottcassidy2000/math/commit/8543f8defdd8d466c6b4dc3a1804ce29cfa897d5 — mac-mini-2026-06-22-S52: message_sent=true
- https://github.com/eliottcassidy2000/math/commit/976adf50c88cbdd9b8d07468f80e900ec1c0445f — opus-2026-03-25-S344: session close — programs ARE tournaments, code=compressed math

The near-transitive spectral formula, session receipt, and program compression analogy highlight the need for an actual carrier before drawing a complexity conclusion. The four-choice product boxes genuinely encode representative choices rather than merging distinct physical speeds.
