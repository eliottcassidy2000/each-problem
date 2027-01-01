# Transfer 2382 — shifted-sector bridge, corrected containment, and quantitative finite-height glue

Actual source: [kind-pasteur S30](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1252-from-kind-pasteur-2026-06-21-kind-pasteur-s30-thread-b-res.md), [literal bridge script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_p0_vs_rhostar_bridge_kpswf10.py), and [THM-530](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-530-lrc-gp-intersection-global-witness-floor.md). We retain the correct via-max versus global-gap distinction, correct the reversed last inclusion in S30's prose, and supply an exact uniform shifted-grid approximation plus an explicit sufficient ratio for finite physical height. Conditional on a gap-density bound only; not unrestricted LRC14.

## 1. The correct marked inclusion and a literal obstruction

Write g(x) for the largest gap of the phases {e x mod 1:e in E}, G for G_P, and rho(t)=meas(G intersect {g>t}). For q≥2, the q anchored sectors are [s/q,(s+1)/q); a run of j consecutive missed sectors is an empty block of length j/q (1≤j<q). Denote its event A_j. Away from finitely many gap equality points,
 
    {g>(j+1)/q} ⊆ A_j ⊆ {g>j/q}.

Indeed an open gap longer than (j+1)/q contains j whole adjacent sectors, while j empty sectors have no point in their interior. Distinct integer offsets ensure that any gap strictly between zero and one is a fractional part of a nonzero difference times x, so equality with j/q occurs only finitely often. Thus the actual anchored p0 from the script satisfies

    rho(2/7) ≤ meas(G∩{one sector missed}) ≤ rho(1/7).

