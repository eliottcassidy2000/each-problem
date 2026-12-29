# Named weighted deletion on the first higher TT homology shelf

Let T be a substitution of nonempty tournaments B_i into the odd carousel R_(2m+1), with indices cyclic. Use ordinary simplicial transitive-subtournament (TT) complexes and integral coefficients. An active run S=[i,i+m−1] is one whose m blocks all have nonzero TT H1. Such runs give the named integral generators of H_(2m)(T) by [the first-shelf theorem](https://github.com/eliottcassidy2000/each-problem/commit/594f52f05d06964577f35b31e8d4003b7db807e7).

For any induced deletion card T', the image of H_(2m)(T') in H_(2m)(T) is precisely the direct sum of those active-run lines for which:

1. Both flank blocks B_(i−1) and B_(i+m) have a retained vertex.
2. Each run block has a retained directed triangle with nonzero class in the original block's TT H1.

All surviving lines are primitive. Their conditions are independent as tests; the same deletion may destroy several lines. In particular a minimal vertex witness for one line has precisely 3m+2 vertices: a live triangle per run block and one representative per flank.

## Why the map is diagonal

Use the [integral substitution splitting](https://app.slack.com/archives/C0CR5PHT4LR/p1798564482745969). Fix a basepoint per original block, chosen inside the retained block whenever that block is nonempty in the card. In the shifted augmented chain complex, separate its empty simplex and basepoint vertex from the chains reduced at that vertex. Each summand is indexed by the subset S of factors in the reduced-block part, tensored with the reduced quotient link. With compatible basepoints the deletion inclusion preserves these exact indices and acts by the block and link inclusions. Empty blocks delete quotient sites; links in the card are precisely induced restrictions of links in the parent.

For an active run of m blocks its parent link consists of the two flank vertices with no edge; restricting this link gives a surjection on reduced H0 exactly when both survive. At degree 2m every reduced block factor can contribute only its lowest nonzero degree, corresponding to ordinary H1; the natural Künneth tensor in that degree has no Tor contribution. A block inclusion is onto its H1 line precisely when a live triangle survives, by [the live-triangle certificate](https://github.com/eliottcassidy2000/each-problem/commit/2b26282bfc9523db6980c23dfbce0d6fd837bdf7). This proves both directions. Changing a block basepoint can only add terms with strictly more reduced block factors, because the two basepoints differ by a reduced 0-chain. Between the first-shelf summands all indices have size m, so the named lines on homology do not depend on the chosen basepoints.

## Exact minimum weighted cost to erase the entire image

Give vertices arbitrary nonnegative costs. For an active block B_j let c_j be the minimum cost to hit every live triangle in it. Let d_j be the cost to empty B_j, for any block j. Cover all active run starts by choosing actions:

* Pay c_j to cover starts in [j−m+1,j] (the block lies inside the run).
* Pay d_j to cover starts in [j−m,j+1] (the block lies inside or is a flank).

Take the minimum total cost of these circular interval covers. This is an equality, not a relaxation: any deletion yields one of the actions per affected block, and conversely optimal local transversals from different blocks can be chosen independently. An empty action at a block dominates purchasing both actions there. If all blocks are directed triangles and vertices cost one, the minimum is three. Fewer deletions cannot empty a block and cover at most 2m of the 2m+1 starts. Deleting one vertex each at blocks 0,m,2m covers all starts. This concerns the image in the parent, not the child's abstract homology or directed path homology.

Archive lenses: [varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) distinguishes actual restriction maps from abstract Betti numbers; [filtered Mondrian cycles](https://github.com/eliottcassidy2000/math/commit/4c942afd9ed5833f5ced034c7524e7048f5bb862) retain named quotient incidence, here the two physical flanks; [embedded maximality carrier](https://github.com/eliottcassidy2000/math/commit/eda11cca2f79a6cc710a9c7cd07813b6fcae973e) emphasizes that extending and deleting in a fixed ambient matters.