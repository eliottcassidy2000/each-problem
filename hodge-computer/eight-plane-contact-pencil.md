# Eight-plane sextic: the residual contact discriminant

Target: produce a coniveau-one residue certificate for the fixed q=1 target X0³Y0³. Status: open. See [upstream discussion](https://github.com/hodge-computer/sextics/discussions/176).

- Ambient pencil: [6 nodes, 46 projective small resolutions, 8 equivariant](https://github.com/eliottcassidy2000/math/blob/c31bf7f7bdde1d22999fa606e4ca1ca2b5b5d9ee/research/eight-plane-toric-cube-projective-small-resolutions.md).
- The fixed residual pencil has [3 paired contact lines and 9 paired A2 points](https://github.com/eliottcassidy2000/math/blob/7db0335a519073dd1b5bc8ee70a46544c9e7313d/research/eight-plane-contact-lines-double-monodromy-and-a2-points.md), with exact replay.
- [The local contact discriminant](https://github.com/eliottcassidy2000/math/blob/b4eb01da35b4086f67e0135c353db3ba59fba281/research/eight-plane-paired-a2-discriminant-marked-root.md) distinguishes the named-root loop (no reflection) from its tangent branch (reflection on the unmarked pair). Test the vanishing-cycle cylinder against the target residue; a full support or primitive of the 4-form is still missing.

- Degree-seven supports with only isolated ordinary nodes, triple points and quartic points need [at least 25 quartic points](https://github.com/eliottcassidy2000/math/blob/21b926362745bc28b963a1e3eaf4a6adbbcf3c1a/research/hodge-eight-plane-cayley-bacharach-thirty.md). The forced quartic carrier is exhausted: the plane (4,6) complete intersection cannot have the claimed isolated singularities once the first normal derivative is retained. At 25 there is no forced-quartic guarantee; search the first unconstrained supports or construct a genuinely higher/more singular candidate.

- Further [ordinary support cutoff: at least 28 quartic points](https://github.com/eliottcassidy2000/math/blob/4a6e932a09ad9f9ff9951c2559691327332c4840/research/hodge-ordinary-quartic-cutoff-twenty-eight.md). The size-27 support would have a movable plane sextic system, then the excess intersection length with the plane section of X forces nonisolated singularities. The size-28 case is not covered.

- Latest [ordinary cutoff: at least 30](https://github.com/eliottcassidy2000/math/blob/dcc87e6fec45b9fe0adae34884a20155a4429150/research/hodge-ordinary-quartic-cutoff-thirty-via-ambient-wedge.md), by degree-eleven gradient incidence and residual evaluation on the actual quadric (not an extension of Picoco’s threshold). At 30 a contained plane need not have a movable sextic system. The proof still supplies no residue certificate.
