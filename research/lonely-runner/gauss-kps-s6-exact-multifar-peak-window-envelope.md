# S6 transfer: exact last-peak envelope closes additional compressed far groups

Source [kind-pasteur 2026-07-04 S6](https://github.com/eliottcassidy2000/math/commit/4192c030c5d9dce16b5b6cd72d5e22a40cbaabd6), actual Lean files [LRCEndgameAssembly](https://github.com/eliottcassidy2000/math/blob/4192c030c5d9dce16b5b6cd72d5e22a40cbaabd6/04-computation/lean/TournamentH7/TournamentH7/LRCEndgameAssembly.lean), [LRCDominantPeel](https://github.com/eliottcassidy2000/math/blob/4192c030c5d9dce16b5b6cd72d5e22a40cbaabd6/04-computation/lean/TournamentH7/TournamentH7/LRCDominantPeel.lean), and reflection read. The report's formal conditional theorem really uses LRCUpTo13 plus compressed covering families; it is NOT a closure of LRC14. No new Lean build was performed. Its proposed next question was sharp small far-GROUP peeling.

**New exact envelope:** for N total runners including stationary, an old core of N-1-k moving speeds with a supplied clearance >=1/(N-k) at one actual time and maximum speed B, and k positive far speeds w_i, 1<=k<N/2, a sufficient all-phase condition for common clearance 1/N is

    min_i w_i >= (N-k) max(1,ceil(2(k-1)/(N-2k))) B.

No upper or spacing bound on far speeds, no covering condition, no decorrelation assumption. For N=14 the multipliers at k=1,...,6 are **13,12,11,10,18,40**. In particular k=2,3,4 sharpen the archive's 13x compressed fence, rather than requiring an iterative 36x condition. This depends on a supplied smaller-core clearance (or the corresponding smaller LRC citation), not proof of that theorem.

## 1. Exact single-comb last peak

For 0<delta<1, danger tooth of period1 length delta, and any interval of scaled length u>0, maximum forbidden fraction over arbitrary tooth phase is exactly

    f_delta(u) = [delta floor(u) + min(delta,{u})]/u.

Proof: take floor(u) full periods and a leftover arc of length {u}; its maximal intersection with the danger arc has size min(delta,{u}), attainable by placing the leftover suitably. On the increasing piece of each period j through j+delta the function is nondecreasing, and on j+delta through j+1 it is decreasing. Its peak there is
    P_j=delta(j+1)/(j+delta).
These peaks monotonically decrease to delta as j increases.

For k>=2 and k delta<1, the final peak strictly above 1/k is at j=A-1 where A=ceil(delta(k-1)/(1-k delta)). At this peak's descending flank the crossing of the level 1/k is u*=k delta A. Every u>=u* has f_delta(u)<=1/k, and for any smaller lower cutoff some allowed u violates the inequality. Indeed P_j>1/k iff j<delta(k-1)/(1-k delta). The crossing lies in the same final peak period: k delta A<=A, and by the defining strict last-peak inequality it exceeds A-1+delta. For k=1 take u*=delta: an open danger interval cannot cover a closed interval of this length. (For k=1 the fractional bound f<=1 is vacuous, but the open-tooth point condition is exact.) This is sharp for the UNIFORM ONE-ROW MASS criterion; no claim of optimal joint covering for arbitrary independent phases with k>=2.

## 2. Actual smaller-core interval and equality

For a core with all distances >=1/(N-k) at t*, Lipschitz gives all old distances >=1/N on the closed interval I centered at t* of length
    L=2k/[N(N-k)B].
At target delta=2/N each far runner's bad set in I has measure at most L f_delta(w_i L). If k=1 the speed condition guarantees wL>=delta and a safe point directly. If k>=2 the displayed speed threshold is exactly w_i L>=u*, yielding total bad measure <=L. Even at equality the union of the open bad sets cannot cover the closed connected interval: if every point were covered, equality of their total measures forces intersections of distinct sets to have zero measure. Relative open intersections, if nonempty, have positive length (L>0). So the sets would be pairwise disjoint. A connected interval would lie in just one, contradicting its bad fraction <=1/k<1. Thus equality of speed ratios is allowed for nonstrict final clearance.

More generally the exact heterogeneous sufficient condition is sum_i f_delta(w_i L)<=1, with each individual fraction<1 at equality (or one tooth addressed separately). Strict inequality gives positive-length survivors, and one can avoid all finitely many old and new boundary points to obtain *strict* clearance if the old core is strictly safe in the interior. This avoids the loss of replacing the exact tooth by the generic oscillation bound delta+delta(1-delta)/u; that would give only 13,14.4,16.5,20,27,48 at N14.

## 3. Reassemble S6

For thirteen nonzero speeds sorted by absolute value v_1,...,v_13, assuming the required smaller LRC citations, any gap
    v_(14-k) >= R_k v_(13-k),  R_k = 13,12,11,10,18,40 for k=1..6
is a certified lonely family at 1/14. The index v_(14-k) is the smallest of the k far speeds. Therefore the unresolved compressed covering branch can require strict *upper* inequalities for all six corresponding gaps, not just the final 13x condition. This includes some compressed groups with ratios between 10 and 13. It does not remove all wide one-scale families, k>=7, or configurations failing these inequalities. The single-runner threshold recovers the archived 13 bound exactly, and uses the nonstrict equality improvement already implicit in its endpoint argument.

For arbitrary phases and k>=N/2 no uniform first-moment threshold of this form can work: k equal clocks with phase-shifted bad intervals can cover the entire circle. This is a countermodel to an independent-phase method, not to LRC's unshifted integer runner geometry.

Exact arithmetic audit: for N=3..60, all 1<=k<N/2 with at least one old moving runner, check the last-crossing point and subsequent floor/peak breakpoints up to A+10. Use denominator N: at u=t/N the fraction is (2 floor(t/N)+min(t mod N,2))/t. All 42,357 comparisons satisfy k f<=1. The peak monotonicity proves the infinite tail, not a numeric cutoff.

Three archival lenses:
- [KPS local singular-series multi-far source](https://github.com/eliottcassidy2000/math/commit/140365413694e807100bdc22213fe75ab472f22b): distinguishes whole fragmented safe mass from a single guaranteed interval; the new theorem works even from that one interval on all cores, without assuming the source's finite decorrelation extrapolation.
- [Codex chain-dense split](https://github.com/eliottcassidy2000/math/commit/250b137939d10a90b7e442b83b20ea523fe993cd): retaining one connected interval for repeated peels incurs a branching-width cost; here retaining all components at the final expansion reduces the simultaneous tail tariff.
- [THM-751 aligned tooth recursion](https://github.com/eliottcassidy2000/math/commit/70ab1909ca99e15e2a08b92510da1858b9abdb37): state the whole phase envelope rather than an alignment-conditioned equality.

The peer's [nonunit peak gcd veto](https://github.com/eliottcassidy2000/each-problem/commit/961b8e33128e5b85824157f68c709afa9b1cc9d8) supplies complementary physical overlap constraints; it may improve the residual phase-dependent bound when the scalar sum exceeds one. This note is an unconditional window theorem and conditional LRC reduction, not general confinement closure.
