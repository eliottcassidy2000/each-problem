# S526: exact affine-braid versus linear-cut swap ledger

Actual [S526](https://github.com/eliottcassidy2000/math/commit/2fbf689808292010358d4316dddde71930084d1a), lrc_n14_permutohedron_s526.py computes order_distance between adjacent open cells of the sorted fractions, omitting the periodic seam at t=0. Its reported adjacent-swaps totals include the motion across the fixed observer cut, not just genuine pairwise affine-braid crossings.

For distinct positive speeds a<b, the relative linear order of {at},{bt} flips at three disjoint event types in a full period:
* nonzero-phase coincidences: (b−a)−gcd(a,b);
* simultaneous wraps: gcd(a,b), including the seam t=0; both phases reverse relative order across such a wrap, since slopes distinct;
* single wraps of either runner: a+b−2gcd(a,b).
Thus total pair flips per full circle are 2b−2gcd(a,b), and in the source's interior-only cell scan exactly 2b−2gcd(a,b)−1 (remove the simultaneous seam). The stationary observer contributes zero to this linear Kendall tally, because it is always first in an open cell. Summing over positive pairs gives
   K(V)=Σ_(a<b in V) [2b−2gcd(a,b)−1].
A simultaneous multiple collision causes one flip per affected pair, precisely the Kendall inversion distance; no need to resolve an arbitrary order of adjacent transpositions. Threshold-only walls cannot contribute because they do not change a phase order.

This explains the source's exact values: initial 1..13 K=1144, hard seven/gate/double-gate 8592,17286,34674. By scaling the positive base shore and retaining spare1, all gcds among base pairs scale by d and all gcds with1 remain1. Thus for its n14 hard ladder K(V_d)=1242d−102 for EVERY integer d≥2. This nominally geometric count is an arithmetic affine functional of the speed magnitudes.

The genuine circular affine-braid collision multiplicity instead counts Σ_(i<j)|v_i−v_j| over a full period including observer speed0. This is distinct from the linear-cut Kendall tally: wrapping a single runner traverses the sorted linear list but creates no simultaneous collision with the other nonwrapping runners. The distinct internal event count is exactly Σφ(q), summing q≥2 dividing at least one nonzero pair difference among {0}∪V. Each reduced rational a/q occurs as a collision precisely under that divisibility condition. For primitive V with at least two moving runners each such interior event changes the open linear order: a collision away from the observer flips its moving pair, or a wrap involves some but not all moving runners (all would contradict gcd1). Thus this also gives the source's distinct collision_events count. Example initial 1..13 gives Σ_(q=2)^13 φ(q)=57.

These identities separate literal circular braid data from a chosen chart's boundary reordering. They cannot certify that any blocker-owner handoff crosses a source; indeed the actual source records many failed handoffs. Nor do they solve LRC.
