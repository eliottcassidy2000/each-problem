# HN Section 7: a dimension-free interior Transversal Lemma by latitude-cap separation

Read actual §§7.1–7.5 of the pinned OpenAI HN PDF (extracted lines 1281–1615, source hash 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75). The figure 4 median/pinch construction and all lemmas through 7.8 were read; no SAT replay.

The paper's Lemma 7.5 uses the canonical two unit-vector decompositions in the plane and the fact that a nowhere dense subset of a circle cannot contain a nontrivial continuum. In higher dimension neither premise survives literally: the fiber of decompositions is a latitude sphere of dimension d−2, and nowhere-dense irregular sets may contain curves. Nevertheless the **punctured interior** conclusion of the Transversal Lemma survives in every ambient dimension d>=2 with the same regular-reading and straddle hypotheses.

## Abstract latitude lemma (proved)

Let E⊂S^(d−1) have empty interior. For z with 0<|z|<2 define
L(z)={u∈S^(d−1): u·z=|z|²/2},
the latitude of unit points at distance one from z, and put Z(E)={z : L(z)⊂E}.
Then Z(E) has no nontrivial connected subset.

Proof: suppose K⊂Z(E) is connected and z1≠z2 belong to K. Let C_i={u:u·z_i>|z_i|²/2}. These open spherical caps are distinct: a proper nonempty cap of angular radius strictly between 0 and pi/2 uniquely determines its axis z_i/|z_i| and radius arccos(|z_i|/2), hence z_i itself. Their strict membership signs differ on a nonempty open subset of the sphere. Indeed distinct cap closures cannot have identical interiors, and if the difference lay only on a boundary then the open cap would have to equal the other. For every u in this open strict-difference set, the continuous function z↦u·z−|z|²/2 changes sign on K. Connectedness gives a z∈K where it is zero. Thus u∈L(z)⊂E. This contradicts empty interior of E.

Importantly this argument uses EVERY direction in the latitude, not an arbitrary selected p(z) and q(z); it needs no regularity, parametrization or path-connectedness of K.

## HN application and limitation

Fix x (translate x to zero). On its unit sphere, finite closed palette sets have a dense relatively open union of constant-palette readings; denote irregular directions by E, with empty interior. Suppose P is a set of colors meeting every regular reading. If z with 0<|z−x|<2 belongs to all colors in P, then each p∈L(z−x) must be irregular. At a regular p the other unit sphere crosses the regular patch transversely (the two centers are distinct and the two radii meet at an angle because |z−x|<2). This would make every color of that reading straddle one from z, impossible because P meets it. Thus z−x∈Z(E), and the abstract lemma proves that the common locus in the punctured open ball contains no nontrivial continuum, in all d>=2.

The boundary |z−x|=2 is different: its latitude is a point and the cap degenerates. The planar source rules out a continuum on the boundary by its No Burst lemma for open arcs. In higher dimension a continuum on the boundary may have no open spherical patch, so that final boundary step is not obtained here. No assertion of a six-color higher-dimensional theorem or of transversality for lower-dimensional reading sets.

## Related work

This is distinct from the peers' Probe center-rank bound and the dimension-three pinch issue: the entire latitude bank provides a cap-separation register even when a single selected decomposition has extra degrees of freedom. It also gives an exact analogue of the tournament named cut separation / root observer: two different physical z have different strict caps; a connected family would make an open interval of witnesses unavoidably active. Archive mechanisms: [rooted triangle determinant register](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md), and [full pair chart vs marked endpoint scan](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) are analogies, not proofs of these geometric statements.
