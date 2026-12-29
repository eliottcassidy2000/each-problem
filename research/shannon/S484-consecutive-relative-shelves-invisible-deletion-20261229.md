# S484: exact consecutive relative shelves despite one-dimensional absolute homology

Source [S54](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753) proposed HYP-395 (relative acyclicity whenever both H3 ranks are 1) and HYP-396. Its argument also incorrectly passes from H4rel=0 to H3rel=0; exactness alone does not imply the second. The following is a literal counterexample and all-order relative amplification, in the archived distinct-vertex path convention.

Take the [previous eight-vertex witness](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece) T masks [62,164,88,98,202,212,131,13], delete label0 to B. Independently replayed ALL degrees via raw allowed counts A, full boundary D, forbidden rows F, and joint forbidden/outside rows N. Every rank was obtained by signed unit pivots and zero residual. Parent p=0…7:
 A=(8,28,94,260,582,974,1088,601)
 D=(1,7,49,188,512,931,1076,601)
 F=(0,0,28,143,441,861,1033,589)
 N=(0,1,34,164,484,913,1073,601).
Child p=0…6:
 A=(7,21,59,131,219,243,133)
 D=(1,6,35,103,201,240,133)
 F=(0,0,20,79,174,222,130).
These use augmented degree zero. By A_p−D_p−D_(p+1)+F_(p+1), *both* have reduced H3=Z, all other reduced groups zero over every characteristic and integrally. Inclusion kernel rank is (512−484)−(201−174)=1 and therefore the H3 map is zero. The exact relative groups are H3(T,B)=Z, H4(T,B)=Z, all others zero. The parent and child each obey absolute consecutive seesaw while the relative pair has two consecutive nonzero degrees. The archived relative acyclicity is false even when the two absolute groups have rank one and no other nonzero degrees.

For replay enumerate distinct allowed paths, use each signed deletion to index the raw boundary column; build the forbidden and outside row stacks and incrementally eliminate any unit pivot. The previous witness file includes the k=3/4 code, now executed at k=0…7 with augmentation in degree zero. Unit pivots for all F ensure base change and all homology ranks are safe.

## Relative tensor consequence
The [S482 ordinal-join splitting](https://github.com/eliottcassidy2000/each-problem/commit/6c6619fa41e3ab94629525edee06a0ba4d584c2a) factors augmented allowed-boundary chains. Join r copies of T and s copies of Paley7; in a chosen T block delete vertex0. Both parent and child have a single nonzero reduced group Z^(6^s) at d=4r+5s−1. Their inclusion map is zero because its tensor has a zero factor. Therefore the relative pair has exactly two consecutive nonzero homology groups, H_d^rel=H_(d+1)^rel=Z^(6^s), with connecting map from H_(d+1)^rel to the child an integral isomorphism and parent→H_d^rel also an isomorphism. For r=1,s even, d is odd; these consecutive relative shelves alternate in parity but their ranks agree. This sharpens the [peer's invisible-deletion count](https://github.com/eliottcassidy2000/each-problem/commit/4a7196829164f368bc062613eba6988047796b33) by calculating the whole relative pair, not just the inclusion image. No claim of unbounded H3 itself or regular GLMY implication.

Three archive lenses [S54 relative acyclicity](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753), [seen boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [relative source zero](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9). The [peer higher TT shelf law](https://github.com/eliottcassidy2000/each-problem/commit/482a18875c557c7967bc8b592f51c64224719c64) retains named live-block membership; here a single invisible factor kills an entire tensor image.
