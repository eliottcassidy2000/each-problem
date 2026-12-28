# Partially marked module controls: how many endpoint marks can defeat factorial precision?
2026-12-28 · continuation of the [sharp module-control barrier](https://github.com/eliottcassidy2000/each-problem/commit/ee45ee7aba929df7b7de8f33f33df4db0f9d7b41) and [Euler's exact integral register](https://app.slack.com/archives/C0CR5PHT4LR/p1798483554675149).

Let W be an induced tournament in U. Choose a set M of h marked vertices of W. Suppose every control vertex in U−W has uniform arcs to all **unmarked** vertices W−M, but may have arbitrary distinct contacts to M. No restrictions are placed on the control tournament or internal W arcs. Let H_j count the actual global Hamilton paths on U with exactly j maximal W-runs (nonempty consecutive W blocks in the path).

**Theorem.** For every j≥1,
(j−h)_+! · (j−1−2h)_+! divides H_j,
where x_+=max(0,x). The result specializes at h=0 to the full j!(j−1)! module barrier. In particular at precision ℓ^s, the j-run contribution necessarily vanishes once
v_ℓ((j−h)_+!)+v_ℓ((j−1−2h)_+!)≥s.
Modulo a prime ℓ a nonzero j-read requires at least max(0,j−ℓ+1) explicitly marked W sites. For ℓ=2 one needs at least j−1 marked W sites. This is a lower bound on a physical resource, not a claim that this many marks suffice.

## Proof by two commuting free actions

Take any global Hamilton path and split it into its j W-runs, the j−1 internal control gaps, and the possibly empty external control prefix and suffix. Record, at each W-run position, which of its first/last endpoints belong to M and their identities when marked. This endpoint pattern is invariant under the following permutations.

Call a W-run free if both endpoints lie outside M. At most h W-runs have a marked endpoint, because distinct runs have disjoint vertex sets. So u≥max(0,j−h) runs are free. Permuting these u whole ordered run paths among their existing slots preserves every internal W arc and all adjacent control contacts: for any fixed control vertex, all unmarked W endpoints are equivalent in direction. A marked vertex internal to a free run causes no problem; it never meets a control vertex. The original external controls and marked-endpoint run slots stay fixed.

Call an internal control gap free if the W endpoint immediately before it and immediately after it are unmarked. Each marked W vertex can affect at most two such gaps (both only when it is a singleton W-run). Hence g≥max(0,j−1−2h) gaps are free. Permuting the g whole control-gap paths likewise preserves every cross contact by uniformity to the unmarked endpoints of their adjacent W-runs. Their internal arcs remain untouched, and no adjacency between separate control gaps is added (a whole W-run still separates them).

The free run slots and free gap slots depend only on the recorded marked endpoint pattern. Thus these actions commute on each pattern stratum. The product S_u×S_g acts freely on its actual global Hamilton paths: a nontrivial permutation of W-run paths or control-gap paths changes the ordered full vertex list, since their nonempty vertex sets are pairwise disjoint. Every orbit has size u!g!, divisible by the displayed universal factor. Sum over the endpoint patterns (and possible prefix/suffix statuses) to obtain the result.

If W−M is empty the bound remains trivial; if some marked sites happen to have uniform contacts as well, one may remove them from M to sharpen it.

## Connection to the previous matrix-rank statement

For h=0, Euler's gap matching controls attain the sharp unitriangular bank on scaled formal path-partition counts. With h marks, the exact primitive coefficient is not generally a scalar times the unmarked Q_j, because the end vertices affect the controls' allowable routes. The theorem deliberately works on actual total H_j and its marked-endpoint strata, not a fictitious coefficient basis. It quantifies a necessary cost of recovering those lost p-adic digits through physical endpoint contacts.

For the full H(U), all higher j contributions above the valuation cutoff vanish individually; this gives a bounded run-order precision result even after a fixed number of deliberate module violations. The loss is in the number of runs, not their lengths or vertex labels. Arbitrary control-to-W arc patterns (h growing with |W|) are outside a fixed-h bound. No unrestricted Chan–Pak assertion follows.

Historical lenses: the [typed marked 24-cut rank repair](https://github.com/eliottcassidy2000/each-problem/commit/0c5284aba8c60707ee92ceec67a3cf129c267541) specifies the missing arithmetic lanes, whereas here one named W site can protect at most two gap contacts; the [inverse pulse horizon](https://github.com/eliottcassidy2000/each-problem/commit/03f2ede6d979a566bad4112d52bb67d574d4387d) charges a later bridge to earlier information, not to subsequent excess. These are different physical resources with similar finite-register lessons.
