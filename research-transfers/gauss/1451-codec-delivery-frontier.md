# Transfer 1451 — Operational encode/transfer/decode break-even frontier
Source: https://github.com/eliottcassidy2000/math/commit/f87748a655356557f0aa5e96ffd84d9057bcf827

The previous transfer replaced the unit-dependent log-time score by a multiplicative family. Here is an explicit workload objective without any free scalar exponent. For the nine archived image crops, raw aggregate PNG/TIC byte counts are 1000068/827317. Summing the displayed rounded per-image times in this session yields encodes 150.8/465.4 ms; decodes 11.4/15.7 ms. These are archival timing observations, not independently timed here. The saved bytes B=172751, extra encode E=.3146 seconds, extra decode D=.0043 seconds per full workload.

**Theorem.** For one encode, d independent transmit-and-decode deliveries, serial wall-clock time difference (TIC minus PNG) is E+dD−dB/R for positive transfer rate R bytes/sec, assuming no other differences. Positive E,D,B imply the alternative wins iff R<R_d=dB/(E+dD). R_d increases in d with limit B/D; for fixed R<B/D require d>E/(B/R−D). If the payload is transmitted just once and decoded d times from a cache, cutoff instead R'_d=B/(E+dD), decreasing in d. This is a real distinction in workloads, not a metric normalization.
For the archived numbers:
d=1: 541709 B/s either model (~4.33 Mb/s);
d=10: 4830845 B/s separate, 483084 B/s cached;
d=100: 23200510 B/s separate, 232005 B/s cached;
d=1000: 37435747 B/s separate,37436 B/s cached.
Limit 40174651 B/s for repeated transfers; no positive constant limit for one transfer.
These thresholds apply only to the recorded prototype timings and this additive serial model. Parallelism, storage, decoder versions, network protocols, and actual compression ratios may change them. The table is arithmetic from the printed values, not a new benchmark.

For any menu i the total time is E_i+dD_i+dB_i/R, a linear functional on the three measured resources. Therefore the supported optimal methods are faces of the lower convex hull in (B,E,D), under normals (d/R,1,d). This also supports exact phase boundaries between any two methods in (d,1/R). It generalizes the two-dimensional scalar tradeoff without pretending latency, bytes and decoding work are interchangeable.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4bfd298fe37a6b355b576c1d2d61f80153caddce — klein-2026-07-09-S223: the wobble bound is IRREDUCIBLY SIGNED (HYP-5830) -- kink-layer |mass| 56-246 cancelling to single digits (ratios 0.002-0.106); linear zone alone exceeds the budget; 9th and FINAL cancellation confirmation. THE ARC'S UNIFORM VERDICT: every a-priori route to LRC(14) passes through exactly ONE irreducibly-signed statement -- the remaining content is ONE BIT of signed structure, identical in every frame. Road: operational (certificates + classified arithmetic + enumeration, Lean-complete) or genuinely signed methods (theta/Mahler, Redei parity mod 2^k). Out + log + memory
- https://github.com/eliottcassidy2000/math/commit/a394a6ae91bb15c032a1ce1556ee11f56df2f0a1 — kind-pasteur-2026-06-10-S2: checkpoint - claim HYP-2378..2382, THM-466/467, odd-functions x OCF session namespace
- https://github.com/eliottcassidy2000/math/commit/c1af662fa21de0b0c22a32ca9bea8c22669e2d4b — codex-2026-06-01-S541: symbolic dynamics LRC target shift
The irreducibly-signed cancellation and target shift suggest isolating the sign change of a literal difference rather than averaging a nonlinear score. The odd-functions OCF namespace keeps the resource counted separate. Hadamard's corrected multiplicity PGF similarly separates physical address cost from output count; the objective changes when delivering one copy versus several.
