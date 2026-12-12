# Frozen seams: exact read-two extension

**Status:** proved restricted certificate, not a resolution of #151.

After prescribing colors on some graph edges, force any sole uncolored edge of a triangle with two same-colored edges. If the remaining free edges each appear in at most two unsatisfied triangles, propagation detects every obstruction. The proof traverses the residual triangle graph by Euler tours and breaks a frustrated cycle at a triangle whose fixed color gives a free choice of closing value. In particular it permits arbitrary freezes on the crowded edges of a core when each triangle meets at most one crowded edge. This and [the three-page theorem](three-page-core-matching.md) are complementary: that theorem caps the original core and colors it unpinned, while the read-two residue can hide books of unbounded size but restricts the free incidence.

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/0264345077da94196960d3cb6658e70588f0ba73/05-knowledge/results/ramanujan_erdos151_frozen_seams_read_two_euler_20261212.md). Next test: which weighted prime cores can be brought to this residue with compatible freezes?
