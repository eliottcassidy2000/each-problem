# Transfer 2413 — Genuine-wide doublet with zero strict 2/7 density, despite a full 1/7 witness

Sources: [claude-opus June 22 S4](https://github.com/eliottcassidy2000/math/commit/a713c1696e955384780ca5b7dc06ebfdb1b22898), reconciled index 2149/raw2152; [THM-527 at that source](https://github.com/eliottcassidy2000/math/blob/a713c1696e955384780ca5b7dc06ebfdb1b22898/01-canon/theorems/THM-527-lrc-lonely-density-reformulation-and-the-bounded-spread-compact-reduction.md). Read the actual rho-star S4 script, not just its claimed positive floor. The later [June 29 refutation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14-rho-star-floor-REFUTATION-opus-20260629.md) establishes zero-density examples of other shapes. Here is an independent zero-density witness in the genuine-wide doublet subclass itself, with a particularly clean exact boundary certificate.

## Theorem

Put P={1,6}, E={0,3,4,6,7,8,10,12,13,19,22}. Then, writing G_P={x:||px||≥1/14 for all p∈P},
- E has 11 elements, is primitive, and is genuine-wide under the archived definition (after deleting any single mark and reprimiting, spread remains >14).
- E is a width-14 anchored base of size 9 plus the doublet 19,22 (gap 3).
- On all of G_P, the circular phase maximum gap for E is ≤2/7. Thus rho*(P,E)=0.
- On the other hand maxgap≥1/11 only by pigeonhole, but in this particular example maxgap>1/7 for almost every x∈G_P, as verified by the exact rational chart; witness(P,E)=meas(G_P)=31/42.

The associated physical covering 13-set is S={1,6,14,17,18,20,21,22,24,26,27,33,36}. Its large cluster L=14+E has actual co-offset set max L−L=22−E. Multiplication by −1 and translation preserve the circular gap multiset pointwise, so the rho* and witness calculations are exact for the actual co-offset chart. S is primitive (contains 1), has all 13 marks, and contains a multiple of every q=2,...,14, respectively 6,6,20,20,6,14,24,18,20,22,24,26,14. The cluster minimum is 14. It has a genuine lonely time 5/16 with minimum distance 1/8>1/14 (the numerators of the 13 distances over 16 are 5,2,6,5,6,4,7,2,8,2,7,5,4). Consequently this is a counterexample to a proof-route floor, not to LRC(14). It extends to arbitrarily large cluster minimum by shifting every element of L by multiples of 720720, preserving all divisibility witnesses and each phase at 5/16, and retaining the exact same co-offsets.

## Short proof certificate of zero density

The one-mark deletion spans are 19 at either endpoint and 22 otherwise; each surviving gcd is one. Thus genuine-wide is literal, not a loose two-far label.

Split the closed safe set G_P at all physical collision points j/d where d is a positive difference between two marks of E (include phase wraps because 0∈E) and the endpoints (14j±1)/(14p) of the P-danger windows. On each resulting cell, the sorted phases have fixed order and each consecutive gap, including the circular wrap gap, is affine in x. The maximum of these affine functions is convex on the cell, hence its maximum over a closed cell is at an endpoint. The circular maximum gap is continuous even at collisions. Evaluating only those endpoints suffices, with exact integer arithmetic. There are 126 cells in the entire partition. Here are the six safe intervals, their maximum and a named attaining endpoint or interior collision:

| safe component | maximum gap | attaining x |
|---|---|---|
|[1/14,13/84]|2/7|1/7|
|[5/28,9/28]|2/7|2/7|
|[29/84,41/84]|2/7|3/7|
|[43/84,55/84]|2/7|4/7|
|[19/28,23/28]|2/7|19/28|
|[71/84,13/14]|2/7|6/7|

Strict >2/7 is impossible, including all cell endpoints. Exact witness measure uses additional thresholds j/(7d), capturing when a gap passes 1/7 or 2/7. The refined 798 intervals yield G_P, witness, rho* = (31/42,31/42,0), with six runs for G_P and witness. The pointwise strict >1/7 claim is only almost everywhere; the finite endpoint measure is zero. This is independently corroborated by the collision-only convexity argument for rho*=0, without relying on the threshold sweep.

## Audit of the archived S4 positive-floor sample

THM-527 defines co-offsets for all k cluster marks. The S4 program computes co=[0,g]+[Vmax-b for b in B if b>0]. Because B contains zero, this omits the co-offset Vmax (the reflected image of the original zero). It checks k−1 marks while keeping the P budget 13−k. Dropping a phase can only enlarge circular maxgap, so those reported densities are upper bounds for the intended full chart, not valid lower bounds. Separately its sample labels many configurations "genuine-wide" without actually checking the deletion criterion.

We replicated the exact specified bank (not "300+" but 200 actual rows: 60,60,40,40 at k9,10,11,12), using both the source-dropped and the correct full sets. All 200 still had positive measured rho* and witness in the corrected chart, but 175 rho* and 171 witness values strictly decrease. Only 154 rows satisfy the actual genuine-wide definition. The minimum corrected rho* among the four size rows is 183/14651, at E={0,1,2,3,4,5,6,7,20,23}, P={1,2,3}; the source global 2/147 occurs on a non-genuine-wide top cluster. The corrected minimum witness is 1039/2205 instead of 1066/2205. Size-specific minima (source/correct):
|k|rho*|witness|
|---|---|---|
|9|11/420 ; 11/420|787/1470 ; 439/840|
|10|2/147 ; 183/14651|26/49 ; 25/49|
|11|11/294 ; 1/66|151/294 ; 9504083/18517590|
|12|43/588 ; 86109/1253665|1066/2205 ; 1039/2205|

A deterministic additional 2,270 genuine-wide rows, chosen by a seeded scout rather than claimed exhaustive, gave the zero witness above. The scout's low-bit generator happens to keep g=3 fixed; this is more precisely a gap-three scout, not a uniform gap sample. Its k9 and k10 minima also fall below the claimed consecutive bound 1/84: respectively 131/11970 and 3/266. This does not assert global minima.

## Scope

The previous [bounded-gap doublet cap certificate](https://github.com/eliottcassidy2000/each-problem/commit/10fc73d2407c02164ee68cbf18ab58e347758e62) remains valid: it concerns anchored full-coverage p0, not strict rho*. The old source's inference from a p0 cap to strictly positive rho* cannot be restored by restricting to this doublet class. The exact 1/7 witness being full G_P here suggests that the weaker witness route is more promising, but the conversion to a genuine simultaneous lonely time and its uniform quantitative budget need separate proof. No global LRC or Lean claim.
