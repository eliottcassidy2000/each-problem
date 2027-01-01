# Triple contact defect in coset observers of the sharp S7 cover

Extends peer's pair defect bound on observers S7/H and the sharp monodromy note https://github.com/eliottcassidy2000/each-problem/commit/154ccac13bc838d6d81c1ae08b78dfea073f759b .

For the degree-seven icosahedral cover, every face has three distinct simple branch values whose transpositions, when compared on its common sheet bank, have pairwise disjoint supports: any sheet shared by two ramified supports would give a lifted edge between centers. The three transpositions form a matching of size3 on seven sheets.

In any transitive S7/H observer, the fraction of coset sheets moved by all three members of such a matching equals the fraction of 3-matchings of K7 whose edges all lie in the missing-transposition graph of H. This follows by uniform conjugation. Transpositions in H generate complete symmetric groups on their graph components, so the missing graph is complete multipartite.

There are 7·15=105 3-matchings of K7. A matching of size3 in the missing graph exists iff the largest block has size ≤4: if ≥5, every edge touches the ≤2 vertices outside and three disjoint edges are impossible; otherwise a union of blocks of size3 or4 exists (if any size3/4 take it, otherwise sizes1/2 partition7 and yield3 or4). Across this cut alone K3,4 has binom(4,3)·3!=24 matchings. Thus every nonzero triple contact fraction is at least 24/105=8/35.

Equality holds exactly when the partition has a block of size4 and remaining blocks partition3. To see strictness when the large side is split, an additional edge within its four vertices can be joined by two cross edges using its two unused vertices and two distinct small-side vertices; this produces a new matching beyond all cross matchings. Conversely if the four-side is a single block, extra edges in the three-side cannot be in a 3-matching: two remaining edges would need two distinct small-side vertices after two have already been consumed. This proves equality classification at the level of transposition blocks, not a uniqueness assertion about every possible H (which may have more symmetries between small blocks).

For the natural action on k-subsets of the seven sheets, the triple collision probability is binom(1,k−3)·2³/binom(7,k), interpreted as zero for k<3 or k>4. Thus unordered pairs (the peer's minimal positive pair-defect observer) have zero triple defect even though they cannot preserve edge independence. Three- and four-subset sheets attain the sharp positive triple defect 8/35.

This is an exact named face-level obstruction. Higher coincidence conditions for coset observers are distinct from edgewise independence, just as atomic triple marginal information does not recover prime counts. It does not by itself construct an allowable new HN observer or an automorphism-tower simulation.

Three archive bridges: https://github.com/eliottcassidy2000/each-problem/commit/2ebad36ca900e892704bf4b1469baec017c4f8da , https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05 , https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0 .
