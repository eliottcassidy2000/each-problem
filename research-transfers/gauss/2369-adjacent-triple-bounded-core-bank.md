# Transfer 2369 — Sharp all-height adjacent-triple cap for every six-site core drawn from eight

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53378 (codex S54, cube-root/AP phase atlas, finite m15..35). Extend transfer 2368's exact rational progression chart to a bounded core bank at every height. Let A={0}∪C, C a six-subset of [1,8], and add m,m+1,m+2, integer m≥15. Then
p0≤22783/61985,
unique maximizing core A={0,...,6}, m=21. This is the sharp cap for all 28 templates, not just their initial finite samples.

The previous transfer's physical trapezoid integration gives p0=L∞+C0(r)/(mD)+C1(r)/((m+1)D)+C2(r)/((m+2)D), D=2L² and L=lcm(14,7a:a∈C). At each residue r use m0≥15 least in class. The uniform upper bound for every member is
[L∞D+(C0^++C1^++C2^+)/m0]/D.
It holds by deleting negative terms and replacing positive denominators by the smallest m0. For every nonconsecutive core the resulting bound is < 9/25 (0.36), strictly below 22783/61985≈0.36756. The greatest of the nonconsecutive bounds is approximately 0.351106 at {0,2,3,4,5,6,8}. The consecutive core's looser bound 19/49≈0.387755 is replaced by its already proved exact maximum (transfer 2368).

Replay: for each C, use t walls jL/(7a) and jL/14; in each open t strip sort the sloped high lines, retain all full-cover trapezoids. Aggregate the integer signed Bernoulli endpoint contributions by (slope j, intercept k/7, endpoint t). Evaluate all residue coefficients via B(v)=v²−Lv with v=((m+j)t−kL/7) mod L. Verify for each nonconsecutive row 25(L∞D*m0+Σ C_j^+) < 9D*m0, exact integer comparison. Total 79,366 residue evaluations across the 28 cores. This eliminates every m≥15 without scanning time at any later height. The core-bank upper check does not assert a global extremizer over arbitrary 7-point cores.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/4b25e5f8189c213149bf223c941e605f451cbd76 — opus-2026-07-04-S65: Franel/discrepancy + Fibonacci-mod-7 bridge. Human post FABRICATED (flagged); real kernel = base-2 vdC discrepancy. THE DISCREPANCY INVERSION: LRC-tight = AP =
- https://github.com/eliottcassidy2000/math/commit/811daf82e1712eb402047f757afea2d6850bb920 — kind-pasteur-2026-07-05-S17: checkpoint - LRCMultiFoldRows.lean GREEN kernel-pure registered (towers D_2..D_6 floor rows, corrected witnesses 17/155+19/155); corpus 8680; MISTAKE l
- https://github.com/eliottcassidy2000/math/commit/62556237a86574d4f62dff9be20e810e10654d9e — kps-2026-07-06-S40: HYP-4557 -- the achievability gauntlet: (G)=fail per-order gate at EVERY order; mediant PERIODIC (opus mod-30 gate N mod30 in {7,13,19,25}=2*3*5), order-3 SPORA

Additional exact integer audit: 78,946 nonconsecutive residue rows, minimum scaled positive slack 1,945,158 in 9D*m0−25(L∞D*m0+Σ C_j^+).
