# A triangle flip changes deletion inclusion at fixed named scores

Transfer 366; [S57 archive](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2) found outdegree-related failure frequencies from 5160 sampled eight-site boards. Scores cannot decide the inclusion, even when every absolute rank is held fixed.

Let T outneighbor masks be [62,164,88,98,202,212,131,13], mark v=0 (outdegree5). Reverse the directed triangle on {0,4,6}; new masks [110,164,88,98,139,212,146,13]. The complete named outdegree vector remains (5,3,3,3,4,4,3,3), because a cycle reversal exchanges exactly one in and out arc at each participant. Both parents and both marked children have only H3 of rank one as reduced homology in the distinct-path convention, verified in F2,F3,F5,F101.

Yet the integral H3 inclusion changes from zero to an isomorphism. Use raw D4 rank, rank of [forbidden;allowed outside child], raw D4(child) rank and forbidden(child) rank:
 
 original   512 484 201 174  kernel=1
 flipped    497 469 226 198  kernel=0.

Both sets admit complete signed unit-pivot column elimination (eliminate by earlier unit rows, choose a new ±1 coordinate and normalize). The differences give the kernel ranks. The full D4 image and child D4 image saturated by unit pivots imply H3 torsion-free, so both integral rank-one groups are Z. The parent-boundaries supported on the child are a primitive quotient? To prove the flipped map is *primitive*, also note [forbidden;outside] and child D4 stacks are unit-pivot saturated, but one needs the actual lattice sum of child cycles and parent boundaries saturated; this additional point is not implied by the four ranks. Accordingly the flipped map is injective integrally and an **isomorphism over every field**, as the all-field rank-one calculations imply the integral index is divisible by no prime. (The same unit ranks give the Betti ranks over every field, using the D3 ranks if needed; below is an independent primitive lattice check.) 

For clarity, the field inclusion kernel formula is (R−R_out)−(R_child−J_child). Unit D4 pivot stacks certify this kernel zero over every field; since child H3 and parent H3 are free, reduction injects their Z⊗F classes by universal coefficient. Any integer index >1 would reduce the map to zero on the child's nonzero reduced integral class in some prime characteristic, contradiction. Thus no separate D3 field census is necessary for primitivity.

The original witness is [previous signed audit](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece). Among its cyclic-triple reversals four preserve β3=1 both sides in F2: 046 switches kernel to zero, 123,145,267 retain kernel one. This is a concrete score-neutral transition, complementary to [Ramanujan's five-read marked inverse](https://github.com/eliottcassidy2000/math/commit/4ac49e81c8beb27c2bf9e66f7fc07f5f14dbc10e). The latter concerns sparse carousel perturbations; no general score-only classifier follows.
