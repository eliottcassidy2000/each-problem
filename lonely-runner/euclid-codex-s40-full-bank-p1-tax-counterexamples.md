# Recovered Codex S40: full bounded-bank raw tax fails, exact all-height cap survives

The frozen chronological manifest jumps from Codex July17 S39 (index3944) to S45 (index3945). S40–44 are recovered supplemental sessions before that next manifest entry. Source [S40/HYP-2665](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_p1_tax_envelope_codex_s40.py) tested only the first 250 primitive bases in the bounded B13 bank. Here the full 1,716 primitive bases E'={0}+7-subset of [1,13] and EVERY far speed w>max(E') are certified by an exact finite-tail calculation.

Definitions as in S38–40: p0 = all six inner sectors hit; p1=exactly one missing; φ=p0+p1/7; p0(E'∪{w})=φ+Δ_w. Let c be the number of merged same-missing-sector intervals. The phase primitive's peak is 6/49, so |w Δ_w| ≤ 6c/49. In particular Δ_w≤p1/3 for all w≥ceil(18c/(49 p1)). If p1=0 the discrepancy vanishes. This permits complete all-height testing without an arbitrary w cap.

**The raw 1/3 tax is FALSE even in B13.** The full finite test has 75,399 rows, 17 violations. Sharp max positive Δ_w/p1=997/2562≈0.389149, at base {0,1,2,4,6,7,8,10}, w=12. The finite cutoff never exceeds118. No claim about unbounded B. Violations (base, w, exact ratio, actual p0):
|E'|w|ratio|actual p0|
|---|---:|---|---|
|0,1,2,3,5,7,9,11|13|320249/940758|1811/6435|
|0,1,2,3,6,7,8,11|12|6493/19180|1565/6468|
|0,1,2,3,6,7,10,11|12|4691/13076|1361/5390|
|0,1,2,4,6,7,8,10|12|997/2562|1931/5880|
|0,1,2,5,6,7,9,10|11|46131/129745|629/2310|
|0,1,2,6,7,8,10,11|12|8817/26383|7339/32340|
|0,1,3,5,7,9,10,11|13|95943/269360|87407/315315|
|0,2,3,4,6,8,10,12|14|739/2191|731/1960|
|0,2,3,5,7,9,11,13|15|203554/569667|83609/315315|
|0,2,4,6,7,8,9,10|12|5347/14070|159/490|
|0,2,4,6,7,8,10,11|12|71640/204659|19253/64680|
|0,2,4,6,7,8,10,12|14|11/32|99/245|
|0,2,4,6,8,10,11,12|14|1099/3263|23129/64680|
|0,2,4,6,8,10,12,13|14|4653/13853|5359/15288|
|0,3,4,7,8,11,12,13|16|92203/261324|119/528|
|0,3,5,6,8,10,11,13|16|699/2044|1161/5005|
|0,3,5,7,9,10,11,13|15|320235/913759|16519/63063|

**Surviving exact sharp cap of the full B13 bank.** For every such base and every integer w>max(E'), p0(E'∪{w})≤2447/5880≈0.41615646, equality uniquely at E'={0,1,2,3,4,5,6,7}, w=8. Derive a separate finite cutoff using C=2447/5880. Every φ<C (max φ≈0.3620991253644315); for w≥ceil(6c/[49(C−φ)]) the bound proves p0≤C. For each base check all w>max(E') up to and including this cutoff. This is only 16,741 rows, maximum cutoff64, no violation, one equality. Beyond the inclusive cutoff, strict inequality follows from the decreasing 1/w envelope. The result is restricted to B13 (and 0+7 bases), not the general CAP9 or LRC14. It shows the target cap can survive a false universal tax, through actual plateau slack.

## Exact replay
Use D=lcm(7e : e∈E',e>0), integer grid breakpoints a=jD/(7e), including 0,D. For each adjacent pair a,b, at midpoint (a+b)/(2D) the occupied sector is floor(7*((e(a+b)) mod 2D)/(2D)). Count p0_int, p1_int as lengths in D-units; merge only adjacent cells with the same single missing s. For each w, let G(r)=6r for 0≤r≤D/7 and D−r otherwise. Evaluate Z=Σ[G((wb−sD/7) mod D)−G((wa−sD/7) mod D)]. Then wΔ= Z/(7D), Δ/p1= Z/(7wp1_int), p0_full=(7wp0_int+wp1_int+Z)/(7wD). Use integer cross multiplication and exact rational upper cutoffs. Maximum D=2522520. Both finite checks (tax and sharp cap) follow directly. The only primitive filter is gcd(E')=1; all 1716 bases pass it because 7 distinct positive integers ≤13 cannot all be divisible by a prime. This is exhaustive on the stated bank, not sampled evidence.

Archive lenses: [S39 residual packet scout](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_residual_plateau_packet_codex_s39.py), [source perspective slice](https://github.com/eliottcassidy2000/math/blob/8d7e425689ea32750a64d6c2aa4737169bc9db28/05-knowledge/hypotheses/HYP-2120-lrc-perspectives-source-slice.md), [resonance debt grading](https://github.com/eliottcassidy2000/math/commit/a9f5389eb8299d39a674b34ef9dbd46bf199a463). Compare [Klein's monotone-carrier cutoff correction](https://github.com/eliottcassidy2000/each-problem/commit/e7481103e48fd64987927e57ada270575d242369): a false simplification can be removed while retaining an exact bounded family conclusion. The present tail monotonicity is of an analytic upper envelope only.
