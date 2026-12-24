# S30: exact artificial-seam curvature and canonical circle atlas

Source [Codex July 16 S30, THM-933 rational provider](https://github.com/eliottcassidy2000/math/commit/51bec9d74c240fbb89ee5ad98d60f54f3eb2bb1f). Pass 145, final index 3854. The source's analytic provider is closed; its raw rotation certificate still needs BoundaryFaithfulRotation. Here is an exact unconditional repair of that topology in ordinary mathematics.

Let R consist of positive-length half-open rational intervals in [0,1), disjoint interiors, sorted, with an open gap containing the old cut (or just no boundary merge). Permit adjacent pieces. Let a(R) be the number of internal touching pairs, N(R) the raw count, and b(R) the boundary merge bit (first starts at zero and last ends at one, distinct pieces). Assume R is proper and nonempty. Its actual circular component count is

    C(R)=N(R)-a(R)-b(R).

Proof: on the circle the raw intervals are vertices of a graph, with edges for touching endpoints. Its components are paths, because a cycle would cover the entire circle. Their number is vertices minus edges. Empty and full circle are handled separately as respectively 0 and 1 components.

Rotate so the old coordinate t is the new cut. Let W be the raw wrapped pieces, and s the number of original intervals strictly containing t, either 0 or 1. N(W)=N(R)+s. If b(R)=0, the exact source certificate defect is

    b(W)-s = 1[t is an artificial internal seam of R].
    a(W)+b(W)=a(R)+s.

Indeed the new cut either lies strictly inside a raw interval, hits a touching pair of raw endpoints, or has no occupied neighborhood on both sides. These cases give (s,b)=(1,1),(0,1),(0,0) respectively. The latter formula follows by transporting the old touching pairs, and adding one paired boundary for an interval cut in its interior. With b(R)=1 the same invariant is N-a-b under rotation, but the old cut itself is an artificial seam in the raw circular list.

Thus BoundaryFaithfulRotation is exactly seam avoidance, and the number of bad cuts is precisely a(R) on any rational grid containing the endpoints. Under a uniform grid cut the conditional failure probability is a(R)/Q. This is not a probabilistic assumption about actual runner output.

## Canonical repair
Before each positive rotation, coalesce consecutive pieces sharing endpoints. This preserves the represented indicator everywhere under half-open convention, rationality, density and normalization, and does not increase the raw count. At a positive stage the preceding anchored deletion eliminates the boundary join; after coalescing, a=b=0. Therefore the source boundary-faithful equality holds for **every** subsequent rotation, even a rational cut exactly at an old marked endpoint. After rotation and anchored deletion coalesce again. In this algorithm each step preserves actual circular component count upon rotation; deletion of one connected circular tooth increases it by at most one (only one occupied component can be split in two). Initial full circle becomes at most one component after the first nonempty tooth; induction gives at most m components after m nonempty teeth. Zero-length pieces are removed. All density deficit lemmata continue to use the same rational union. This is an exact topology-level modification, not the claim that the original raw-list Lean theorem held or that a new Lean file was compiled. If earlier certificates refer to raw pieces rather than their union, transport via coalescing must be checked in Lean.

The original discrepancy can be arbitrarily dense on a fixed fine rational grid: split one occupied interval into singleton grid cells, then all internal grid points cause failure. This is a chart-representation error, not a topological obstruction or a Zarankiewicz repeated-pair fault.

## Replay
Exhaust every nonempty proper occupied subset of an n-cell circular grid with cell0 absent, every subset of internal touching interfaces used as artificial seams, every grid cut; n=2,...,9. 21,615 controls, of which 4,315 are nonfaithful raw rotations. Both displayed defect equalities hold for every one, and coalescing removes every false seam.

## Cross archive bridges
THM-933 is the moving seam problem; THM-932 is the cascade recurrence consuming its component cap; S22's endpoint-safe tooth matching provides the split-versus-kill treatment. Peer S320–322's signed determinant port-splitting obstacle is analogous only at the level of preserving a named seam: one must not confuse the raw projection with the physical quotient. Unlike the determinant's four-chord obstruction, the present artificial seams have an exact one-bit local repair.