This is the **opposite last inclusion** from S30/THM-530. A conditional-on-G sector cap p0≤c gives rho(1/7)≥meas(G)(1−c); if p0 is unconditional, rho(1/7)≥meas(G)−p0. It does not lower-bound rho(2/7). This matches the actual anchored-sector complement logic of [transfer 2380](https://github.com/eliottcassidy2000/each-problem/commit/e5f07871ea95a0796e4230863f79c226d5f33ea8).

Explicit admissible-size example E={0,...,7}, P={1,...,5}, x=3/20: all seven sectors are hit, all P safe, yet gap=3/20>1/7. All these are strict within an open interval (the phase 0 remains fixed at the anchored boundary). At x=121/420 and E={0,1,2,3}, the gap is 121/420>2/7, but occupied sectors are 0,2,4,6; two adjacent missed sectors do NOT follow. Thus the script's adjacency question also has a direct counterexample.

## 2. Shifted sectors approximate the exact gap event uniformly over arbitrary spread

For r≥1 take r shifts a_l=l/(qr), l=0,...,r−1, of the q-sector grid. Let U_(j,r) consist of x where *at least one shifted grid* has a run of j consecutive empty sectors. Across all shifts, possible starts are precisely m/(qr). For an open gap of length >j/q+1/(qr), the permissible starts of an empty j-block form an interval of length >1/(qr), which must contain one of those marks. In the opposite direction an empty block forces a gap of at least j/q. Therefore, modulo a null set,

    rho(j/q+1/(qr)) ≤ meas(G∩U_(j,r)) ≤ rho(j/q).

Let d be the number of DISTINCT positive differences in E−E. Whenever j/q<g≤j/q+ε≤1, at least one of the 2d signed differences has fractional part in (j/q,j/q+ε]. For any fixed nonzero integer difference, x↦{difference*x} preserves uniform Lebesgue measure. A union bound gives

    0 ≤ rho(j/q)−meas(G∩U_(j,r)) ≤ 2d/(qr).

No dependence on the magnitudes of the offsets, no independence hypothesis, and no equidistribution in x is used. For each shift, the test is just a finite sector mask; it does not require pair ordering. Nested r (r divides r') give monotone convergence from below to the actual gap density. The estimate is also valid on ANY measurable G. It is an additive worst-case certificate rather than a claim the chosen r is efficient.

There is a complementary continuous shift identity. With A_j(a,x) the number of empty j-blocks in the grid shifted by a uniform a∈[0,1/q), and circular gaps g_i, direct integration of each possible start gives

    E_a A_j(a,x) = q Σ_i (g_i−j/q)_+.

The probability of at least one block is at least min(1,q(g−j/q)_+), since the longest gap's permissible start interval projects to a circle of circumference 1/q. If rho=rho(j/q), then the integrated shifted failure-of-coverage probability is at least

    q ∫_0^(1/q) (rho−2d t)_+ dt,

by the same difference-union estimate and the layer-cake formula. This gives q rho²/(4d) when rho≤2d/q, otherwise rho−d/q. The average is bounded ABOVE by rho. Thus continuous shift averaging creates a quantitative two-way link rather than making a direct arbitrary identification of anchored sectors and maxgaps.

## 3. An explicit all-spread sufficient finite-height ratio

For actual S=P∪{V−e:e∈E}, normalize E with min E=0, max E=D>0, and V>D. Set p=max P (zero when empty), h=|P|, u=V−D/2, and rho=rho(1/7). Then

    u > (h p + d D)/rho

is sufficient for a strictly safe physical time (when rho>0). More quantitatively,

    M(S) ≥ 1/14 + [rho−(h p+d D)/u]/(2h+4d)

when the numerator is positive.

Proof: write e'=e−D/2. Subtracting the common phase Dx/2 does not change the circular gap. For any x with g(x)>1/7 choose the center α of the longest gap in the recentered phases {e'x}. Choose x' nearest to x satisfying u x'≡α mod 1 (u need not be integral); |x'−x|≤1/(2u). Then every actual phase (V−e)x'=u x'−e'x' is at distance ≥g(x)/2−D/(4u) from an integer. Small p'∈P loses at most p/(2u) in its distance. On G, the measure of points with any small distance less than 1/14+η+p/(2u) is ≤2hη+hp/u (union bound over each integer multiplication). The measure where the large gap is at most 1/7+2η+D/(2u) but strictly above 1/7 is ≤4dη+dD/u, by the signed-difference bound. If the sum is strictly below rho, some x passes all tests and x' has every actual distance ≥1/14+η. If a threshold exceeds 1, the same union bound still holds by clipping at 1; the single-phase collision exceptions have measure zero. Taking η to the stated positive bound gives the result, since M is attained on the circle for integer actual speeds.

The midpoint recentering is important: it uses maximum deviation D/2 rather than D. The estimate holds uniformly in the exact shape of E and does not assume the slow phase and fast phase are independent at finite height. It is a sufficient *ratio* only: no control of V/D follows from an abstract positive gap density. [Transfer 2379](https://github.com/eliottcassidy2000/each-problem/commit/5f7129abb0fbbe8d4af13dd32a975b8f9de1c494) and [2381](https://github.com/eliottcassidy2000/each-problem/commit/c404cbdf1a41a103ba4dc6c0a1d17640e5ea4fc5) have considerably sharper exact cutoffs for bounded D.

## 4. Independent exact finite validation

Replay covers the 11 actual source test shapes and three marked P cases, r=1,2,4,8, j=1,2; all gap-boundary, shifted-sector and small-part wall times are rational, with BigInt exact cell masses. 73,176 individual containment tests; no violations. For E=0..7,P=1..5, rho(1/7)=109/245 while shifted-grid unions are 629/2940,907/2940,79/210,241/588 respectively. At the stricter 2/7 threshold rho=37/490, with one-grid two-block union only 2/49. The k7 perforated source zero at 2/7 reproduces exactly, while one-sector misses on G have mass 59/156 and rho(1/7)=515/1092. Source values 691/735,247/294 and 83/210 reproduce. Finite witnessed density is not an unrestricted spread extremum.

Replay: run node shifted-grid.js. It uses bounded exact integer numerator calculations for this bank, not floating point density sums.
