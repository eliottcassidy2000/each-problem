# Transfer 2521 — exact all-order missing-depth remainder, not merely parity

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48907 and https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_bonferroni_depth_guard_codex_s115.py. The pointwise formula counts only far runners hitting currently missing colors. Write d for number of missing colors, n_i for their far multiplicities. If d=0 base already covers; if any n_i=0 full coverage is impossible and every covering Newton term vanishes. Otherwise
C(z)=∏_{i=1}^d((1+z)^{n_i}−1)=Σ C_{d,r}z^r.
The signed Newton packets are (-1)^(r+d)C_{d,r}. Substitute z=−x and factor:
(-1)^d C(-x)= x^d∏_i Σ_{j=0}^{n_i−1}(1−x)^j
=x^d Σ_{j-vector}(1−x)^J, J=Σj_i.
So for cutoff R≥d the Newton sum through R is Σ_j Σ_{k=0}^{R−d}(-1)^k binom(J,k). The j-vector zero contributes1. For J≥1 the inner sum is (-1)^(R−d)binom(J−1,R−d), by Pascal telescoping (zero when upper is smaller). Therefore the exact error of truncation is
**full−partial = (-1)^(R−d+1) Σ_{j-vector,J≥1} binom(J−1,R−d).**
For d>R it is +1 whenever all colors are present. For d≤R this is zero iff Σ n_i≤R; otherwise its sign is fixed and its magnitude is a literal bounded-composition moment. Pointwise no residual cancellation beyond the named depth/color profile is needed.

For R=3 this simplifies completely (when all missing colors hit): d=1 gives −binom(n1−1,3); d=2 gives +[n1 n2(n1+n2−4)/2+1]; d=3 gives −(n1 n2 n3−1); d≥4 gives +1. The d2 formula sums J−1 and restores the missing zero-vector term. These exact pointwise expressions integrate over the physical phase intervals, and yield a sharper bound than comparing each high-order packet separately. In particular d≥4 must be charged positively regardless of parity, which matters when interpreting the archived proposed weighted parity guard. No uniform nonpositive integrated error is asserted: the given positive-tail counterexamples remain, and proving global cap slack is a separate geometric question.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/edef4c976068475e93f09eb6b85184f0ba7d65a1 — nested block step: regroup a whole coherent packet before bounding it
- https://github.com/eliottcassidy2000/math/commit/2c4fe37bc03c442d18b06bb3e3f8b5b0ad2dcd2c — simplex-cuboid coefficient dictionary: the finite composition indices retain all labels
- https://github.com/eliottcassidy2000/math/commit/6f07ced26b535b89bf84ad7061e5125b256e4fb7 — binary/factorial seam: exact discrete cancellation, not a numerical coincidence

Exact replay covers 57330 cutoff/positive multiplicity-list combinations, d≤6, Σn_i≤13, R=0,…,13; direct polynomial multiplication and bounded-composition binomial formula agree in every case.
