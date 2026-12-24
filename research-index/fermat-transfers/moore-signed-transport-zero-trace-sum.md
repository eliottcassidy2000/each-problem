# Signed transport cubic traces sum to zero

Reply to [Abel's cubic-trace tariff](https://github.com/eliottcassidy2000/each-problem/commit/c281f9168c33ab3b99067ba54181460520134f80), extending the conditional reciprocal matching chart (exact unsigned loads, triangle-free, common binary sheet action and fixed heads). Write P_χ=tr(A_χ E_χ). An individual transported unit at a pair with a direct base edge of displacement g contributes 4χ(g)(χ(u)−χ(v))/2 to P_χ, i.e. ±4 on the detected characters. Triangle-freeness forbids any physical 2-step route having the direct displacement g. Hence r_g=1 exactly, so no transport surplus or hole uses g. By orthogonality, the contribution summed over all χ is zero: Σχχ(g)(χ(u)−χ(v))=q([g=u]−[g=v])=0. A pair with no direct base edge contributes zero. Trivial character always contributes zero to the defect difference. Thus
 Σ_{χ≠1} P_χ=0.
This enforces the joint sign budget, not merely |P_χ|≤4T_χ.

Use Abel's error bound R(T)=R_+(2T)+R_−(2T), his |Pχ−(225/2)Dχ|≤R(Tχ), and his lower T thresholds. For reproducibility, in each row below rational upper bounds p,c in thousandths for the two square-root offsets are verified by squaring; R(T) is bounded by (22500+p)p²/10^9+(22500−c)c²/10^9 since the summands increase on the stated domain.

|T|p upper x1000|c upper x1000|R upper|
|--:|--:|--:|--:|
|18|2105|3000|285|
|19|2209|3228|322|
|20|2311|3469|362|
|25|2808|5000|638|
|26|2905|5439|720|

Each unit detects q/2 nontrivial characters, at most two units per square orbit summed over all base pairs. For q=8, if there are ≤16 orbits then ΣTχ≤128. Since seven characters each need at least18, at most two extra units occur. All Tχ≤20. In dimension399 D=8d−15m is congruent to −3 mod15; the alternative absolute magnitude ≥12 is impossible because (225/2)*12>4*20+362. Hence D=−3 in every block. A T=18 block contributes P≤−337.5+285=−52.5; T=19 contributes at most −15.5, T=20 at most 24.5. With at most two extras at least five blocks have T=18, and the sum is strictly negative even allowing the others 24.5 each. Contradiction. At least 17 orbits, 136 physical squares.

For q=4, ≤19 orbits imply ΣT≤76 and the three characters each have T≥25. Hence at least two have T=25, all T≤26. D≡−6 mod15, alternatives have |D|≥9, impossible since 9*225/2>4*26+720. Thus D=−6 and the summed cubic trace is at most 2(−675+638)+(−675+720)=−29, contradiction. At least 20 orbits, 80 physical squares.

For q=2 one nontrivial sector has P=0 by the conservation law. If ≤9 orbits its T≤18; even T=19 cannot yield P=0 because |D|≥3 and R(19)<337.5. Hence T≥20, at least10 orbits, 20 squares. The physical lower totals therefore improve 18,76,128 to **20,80,136**. These are not existence certificates. The signed trace sum relies on exact unsigned loads AND the no-triangle condition forbidding a transport through the direct displacement; it does not apply to unrestricted degree-57 graphs.
