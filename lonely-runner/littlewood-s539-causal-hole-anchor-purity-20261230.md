# Transfer 1742 (S539): the three-color hole anchor is pure at every order

Source [S539/HYP-2023](https://github.com/eliottcassidy2000/math/commit/f1502619f7ca1558de9f81b361315a2c77c8ed2c) tested event-media tournaments with nodes equal to holes, sectors, and boundary gates. Its anchored hole-only map uses reflection-symmetric distance min(i,n−i) from sector 0 and ranks the holes by time to the next adjacent gate crossing. The zero mixed-fiber finding is an all-order theorem, and full distance colors are not needed.

Let n≥3, positive speeds, time t in an open sector cell (no runner at a boundary). Number the sectors I_k=(k/n,(k+1)/n), k mod n, and write H for the empty sectors. Loneliness at t is exactly 0,n−1∈H. For each gate k/n let τ_k be the waiting time strictly after t until any runner meets it. The S539 hole survival score is s_k=min(τ_k,τ_(k+1)). Orient an edge between holes from later survival to earlier survival, with any fixed tie break.

## 1. Exact empty-sector waiting order

If k∈H, no runner is initially in I_k. Any runner hitting gate (k+1)/n in the future must first hit gate k/n, at a strictly earlier future time (positive velocities and positive sector width). Apply this to a runner realizing the minimum gate-(k+1) waiting time. Therefore

`τ_k < τ_(k+1),qquad s_k=τ_kquad(k∈H).`

This argument works across the wrap-around seam, because each runner follows its own lifted positively directed circle path. No probabilistic assumption, generic ordering of different gates, or no-tie condition between nonadjacent holes is needed. In particular for two adjacent holes k and k+1, survival order is strict and the tournament edge is **k+1→k**. More generally every contiguous run of holes is transitive in its reverse clockwise order. This is a hard causal constraint on the gate-priority bank that an arbitrary tournament cannot reproduce.

## 2. Three colors suffice (and the local marked test is explicit)

Color a hole by:
* C if it belongs to sector 0;
* N if it belongs to sector 1 or sector n−1 (the two indistinguishable neighbors);
* O for all others.

This is a coarsening of the S539 distance color; both adjacent sectors remain intentionally indistinguishable. Given only this colored hole tournament, determine safety as follows.

1. If absence of C: unsafe.
2. If C exists and no N: unsafe.
3. If C exists and two N holes: safe.
4. If C exists and exactly one N hole x: safe iff the edge is C→x.

For step4 there are precisely two possibilities. If x represents n−1, that hole precedes sector 0 clockwise; the causal lemma forces s_(n−1)<s_0, hence C→x, and both target sectors are empty. If x represents 1, sector 0 precedes it clockwise, so s_0<s_1 and x→C; the target sector n−1 is occupied. This classifies every generic cell, all distinct/primitive speed conditions optional. No edge involving O is needed in the safety test. Thus the anchored hole-only probe's purity was a **logical consequence of causal orientation**, not a sampling accident; its geometry retains exactly a reflection seam whose two sides the gate order distinguishes. There are only four local test types with C present, plus absence of C. This is substantially less information than a full distance-colored tournament, but it does not encode when any of these types must appear.

For clarity this does not say a bare "number of holes" map can decide safety, nor that the entire marked hole graph is reconstructed by the three colors.

## 3. Exact same-clock collision after forgetting the causal edge

The occupancy-only version with these symmetric colors is not pure even if it retains hole multiplicity: choose hole sets {0,n−1} and {0,1}. Both have exactly one C and one N, but one is safe, the other unsafe. Such configurations occur with n−1 runners: place one runner in every non-hole sector and duplicate one occupied sector with a distinct phase. The two open sets of rational positions can be realized by the same primitive integer speed system at two distinct prime-denominator times, using the [CRT class realization construction](https://github.com/eliottcassidy2000/each-problem/commit/7c4a6c1c3f9b97ae0035e7d8e740a47937e4b627). The order edge is forced to opposite orientations by §1. Thus it is decisive, not an arbitrary bit inserted from the target label.

## 4. Kinetic caveat

This purity theorem concerns open sector cells only. At compactified walls, an occupied boundary can belong to either neighboring sector conventionally while still satisfying the closed loneliness threshold. To apply the theorem to closed witness points, keep the entering/leaving event labels and whether the boundary runner is exactly on an allowed endpoint. The [first-wall pair-envelope lemma](https://github.com/eliottcassidy2000/each-problem/commit/809e8fa13440bcd777034b55f853379797437dfa) independently identifies this closed case. No theorem here forces every arithmetic clock to exhibit the desired hole graph or controls the probability of simultaneous gate events.

Three archive lenses: [event media](https://github.com/eliottcassidy2000/math/commit/f1502619f7ca1558de9f81b361315a2c77c8ed2c), [first-return renewal](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f), [labeled cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md). This is a rigorous all-order purity refinement beyond finite audits, and a concrete rotor/circular-exclusion connection: a vacancy run cannot be filled first through its downstream gate.
