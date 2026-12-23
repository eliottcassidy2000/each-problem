# Correct k=9 J consumption: exact weighted primitive and finite all-height core certificates
Pass 111, record 3822, [Boxeph S41](https://github.com/eliottcassidy2000/math/blob/285d8c6304ef5702a63f4e321fd029068f8436e7/agents/broadcast/MSG-2334-from-boxeph-2026-07-16-boxeph-2026-07-16-s41-ledger.md) explicitly left the J-functional's two-scale identification open. The [referee page](https://github.com/eliottcassidy2000/math/blob/285d8c6304ef5702a63f4e321fd029068f8436e7/00-navigation/LRC14-CONSUMPTION-SEMANTICS-REFEREE-2026-07-16.md) requires S_J and its own constant. Archived S271/S273 scripts define J=E[N(7−N)], where N counts empty sectors among seven. We prove the EXACT signed reduction, demonstrate it is not THM-727's original S, then apply the direct boundary method to certify every far extension of 792 normalized small cores. This does not certify all k9 cores.

## Exact J perturbation
Fix old core C and at t let A(t) be its empty sector set, N=|A|. Let B=1 when the new speed w hits an empty sector, else0. Thus new N'=N−B and
N'(7−N')−N(7−N)=(2N−8)B.
The independent-outlier limit is J∞=(5J(C)+6E N)/7 because E[B|A]=N/7. Define g_s(y)=1_{sector s}(y)−1/7, G_s the mean-zero periodic Bernoulli primitive from [pass108's earlier S28 boundary certificate](https://github.com/eliottcassidy2000/each-problem/commit/3d70aa72f376038284303d10744e6d217b5bd8b0). Then
Error_J(w)=∫ Σ_s h_s(t)g_s(wt)dt, h_s=(2N−8)1_{s∈A(t)}.
Since h_s are piecewise constant, exact integration by parts yields
w Error_J(w)=Σ_{boundaries t} Σ_s (h_s(t−)−h_s(t+))G_s(wt).
This is THM-727-style but with different weights. The cover error in THM-727 uses exactly N=1 and unique missing sector; J uses ALL empty sets with nonzero factor 2N−8. They are not the same scalar S. Literal example: C={0,...,7}, w=8, original single-empty cover error=445/8232, J error=−10141/20580; even signs differ. For C={0,1,2},w=3, cover error identically zero but J error −32/147. Thus the S41 request needs a separate reduction, not one citation to identical S.

## Exact directional tariff
For each cyclic boundary with states A,A', let Δh as above. G_s(y) is piecewise linear with breakpoints j/7 and has those values in Z/49. Put B(C)=−49 Σ_t min_(j=0..6) Σ_s Δh_s(t) G_s(j/7)≥0 and analogously upper P(C). Then for every integer w>0,
−B(C)/(49w) ≤ Error_J(w) ≤ P(C)/(49w).
These are explicit integers divided by 49, with no unknown remainder; neither bound asserted sharp globally. To compute, one needs only old sector transitions.
For one physical sector crossing, N unchanged and a missing sector shifts one step, the maximum absolute local charge is 6|2N−8|/49≤36/49. If one empty sector is added or removed, the sum of any r primitives has max at most r(7−r)/98, because the seven knot values are −3,...,3 divided by49. For adding from N=r, triangle inequality bounds charge by [r(7−r)+3|2r−6|]/49≤22/49; removal reverses this. If neither changes, charge0. Coincident sector crossings can be processed one at a time, telescoping. This proves the general bound B,P≤36 Σ_{e∈C}|e| (at most 7|e| events each, multiplying 36/49 yields |Error|≤(36/7)Σ |e|/w). The latter is conservative; direct actual transition tariff is much tighter. It is not the source ledger's .2729 diameter constant.

## All far heights for fixed cores
Whenever J∞>432/91 (the row9 floor), let W0=floor(B(C)/(49(J∞−432/91)))+1. Every w≥W0 clears strictly. Only integer w from max(C)+1 to W0−1 need exact read. This is a terminating certificate for a fixed core with positive independent slack, not a uniform diameter reduction.
We applied it to ALL 792 cores {0}∪S with seven distinct positive values from1..12. Exact event sweep: cuts k/(7e); interval midpoint integer residues give N, J and all transition types. Common denominator L=lcm(7e), integrate counts by integer cell lengths. Added speed w also gives a finite rational sweep. The maximum W0=28, at C=[0,2,4,6,7,8,10,12]. Every one of the 2,210 below-cap extensions clears the floor; the minimum in that finite bank is 1019/196=5.19897959 at C=0..7,w=8. The minimum independent J∞ is 117136/20580 at that core, approximately5.69173955. Within-core tariff at C=0..7 is B=1018,P=1148 and W0=22. Thus that core and every normalized core of span≤12 has a rigorous all-far-height J closure. No assumption that this covers wider cores, or that all other rows consume the same error.
All finite sums and comparisons were integers in exact IEEE safe range, maximum intermediate scale bound <1.44e9. The finite transition extrema were additionally enumerated over every legal 7-bit state pair and seven knots, maximum36/49.

## Roots
- [S28 signed boundary primitives](https://github.com/eliottcassidy2000/each-problem/commit/3d70aa72f376038284303d10744e6d217b5bd8b0), now with the correct N-dependent weights.
- [S40 fixed D3 dual](https://github.com/eliottcassidy2000/each-problem/commit/4932b40e060774315fe329bfcfca012115418bd8): fixed functional, explicit positive slack and rational finite remainder.
- [S34 gap endpoint consumption](https://github.com/eliottcassidy2000/each-problem/commit/1dd7687b1c2837b2c05443e5813a6fa46b68f56d): not every local occupancy transition consumes the same tariff.
- Peer S219 fixed-gap correlated compiler gives another exact all-height finite rule; peer S220 moment caps span≤24 close the different cap functional, illustrating precisely why the J floor must be audited separately.
This supplies the missing S_J reduction, but wider core coverage and the margin-to-far-scale transfer still require valid separate constants. No LRC14 solution.