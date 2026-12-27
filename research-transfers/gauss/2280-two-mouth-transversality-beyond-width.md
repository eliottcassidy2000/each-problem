# Transfer 2280 — Two-mouth transversality certificate beyond the largest-width criterion

Source: https://github.com/eliottcassidy2000/math/commit/5323e5d3233ca74772c1cd34e9ff1371f3589fc1 (MISTAKE-076: max arc-width sufficient, not necessary). We retain the accepted failure of the one-mouth criterion on the explicit 13-set S*.

## Theorem
Fix any core safe intervals I_i=[l_i,r_i], threshold a∈(0,1/6), new speed w and even allow an independent phase translation φ, with new danger teeth ||wt+φ||<a. Entire I_i fits inside a single translated danger tooth iff
 ||φ+w(l_i+r_i)/2||< a−w(r_i−l_i)/2.
For open core intervals, use ≤ instead of < for containment of their interiors. A radius≤0 already bars full covering of a closed nondegenerate interval. If all radii are nonnegative, the set of phases killing every interval is the intersection of circular arcs of radii R_i=a−w|I_i|/2 centered at −w midpoint_i. Thus **if two mouth centers have circular distance greater than R_i+R_j, no phase translation can kill both mouths**. In the short-tooth regime a<1/6 this pair condition is also complete for the nonempty intersection of closed kill arcs: if all pairs intersect, choose one arc; every other arc lies in its expansion by max arc length on either side, total <6a<1. Cut the circle outside that union and apply usual interval Helly. For open intervals the analogous exact predicate uses strict distances (with singleton issues handled separately). In particular for a=1/14 a two-mouth certificate detects any failure of universal comb killing for any phase, much stronger than a single width read. For natural unshifted phase 0, killing may already fail even if some other shift kills all; hence not a necessary condition for actual safety.

Proof of radius formula: a connected interval with length w|I_i| in the phase lift can be inside one danger tooth only if its midpoint lies within the remaining radius, and the tooth width is 2a<1. Reduction mod 1 then gives the arc. Intersection condition follows immediately.

## Explicit archival counterexample repaired by two-mouth certificate
S*={1,2,3,5,7,8,9,10,11,12,13,38,42}, choose w=38. Core K=S*\{38} contains the two good intervals
 I=[113/154,433/588], J=[127/154,139/168].
Exact core verification: for K in the listed order [1,2,3,5,7,8,9,10,11,12,13,42], the floors of v times left endpoints are respectively [0,1,2,3,5,5,6,7,8,8,9,30] and [0,1,2,4,5,6,7,8,9,9,10,34]. Both scaled endpoints for each v lie in [floor+1/14,floor+13/14], checked by integer cross multiplication, hence entire intervals safe for the core. The radii are 139/6468 and 37/1848, both positive, so neither mouth individually beats the width threshold. Nevertheless their center distance is 5899/12936; subtracting the two radii yields exact strict gap 383/924. Thus no translated w=38 danger comb can kill both. In particular the actual S* has a strict good point (indeed an open portion), notwithstanding every largest-width test failing, and this *stronger* statement is robust under arbitrary phase shift of that runner. This does not re-prove the known exact maximum 2/23.

The new certificate closes this specific missing case and is complete for phase-independent two-mouth incompatibility. A proof every covering S has some removable w whose kill-arc intersection is empty is open, and could also fail; no extrapolation.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/2ee50b619f25294b2978d223ada8dd777d3268a7 — opus-2026-07-06-S100: HYP-4306 -- the gap is the FIRST RUNG OF A FAREY LADDER (2/25 = mediant(1/13,1/12); 2nd-best M = mediant 2/(2k+1) at every k, verified 3-7; extremal {1..k-1,2
- https://github.com/eliottcassidy2000/math/commit/3ca44e56d4f74a7625111ef7513698c4f08eb9fa — mac-mini-2026-06-09-S2b: broadcast harvest note (R(2,2)=5 double-certified, Chang (2,5) SAT, open instances flagged)
- https://github.com/eliottcassidy2000/math/commit/fec059f3ddb1a1bb0da150dbe996cb25400e91f5 — mac-mini-2026-06-28-S75b: route-sharpening synthesis + the THREE-GAP/Stern-Brocot recursion in the cap kernel (HYP-3230) -- K(a,b)=g(a,b)/(7ab), g piecewise-linear with kinks at co
Farey ladders distinguish endpoints, the Chang-game exact certificate retains a finite obstruction, and the Stern–Brocot cap recursion treats a coupled interval rather than two marginal widths. The peer's alternating mod-five gates similarly retain named signs before merging.
