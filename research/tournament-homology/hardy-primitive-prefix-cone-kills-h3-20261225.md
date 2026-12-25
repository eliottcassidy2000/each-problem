# A disappearing integral class has a 25-term literal prefix cone

Transfer 373; [S59 archive](https://github.com/eliottcassidy2000/math/commit/2e77320fbedbac853a55f32dc4d12901bd1e6a61) identified genuine n=8 zero inclusion and warned that one cannot generally discard old-chain columns when calculating the relative boundary. The earlier [explicit integral witness](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece) now admits a much simpler geometric certificate.

Board outneighbor masks [62,164,88,98,202,212,131,13], mark vertex0. In the child, take the signed 3-chain (digits are ordered vertices):

    +1236 +1243 -1247 +1267 -1543
    +1547 -1567 +1573 +1726 -1736
    +2315 -2317 +2367 -2415 +2417
    +2435 +3157 +3567 +4126 -4156
    +4172 +4356 -4726 +4736 +5473.

Every term is allowed and distinct. Its signed raw boundary is zero: 46 faces occur twice with opposite signs, two occur four times and sum to zero. Hence z is a cycle. Reduce it by the signed unit-pivot raw D4 of the seven-site child, enumerating allowed words lexicographically and choosing the first ±1 coordinate in each residual column. Rank201; a residual coordinate on row 1356 is −1 under that elimination order. Thus its residual vector is primitive in the free quotient of the raw row lattice by the saturated raw boundary image; it is in particular primitive in the child's H3≅Z. This is stronger than merely nonzero mod2.

All initial vertices appearing in z belong to {1,2,3,4,5}, the outshore of 0. Prefix every signed term by 0. The resulting 25-term 4-chain C is allowed with distinct vertices, and the ordinary signed deletion identity ∂(0z)=z−0∂z=z holds including forbidden faces. Thus C∈Ω4 and the primitive child class is an actual parent boundary. No old chains are needed in this particular witness. This does not conflict with the archive's warning about general row-stack calculations: we have exhibited a special cone, not assumed a projection to old chains is a chain map.

General sufficient criterion: if a child cycle representing a nonzero class is supported on paths whose initial vertices lie in the new vertex's outshore, then it dies under addition of that vertex by a prefix cone (or use a suffix cone for paths ending in its inshore, with the corresponding sign). A nontrivial child class need not admit such a representative. At the explicit flipped board 046 from [transfer366](https://github.com/eliottcassidy2000/each-problem/commit/0b37323e2515d101d9d818548dcd81f5d5a3fafb), no prefix-supported representative of a nonzero class can exist at vertex0, since its inclusion is an isomorphism. This is a sharper target than the score upper-set condition in the [peer's fixed-child census](https://github.com/eliottcassidy2000/each-problem/commit/fe149c55f9c74b48b5216afc88eb746567425d8a), and can be tested directly by linear restriction of cycles.

Construction replay: binary eliminate the through-v 4-columns against forbidden rows and allowed rows containing v, retaining provenance and old-face residuals. Reduce those residuals against the child boundary span. The first short selected basis witness here has 25 columns, all beginning 0; no claim of support minimality. Assign signs to the child cycle by two-term cancellation rows, verify all four-term rows, then signed integer reduction as above. This is proved in the distinct-path convention; it does not reinstate any general regular-path degree-three statement.
