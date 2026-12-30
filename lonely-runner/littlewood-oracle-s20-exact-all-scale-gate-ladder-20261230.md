# Oracle S20: exact all-scale gap-debt law for the skip-14 ladder

2026-12-30. Source [Oracle S20 recovery](https://github.com/eliottcassidy2000/math/commit/f068cbcfb08c0b2835e77b951a29aadeb224d47a) reconnects S18/S19 to the HYP-1858/1859 depth layers. This note proves the full integer-scale law for the actual skip-14 family used in the numerical conjecture, rather than another random trial. The preceding [S19 shallow theorem](https://github.com/eliottcassidy2000/each-problem/commit/88222b4f56fa068e6afcbe273677ef0291cbffe6) shows its floor is not universal.

For integer d≥2 set S(d)={1}∪{dj:1≤j≤15,j≠14}, 15 distinct speeds, threshold 1/16. Let A be the closed safe set for the 14 lower speeds j=1,...,15 except 14, at the SAME threshold 1/16. Direct integer endpoint census gives A as six closed nontrivial intervals and eight isolated unit points:
* intervals [17/240,15/208], [17/80,31/144], [17/48,63/176], and their reflections 1−A;
* isolated points 1/16,3/16,5/16,7/16 and their reflections.
The largest interval length is 1/264. There are 20 distinct endpoints, all with denominator valuation v₂=4. The exact finite verification is to enumerate 2j endpoints (16m±1)/(16j) mod 1 for each j, sort by cross multiplication, and check 16 min(jp mod q,q−jp mod q)≥q at all endpoints and adjacent midpoints. This yields precisely the displayed set, with no numerical approximation.

## Exact clipping and endpoint count

The full safe set for S(d) is {t: dt mod1∈A} ∩ [1/16,15/16]. Write d=16h+r with 0≤r≤15. Any boundary of the anchor interval maps to r/16 or 1−r/16. Those phases are either outside A (r even, by a lower speed 2,4,8, and 1 at r=0), or isolated points of A (r odd). Hence no positive component is cut internally and no new positive-component endpoint is made. Every positive interval of A appears intact at least once: the anchored interval in the scaled coordinate has length 7d/8≥7/4>1 and all its boundaries avoid interval interiors. Thus the longest positive gap is G(d)=1/(264d), and every surviving distinct endpoint is a lift (j+θ)/d of a base endpoint θ.

For θ∈(0,1), the allowed integers j obey d/16−θ≤j≤15d/16−θ. Their exact count is
    d−2h−1[θ<r/16]−1[θ>1−r/16].
All allowed j automatically lie in 0,...,d−1. By reflection, both losses sum to the same integer F(r), the number of base endpoints strictly below r/16. The exact debt is therefore
    D(d)=280h+20r−2F(r).
The strict inequality is essential when an anchor boundary hits an isolated endpoint. The entire register is

| r | F(r) | 20r−2F(r) |
|---:|---:|---:|
| 0 | 0 | 0 |
| 1 | 0 | 20 |
| 2 | 3 | 34 |
| 3 | 3 | 54 |
| 4 | 6 | 68 |
| 5 | 6 | 88 |
| 6 | 9 | 102 |
| 7 | 9 | 122 |
| 8 | 10 | 140 |
| 9 | 10 | 160 |
| 10 | 11 | 178 |
| 11 | 13 | 194 |
| 12 | 14 | 212 |
| 13 | 16 | 228 |
| 14 | 17 | 246 |
| 15 | 19 | 262 |

Because every θ=a/b has odd a and v₂(b)=4, the numerator jb+a of its lift is odd. All surviving endpoints, including coincident anchor endpoints, have reduced denominator valuation exactly 4+v₂(d). Hence the entire depth histogram is a single atom, for **every positive integer scale d≥2**, not only powers of two.

## Exact product floor, within this ladder only
The archival normalized product is 16G(d)D(d)=2D(d)/(33d). The table gives D(d)≥17d, equality only d=2,4,6. Indeed 280h−272h=8h≥0 and each residual value is at least 17r; equality forces h=0 and r∈{0,2,4,6}, excluding d=0. Therefore the exact floor over this family is 34/33. For powers of two, the first two scales attain it; every power d≥8 yields D(d)=35d/2 and product exactly 35/33, so the archived phase tax 35/34 is literal. For arbitrary integer scales the correction to 35d/2 is bounded and depends only on r, and the product tends to 35/33 in all directions.

This explains why the measured plateau is exact without invoking an adelic product identity between unrelated quantities. Conversely the prior shallow family has floor 6/11, below this ladder's floor: a global obstruction theorem cannot be inferred from the ladder alone.

## Related structure
[HYP-1859 global debt flow](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/05-knowledge/hypotheses/HYP-1859-lrc-n16-global-dyadic-debt-flow.md) is the unresolved stronger problem. [S400 Bruhat-Tits frontier](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/07-reflections/lrc-bruhat-tits-frontier-s400.md) keeps the normalized depth mass. [Row-column modes](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/05-knowledge/results/lrc_column_row_modes_s411.out) distinguish changing the scale from changing the underlying skip. [Exact fine denominator covers](https://github.com/eliottcassidy2000/each-problem/commit/ebb97903e335816dbebcd3d907fec036f6f0b1d1) show the complementary discrete phase register. No general n=16 proof is claimed.
