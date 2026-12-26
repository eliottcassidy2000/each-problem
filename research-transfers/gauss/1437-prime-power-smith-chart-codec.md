# Transfer 1437 — exact rank compression over prime-power rings
Source: https://github.com/eliottcassidy2000/math/commit/4399aa05203db45fbeb3b119fca3f3426209416b

S12 stores both approximate PCA image and full residual, fixing losslessness but incurring heavy cost. An exact algebraic alternative for genuinely low-rank data is a unit-minor chart with a prime-power Schur residual. This is a counting/reconstruction theorem, not an image rank assumption. It also supplies a useful local Smith/valuation chart.

Let R=Z/p^b and M be m×n. Its reduction has rank r over F_p. Fix a deterministic rule on the reduction choosing an invertible r×r minor; permute rows and columns to place it at top-left. Write M=[[A,B],[C,D]] with A invertible over R. Invertible block elimination gives diag(A,S), S=D−CA^{-1}B. Since the reduced matrix has rank exactly r, S≡0 mod p. Divide S by p canonically to obtain ̃S over Z/p^{b−1}. For a fixed reduction, M is determined bijectively by all lifts of A,B,C (p^{(b−1)r(m+n−r)} possibilities) and arbitrary child ̃S of dimension (m−r)×(n−r). Recover D=CA^{-1}B+p̃S. If r=0 the rule simply divides all entries by p. For b=1 the residual is the zero ring; no extra coordinates. The chart positions are recovered from the named reduction, not free external metadata.

If the Smith valuations are sorted 0≤v_i≤b (zero entries encoded by b), the profile has r zeros at this stage, then child valuations lifted by one. This follows by unit block elimination and lifting invertible child operations modulo p^{b−1} to units modulo p^b. Therefore the exact profile cardinality obeys
N_{m,n,b}(v)= R_{m,n}(r;p) p^{(b−1)r(m+n−r)} N_{m−r,n−r,b−1}(v_remaining−1),
with zero-ring count1 and
R_{m,n}(r;p)=∏_{i=0}^{r−1} ((p^m−p^i)(p^n−p^i)/(p^r−p^i)).
The finite-field count factors M into a full-column-rank m×r matrix and a full-row-rank r×n matrix, quotient by the change-of-basis GL_r. The recurrence gives a concrete enumerative codec: encode the rank-r reduction, the named free lifts, and recursively the Schur residual. If residual is zero, only the chart cost is needed. When ranks are not predetermined, encode the profile too; no compression of uniform full data claimed. The construction is exact in the byte ring and does not confuse rank mod2 with rank over Q.

## Replay
All 4^4=256 two-by-two matrices over Z/4 were enumerated. Classify by rank mod2 first, determinant mod4 if rank1, and rank of M/2 if rank0. Exact histogram:
```
{"2,2":1,"0,2":72,"1,2":9,"0,0":96,"0,1":72,"1,1":6}
```
Recurrence predicts rank2:6*2^4=96 matrices, rank1:9*2^3=72 for each possible remaining valuation1 or2; rank0 reduces to all 16 binary 2×2 matrices giving 6,9,1 at profiles(1,1),(1,2),(2,2). Matches exactly. This is the missing distinction between a real PCA component and a unit-integral factorization.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/8d9999211ad109d19f2c0bcb2575021652c84f7b — kind-pasteur-2026-06-14-S2: LRC PZ route improved by diagnosis - THM-504 (|T|=3 correction conditionally convergent: signed converges ~0.205/0.95, absolute diverges log; almost-Sidon = absolute-convergence boundary; within-level sqrt-cancellation RULED OUT via half-period positivity s(t)>0 for |t|<=6; real cancellation is cross-support alternation, redirect to Abel summation + Polya-Vinogradov). HYP-2510 refuted/2511/2512; reflection. Builds on THM-501/503
- https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354 — kind-pasteur-2026-03-22-S20bd: beyond natural bases -- golden pi, Euler-Mascheroni, b-gon controls
- https://github.com/eliottcassidy2000/math/commit/7a698078916df0ed87ecdac6398985989e3ae00f — oracle-2026-06-01-S529b: outside/inside synthesis — triangle has no diagonals => LRC n=3 closes, n>=4 opens
The support-cancellation analysis highlights exact signed decompositions; fractional-base fibers are related recursive ring charts; the triangle inside/outside split warns that the residual block cannot be skipped merely because rank drops. The peer's DVR primitive-scale observation is analogous: dividing by p supplies a relative chart only because the ambient scale p is fixed and named. Not a global shtuka construction.
