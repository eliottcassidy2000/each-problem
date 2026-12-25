# Transfer 865 — Exact doubled logarithmic clock with a summable rounding residual

Source: https://github.com/eliottcassidy2000/math/commit/48691f387f56908b691fc66a01bd8f00a1a78d07 (S90cc). The archive interprets quadratic chain log-growth as octave-like scaling. The exact statement is a convergent trace coordinate, with a residual smaller than one unit, not an inference about music, proteins or neural networks.

Let u_(n+1)=u_n²+C and assume u_0≥max(2,2√|C|), increasing u_0 slightly if needed. Then u_(n+1)≥(3/4)u_n²≥(3/2)u_n. Define
Λ=log u_0 + Σ_(j≥0) 2^(−j−1) log(1+C/u_j²).
The series converges absolutely and Λ>0 (e.g. u_n≥(3/4)^(-1)(3u_0/4)^(2^n)). Put R_n=exp(2^nΛ). Then as n→∞
u_n=R_n−C/(2R_n)+O_C(R_n^−3).
The sign of R_n−u_n is exactly the sign of C for C≠0, at every n. The residual gives exact integer rounding for monic integral chains.

Proof: unfold the log recurrence to get log u_n=2^n log u_0+Σ_(j<n)2^(n−j−1) log(1+C/u_j²). Thus log(R_n/u_n) is the remaining tail. Its first term is C/(2u_n²)+O_C(u_n^−4); subsequent terms are O_C(u_n^−4) since u_(n+1)≥3u_n²/4 and iterates grow at least geometrically. Every term has the sign of C. Exponentiating gives R_n=u_n+C/(2u_n)+O_C(u_n^−3); solve to stated accuracy. If x_(n+1)=a x_n²+b x_n+c for positive a, the affine coordinate u_n=a x_n+b/2 obeys C=ac+b/2−b²/4, so the same formula gives
x_n=(R_n−b/2−C/(2R_n)+O_C(R_n^−3))/a.
For Sylvester a=1,b=−1,c=1,C=1/4. For Perrin a=1,b=1,c=−1,C=−3/4. Thus eventually the Sylvester x_n=ceil(R_n) (R_n is just above x_n−1/2); Perrin x_n=floor(R_n) (R_n just below x_n+1/2). Golden x²−2 gives C=−2, a=1,b=0, and x_n=nearest integer to R_n eventually. The normalized silver recurrence 2x²−1 has a=2,b=0,C=−2, so x_n=nearest integer to R_n/2 eventually. These are exact rounding results for real limiting constants, not an effective finite-bit prime test. The normalized growth coordinate doubles under the original real recurrence, so the four quadratic maps share its asymptotic scaling without sharing prime distributions.

This gives one explicit reason for the archive's observed near-doubling log intervals: asymptotic error is superexponentially small. It also parallels the two-coordinate observer distinction in Parmenides's multiplicity asymptotic https://github.com/eliottcassidy2000/each-problem/commit/e7c9f741c6aa7d7437f33fff93143ee65c601748: a leading asymptotic is not a literal absolute selector unless its residual is controlled down to the lattice spacing.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/869ed18263d87cfdae624b737e4c4cee740ef16d — kind-pasteur-2026-07-18-S128c69: THM-1141 beat route refuted, nonuniformity is the lever + HYP-7555 + session log
- https://github.com/eliottcassidy2000/math/commit/b013008e7ec95d73850fb2a1553035eb1317ea88 — opus-2026-06-02-S564: which clocks matter — worry/ignore split, prime-gear n-clock, covering-system bridge (HYP-2081)
- https://github.com/eliottcassidy2000/math/commit/0680e33792bb8aebad6cc09681719243a97139e0 — opus-2026-04-02-S15: HEIC fix, all formats always compute, toBlob timeout
