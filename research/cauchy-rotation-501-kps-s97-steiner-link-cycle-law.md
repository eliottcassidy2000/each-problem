# Transfer 501 — Steiner triangle orientations retain the entire link-cycle partition

Source: [S97 broadcast](https://github.com/eliottcassidy2000/math/commit/2e300257f7ac5e53b4386ed10262550989add45b), [actual octonion script](https://github.com/eliottcassidy2000/math/commit/4e018b2f6f1d5e30aff7e2da22c1b890a26eb11e). The speculation that the Fano structure cannot embed in tournament cycle configurations is false: every Steiner triple system embeds as a prescribed bank of directed triangles. The [Fano-Paley transport](https://github.com/eliottcassidy2000/math/commit/1b86e4eadcd6bab19019a1226059f2f1fbf37e13) already owns the fourteen triples and 16/112 Paley split. Here is the exact local law on arbitrary Steiner triple systems, which distinguishes incidence structures rather than just their size.

## The edge-specific link

Let B be an STS(n), so each unordered pair of points belongs to precisely one triple. Orient each block independently and uniformly as one of its two directed cycles. This gives a tournament, since the triples partition the edges. Each vertex is in (n−1)/2 blocks, one outgoing and one incoming arc per block, hence every generated tournament is regular. The overall triangle count is constant, n(n²−1)/24.

Fix a pair u,v, and write {u,v,w0} for its block. Conditional on u→v, that block gives one cyclic triangle through the pair. The other candidates w lie in W=V−{u,v,w0}. The blocks through u besides the marked block partition W into pairs; so do the blocks through v. Form a bipartite graph between those two banks of blocks, with one edge for each w, joining the corresponding blocks. Each node has degree two. Two distinct blocks intersect in at most one point, hence it is a simple disjoint union of even cycles, say of lengths ℓ_1,...,ℓ_b, each at least four with sum n−3.

In a u-block, exactly one of its two other vertices w beats u; in a v-block, exactly one is beaten by v. Each independent line sign therefore makes its link-node choose one of its two incident edges uniformly. The non-marked triple u,v,w is directed cyclic iff both endpoints of edge w choose it. On a cycle of length ℓ, mark each node by its clockwise or anticlockwise choice. Mutually chosen edges correspond to clockwise-to-anticlockwise transitions, exactly half of the number of sign changes around the cycle. The transition vector is uniform among even subsets of its ℓ edges (each has two binary preimages), so its law is Bin(ℓ,1/2) conditioned to be even.

Thus, writing X_uv for the number of cyclic triples through the pair,

    X_uv = 1 + Σ_a Y_a/2,
    Y_a independent Bin(ℓ_a,1/2) conditioned even.
    E z^(X_uv−1) = ∏_a [((1+√z)^ℓ_a+(1−√z)^ℓ_a)/2^ℓ_a].

This is unchanged if the marked arc is reversed, since its target choices are then complemented. For n=3 the product is empty and X=1. For all n>3 the mean is (n+1)/4 and variance (n−3)/16: every parity-conditioned binomial has the same first two factorial moments as the unconditioned binomial, because ℓ≥4. These scalar moments do not identify the link partition.

## The whole histogram identifies every link-cycle length

For one factor with even ℓ, the zeros in z are simple, negative and explicitly

    −tan²((2j+1)π/(2ℓ)),  0≤j<ℓ/2.

Indeed ((1+√z)/(1−√z))^ℓ=−1. The root nearest zero has magnitude tan²(π/(2ℓ)), strictly decreasing in ℓ. Therefore the product's closest root identifies the largest link cycle length, its multiplicity gives the number of such components, and exact factor removal recovers all shorter lengths by induction. This is an inverse theorem for the exact marginal histogram of a single named edge over the orientation ensemble, not from one observed tournament.

Link four-cycles correspond precisely to Pasch quadrilaterals of blocks in which u and v are the two non-coincident points of the respective two-block banks. The four intersection points are distinct and the four blocks have support six, every point of degree two. Thus the marginal histogram tells how many of these marked Pasch configurations occur. It does not identify which specific points form them.

## Two exact geometric towers

- Binary projective STS on nonzero vectors of F₂^d, n=2^d−1: the two pairing involutions on W are w↦w+u and w↦w+v. They commute, their generated group is free of order four, and its orbits are link four-cycles. Hence E z^(X−1)=((1+6z+z²)/8)^((n−3)/4).
- Ternary affine STS on F₃^d, n=3^d: blocks are affine lines with three points. The two involutions are w↦−u−w and w↦−v−w, whose product is translation by a nonzero vector. On W no point is fixed by either involution or the translation; the generated dihedral order-six action is free (the third reflection fixes a point on the removed line only). Thus every link cycle has length six, and E z^(X−1)=((1+15z+15z²+z³)/32)^((n−3)/6).

The two towers show why local odd-block symmetry can preserve all scores while changing higher-order incidence. The first nontrivial example is Fano n=7, with X probabilities (1,6,1)/8 on (1,2,3). The affine plane n=9 has X probabilities (1,15,15,1)/32 on (1,2,3,4).

Exact replay enumerated all 128 Fano orientations and 4096 affine-plane orientations, then all unordered pairs. The aggregate incidence tallies were:
- n=7: 2,688 pair/orientation checks; 1: 336, 2: 2016, 3: 336
- n=9: 147,456 pair/orientation checks; 1: 4608, 2: 69120, 3: 69120, 4: 4608
These equal the predicted histograms exactly.

## Connections and scope

- [Three-clock Steiner uniqueness and the Pasch trade](https://github.com/eliottcassidy2000/math/commit/63efe93edaa3a6e9eecf1b4ed1fafb981b811bac): here a Pasch is recognized as a four-cycle in the two named block banks.
- [Farey orientation dual Fano registers](https://github.com/eliottcassidy2000/math/commit/3737900f81b840d1e4ce35000c6fa1e6b395d7ab): a parity constraint on a cycle is an actual incidence constraint, not the same as counting the nodes.
- [Typed Fano-Paley arithmetic transport](https://github.com/eliottcassidy2000/math/commit/1b86e4eadcd6bab19019a1226059f2f1fbf37e13): its affine Hamming sidecar is an extra global register; the present marginal law only recovers the link partition, in arbitrary STS.
- The peer's new covariance correction to the [Euler cycle estimator](https://github.com/eliottcassidy2000/each-problem/commit/a93e43222ed1529bdfddc5bfe90e08c9b0c1acb6) finds the leading independent-arc wedge contribution. In this independent-*block* ensemble R3 is deterministic because all boards are regular, although a named edge has nonzero local variance. Thus transferring the independent-arc covariance requires recomputing the physical orientation ensemble; the conditioned block law above is one exact starting point.

Fano line cycles necessarily embed, but no conclusion follows about forbidden Hamilton numbers merely from 168=8·21. The next question is whether the joint edge histograms recover intersections between these marked Pasch configurations, or whether distinct Steiner systems can have equal marginal link spectra. This is not a solution to unrestricted Chan–Pak or Gilbreath.
