# Transfer 2065 — exact unit-step polynomial on an infinite planar carrier
Source: https://github.com/eliottcassidy2000/math/commit/e5837f410d75d7dbeb1781281567c5b5b317a679 (S627). The forbidden H values 7 and 21 cannot be imported as additive unit-edge counts. An infinite collinear carrier already quantifies the distinction.

## Theorem
Take n collinear points at consecutive integer positions and orient i→j for i<j except that every unit pair is reversed. Let P_n(y) sum y^(number of unit arcs) over directed Hamilton paths. Then P_0=1 and
  sum_{n≥0} P_n(y) x^n = (1+x)(1−xy)/(1−xy−x²y−x³y).
In particular H=P_n(1) obeys the tribonacci recurrence for n≥3 with H_0=H_1=H_2=1 (H_3=3,H_4=5,H_5=9). The maximum unit-step count is n−1, with one witness, and the minimum for n≥2 is floor((n+1)/3).

Proof: split any Hamilton path into maximal descending runs. Each descending edge has unit length, hence each run is a contiguous interval of integers written in reverse. Disjoint intervals partition [n]. A boundary edge between runs is increasing, so their intervals must be in increasing order. Conversely any composition of n describes a path exactly when no two singleton parts are consecutive: otherwise their join is a reversed unit edge. A singleton has weight x, a nonsingleton block has weight A=x²y/(1−xy). A sequence of r nonsingletons has r+1 slots for optional singletons, giving (1+x)/(1−(1+x)A). A composition with b blocks has n−b unit arcs. If r blocks are nonsingleton and s=b−r singleton, s≤r+1 and n≥2r+s. Thus b≤floor((2n+1)/3); attain it by alternating singleton and doubleton as far as possible, allocating remaining length to a nonsingleton. Exact coefficient for k unit arcs and n≥2, b=n−k:
  [y^k]P_n = sum_{r=1}^b binom(r+1,b−r) binom(n−b−1,r−1),
with impossible binomials zero. This separates the spare unit budget from the total path count.

For n=8 the edge count is 7 but H=57; for n=22 the edge count is 21 but H=289329 (compute recurrence). If collinear segments are separated by gaps >1, the order is an ordered join, so their polynomials multiply whereas edge counts add. This is a literal family of distinct arithmetic operations on the same physical carrier.

## Replay
Exhaustive permutation checks for n≤9 gave coefficient rows (ascending y):
[[1],[0,1],[0,2,1],[0,1,3,1],[0,0,4,4,1],[0,0,3,8,5,1],[0,0,1,10,13,6,1],[0,0,0,8,22,19,7,1],[0,0,0,4,26,40,26,8,1]]
The recurrence gives H_8=57 and H_22=289329. No claim about planar maxima.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/6595d3bff5b5d0c0517e9603ca40e5b4ee7a621a — mac-mini-2026-06-22-S32: close -- LRC(14) proof structure assembled (universal Farey floor bypasses consec-extremal, rho*>0 rigorous, reduces to finite V* check); HYP-2869
- https://github.com/eliottcassidy2000/math/commit/24ec9fd1f5baa312faefd39410082a70738489d6 — boxeph-2026-07-09-S6: FULL GREEN LRCAliasingBound.lean kernel-pure (THM-665 core: grid_char_sum + grid_aliasing + aliasing_tail_bound, sharp 1/12 via Basel); 11 draft errors fixed (3 patterns); root-wired; HYP-5778 CONFIRMED; frontier note (abstract coefficients serve THM-666 + mid-band D_m); log
- https://github.com/eliottcassidy2000/math/commit/9c06423dbac4c6839d60d6a5776fc02e9a50af0d — death-star-2026-07-19-S59f: THM-1276 -- D=10 rung CONFIRMED at N=510511 (10/5105119, pico-window, 19 s) + D=9 off-diagonal (9/540557, 9/810827); out-of-sample #5-#7; HYP-7915; CONSTANTS-INDEX; backlog xvii-xviii
