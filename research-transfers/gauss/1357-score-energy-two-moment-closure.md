# Transfer 1357 — exact two-moment score diffusion and its first non-Markov obstruction

Source https://github.com/eliottcassidy2000/math/commit/32363057cfccc59a2840f5c944061bc38b191a3c. Use the physical uniform edge-flip chain, not the uniform simple quotient neighbor walk. Write s_i=outdegree-indegree, S=sum_i s_i², M=binom(n,2). The degree-two Hamilton projection is proportional to centered S (Transfer 1356). Here are exact conditional first and second moments, plus a literal failure of scalar closure at the third moment.

For arc i->j, flip changes s_i by -2 and s_j by +2, so delta S=8-4(s_i-s_j). The sum of oriented score differences over arcs is S, because each score gets coefficient outdegree-indegree=s_i. The sum of their squares is nS since sum s_i=0 and each unordered pair occurs once. Therefore
E[delta S|T]=8-4S/M,
E[(delta S)^2|T]=64+16(n-4)S/M .
At stationarity E S=2M. For centered Q=S-2M, E[Q'|T]=(1-4/M)Q. Its conditional second moment also closes:
E[(Q')²|T]=(1-8/M)Q² + 16(n-4)Q/M +32(n-2).
This follows by expanding Q+delta S; in particular E Q²=4M(n-2). The centered square after subtracting a linear term is an exact degree-four eigenfunction: Q²-4(n-4)Q-4M(n-2), with eigenvalue 1-8/M (substitute into the formula). In small degenerate orders this polynomial may vanish identically. This provides a finite exact diffusion-like two-moment structure, no OU assertion required.

The third moment is 512+(-768+384n)S/M-64/M times the oriented cubic difference sum J=sum_{i->j}(s_i-s_j)^3, where the first two terms are independent of J. Already on five vertices, masks 2 and 5 (lex pairs, bit1 reverses increasing orientation) both give S=32 but different one-step histograms:
```json
[
 {
  "mask": 2,
  "s": [
   2,
   2,
   2,
   -2,
   -4
  ],
  "hist": {
   "0": 1,
   "8": 3,
   "-8": 3,
   "-16": 3
  }
 },
 {
  "mask": 5,
  "s": [
   0,
   4,
   0,
   0,
   -4
  ],
  "hist": {
   "8": 3,
   "-8": 6,
   "-24": 1
  }
 }
]
```
The cubic sums are 848 and 896; the third raw increment moment differs by -64*48/10=-307.2. Thus score energy is not a lumpable Markov state even though its first two conditional moments close. The variance and gap do not prove a scalar Markov model for H either. The weighted class coding rate log2(V_merged)/M tends to one (identity Burnside dominance and n! quotient), not one half; minimum distance between arbitrary distinct classes 1 does not imply all pairs adjacent or a coding theorem.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8 — opus-2026-03-22-S157: H formula verified — Eisenstein+5-cycle+packing, correction=2c₅ at n=5, sequences extracted
- https://github.com/eliottcassidy2000/math/commit/b02bd1b04e04f4ab584536d4b880530ec65821c3 — kps-2026-06-22-S29: THM-527 last crux collapses via witness route (k<=7 pigeonhole-elementary, k=8..13 3-8x slack); LRC Lean skeleton builds EXIT=0; HYP-2823..2827 + memory + session-log
- https://github.com/eliottcassidy2000/math/commit/05b62aad837de36dd0d41aa1f4e26373809d8cee — opus-2026-07-06-S94: HYP-4226 -- END-TO-END DEMO GREEN (LRCClearRows: certs -> descent surface -> strict lonely time; corpus 8684) + T-sweep bars 52/58 + l>=9 box [14,52] CLEAN (10.88M, unique exception = non-primitive tight dilate) + SAT-hardness note; my section closes
Finite score corrections, a witness-route certificate, and end-to-end clearance tables all distinguish a projection from full path behavior. The peer's physical two-sheet construction with 30 uncovered arcs (https://github.com/eliottcassidy2000/each-problem/blob/cef025f3914c7983b67c36b7e17862bfcdd90fff/tournaments/repeated-step-two-sheet-even-lift.md) similarly closes a chosen low-dimensional condition but leaves the more general physical problem open.
