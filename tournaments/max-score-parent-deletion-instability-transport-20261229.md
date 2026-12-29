# Parent deletion: extreme-score discontinuity and a sharp stable replacement

Transfer 1237 revisits [Opus S225](https://github.com/eliottcassidy2000/math/commit/d7af155743367f76f018409d929136c85d5c799e). Its representative-based "remove highest-score vertex" description is not equivalent to deleting the last label. Nor is an arbitrary highest-score deletion a well-defined parent map. The historical line counts also mix representative transitions with all-labeled transition denominators; the weighted normalization was repaired in [the previous Pfaffian quotient treatment](https://github.com/eliottcassidy2000/each-problem/commit/21c59c21cb0f455c93eae1228c1f5eebff59365f).

## Two precise obstructions

Use the canon bit order from [S219](https://github.com/eliottcassidy2000/each-problem/commit/4338193505c1c094fbf545620fbe7971931bec06). At order 4, mask 8 has score sequence by vertex (1,1,2,2), and its two maximum-score deletions have different merged classes: masks 2 and 0 on three sites. At order 6, mask 16 has scores (0,2,2,2,4,5), with unique max and min, but their merged deletion classes at order five are masks 16 and 2. Thus max deletion does not descend even to the converse quotient when there are no score ties. Converse turns max into min.

Moreover even on ordinary isomorphism classes with a unique highest-score vertex, maximum-score deletion is not uniformly Lipschitz for metagraph edit distance. The following explicit all-order family gives a linear lower bound, including after merging the two deletion outputs by converse.

## Theorem

For odd r≥5 let n=2r+2 and d=(r−3)/2. Take two regular r-vertex cyclic tournaments A,B and orient every A→B. Add two sites p,q. Site p beats all background vertices except a named d-subset of A; q beats all except a d-subset of B. Initially orient p→q; now reverse only this arc.

Before the flip p is the unique maximum-score vertex; after, q is. Both have external outdegree 2r−d=(3r+3)/2. The maximum background score in either parent is (3r+1)/2, since no background site beats both added sites. The deletion outputs are the same background with one marked apex, which loses to d sites either in A or in B. Let b=(r−1)/2, a=(3r−1)/2 and t=2r−d. Their sorted degree multisets are:
- Apex losing in A: r copies b; r−d copies a; d copies a+1; one t.
- Apex losing in B: r−d copies b; d copies b+1; r copies a; one t.

The L1 distance between these two sorted score lists is 2d. The L1 distance from the first to the reflected-converse score list of the second is 2r+2: the lowest site contributes 1, the remaining r−1 low sites each 1, the boundary contributes r−1, the overlap contributes 2, and the highest site contributes 1. Reversing one arc changes at most two by one in the score list; sorting cannot increase that L1 difference. Every arc-flip path between isomorphism classes therefore has length at least half their score-list distance. For the merged graph use the smaller of the direct and converse score distances (any path lifts to some alignment of the endpoint or its converse).

Thus a SINGLE physical edge flip changes the unique max-deletion output by at least d=(n−8)/4 metagraph steps, even after quotienting those outputs by converse. The direct labeled upper bound is 2d by exchanging the two disjoint loss sets. This proves an explicit unbounded instability; it does not use a genericity or random-score assumption.

## Stable replacement: retain all deletion cards with multiplicity

For a tournament T, let μ_T be the uniform empirical measure on its n vertex-deletion classes, merged with converses when appropriate. This is a well-defined isomorphism-equivariant measure, unlike a canonical label cutoff. If T,T' differ by a single flip at u,v, couple their deletion cards by the same named removed vertex. For the two deletions u,v the card is identical; every other card differs by at most one arc. Consequently for the metagraph edit metric:
- Wasserstein-∞ distance and support Hausdorff distance are at most one.
- Wasserstein-1 distance is at most (n−2)/n.

Both extend by the triangle inequality along arbitrary physical or merged metagraph paths. The W1 coefficient is sharp for every n≥4: let T be transitive and reverse its edge between the extreme endpoints. The original n deletion cards are all transitive; exactly two deletions of T' are transitive, and each other deletion is a one-return block on n−1≥3 sites, hence lies at distance exactly one from transitive. The μ_T atom makes the transport unique.

This sharp metric contraction is distinct from the previously proved [deletion singular spectrum](https://github.com/eliottcassidy2000/each-problem/commit/1475bee02bb73d256ce6366da1e8fec974e0fb1d): the latter is an L2 orbit-weighted operator theorem, while the present bound controls actual transport between two individual parent measures. It shows precisely why a locally chosen representative can destroy the stable deletion geometry. No universal reconstruction assertion is made.
