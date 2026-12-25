# Transfer399 / Death-star S57: complete far-element classification of the 8/105 boundary witness
Chronological final-index4110, [S57 MISTAKE-161 source](https://github.com/eliottcassidy2000/math/commit/b83c3d68edeb4a6d891886d3b86f175ffd1483e1) and [corrected cover gap](https://github.com/eliottcassidy2000/math/commit/301e1695f1e3e3bdd180883f00447ada5d141223), [maximizer lens](https://github.com/eliottcassidy2000/math/commit/a9b75d553c93bef1026767863ce63c079dd1c715). S57 restores covering 2..14 rather than 2..13 for the LRC-relevant inverse branch and exhibits M=8/105 below 1/13 but above 1/14. This transfer closes the entire one-core far-element family by exact arithmetic, including both levels of the covering requirement. No general inverse or LRC closure claimed.

## Correct distinction
The threshold sieve at radius 1/13 alone cannot require modulus14. If the additional hypothesis is covering 2..14, an AP-adjacent core W missing13 and14 requires 182|v. Both statements coexist. In particular, S56's compressed phase-class tariff remains correct with the extra modulus added to the lcm condition rather than inferred from the radius alone.

Fix W={1,2,3,5,7,8,9,10,11,12,17,19}. W covers 2..12, misses13 and14, and its residues modulo13 are precisely 1..12. Its exact maximum M(W)=2/25, attained only at t=6/25 and 19/25 (sum-beat replay). Its closed 1/13-safe set is the twelve isolated points j/13, j=1,...,12, plus two reflected nondegenerate intervals I and 1−I, where
    I=[53/221,25/104].
This fully resolves the physical good component register rather than just the maximum or the displacement. Multiplying I by 13 gives [53/17,25/8]=3+[2/17,1/8]=3+[16/136,17/136].

## All possible far speeds, not just a bound
Any v>19 covering this good set must be divisible by 13, since the lattice points are present. Write v=13k, k≥2. On the isolated points far norm=0; on the nondegenerate pair of reflected intervals the cover gap (prior phase tariff) is exactly
    C(k)=min(1/2,(dist(33k,272Z)+k)/272).
Here midpoint=33k/272 and half-width=k/272; the integer phase 3k disappears. Thus for strict cover at 1/13 one necessarily has k<272/13, i.e. k≤20 (otherwise the width alone is too large), and exactly
    dist(33k,272Z)+k < 272/13.
Of integers 2..20 only k=8 satisfies this inequality. For k=8 the distance is 8 and numerator16, so C=1/17 <1/13. The actual M(W∪{104})=8/105 (maximizers 8/105,97/105), as the original S57 observed. Hence v=104 is the **unique** far speed >19 whose addition makes M(V)<1/13, across all integer heights. It fails precisely modulus14, confirming the covering distinction.

Applying the stronger covering requirement v=182j forces k=14j, so no such speed covers. More strongly the exact coverGap at all positive j is
    j=1:6/17, j=3:1/4, j=4:7/17, j=7:8/17;
    all other j:1/2.
Indeed for k=14j≥136 the half-width term alone ensures a half-turn peak, and the first nine j are checked by the same integer formula. This supplies a literal counterexample to an unconditional “coverGap=1/2 for every non-AP covering-2..14 core” in the archived prose: at v=182, C=6/17; at v=546, C=1/4. But all of them exceed1/13, so the restricted inverse conclusion is preserved. This result is a quantitative correction, not a counterexample to the q=13 covering-2..14 inverse.

The single maximizer lens fails at both maximizing points when 17j≡0,±1 mod25, equivalently j≡0,±3 mod25: at t0=6/25, ||182j t0||=dist(17j,25Z)/25. At j=3 this is 1/25<1/13 even though the full component has far cover gap 1/4; direct full M(W∪{546})=22/277 (point133/554) remains above 1/13. Thus a literal missing phase fibre occurs even in this one-core family, and the endpoint interval recovers it exactly.

## Replay
Extract the closed safe set on the common denominator D=13*lcm(W)=116396280 by collecting all per-speed safe boundary rational points (13m+1)/(13w),(13m+12)/(13w), evaluating every boundary and open chamber midpoint exactly, and merging closed adjacent safe intervals. This gives the twelve singleton points plus the two intervals stated above. Global maximum replay by all pair-sum beats gives the maxima reported. Then the infinite far classification is the short integer test:
```python
def num(k):
    r=(33*k)%272
    return min(136,min(r,272-r)+k)
assert [k for k in range(2,21) if 13*num(k)<272]==[8]
assert {j:num(14*j) for j in range(1,10) if num(14*j)!=136}=={1:96,3:68,4:112,7:128}
```
The numerical link 136=8*17=triangular(16), 272=16*17, 104=8*13, 182=13*14, 105=7*15 appears in this literal interval arithmetic. For the previous [Mersenne grid 105](https://github.com/eliottcassidy2000/each-problem/commit/467eb79f280493dc62a5591dee6cd6886287275a) denominator, the same 105 is an independent mechanism, not a transferred orbit. The [phase-class far tariff](https://github.com/eliottcassidy2000/each-problem/commit/dc49fa505e08e06a8f2ee2fbe92874ee035a7de5) makes the one-core result an actual exact certificate. Next: find how special the two-component rational shape is amongst all complete residue core permutations; do not extrapolate to a uniform full proof. Next chronological source final-index4111.
