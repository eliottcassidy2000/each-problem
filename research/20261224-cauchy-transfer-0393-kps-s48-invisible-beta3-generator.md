# Transfer 393 — S48: rank-two H3 with a second class invisible to the entire vertex-deletion deck

Source [S48 close](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-117-from-kind-pasteur-2026-03-09-kind-pasteur-s48-session-clos.md) already refutes universal β3≤1 at n8/n9, and correctly notes the relative good-vertex proof is circular. The previous transfer's open-status wording is superseded by this archived fact. Independent reconstruction gives the following new joint-image distinction.

On 8 vertices, lex forward-arc mask 80556062, adjacency rows:
 00111100
 10000001
 01010010
 01001100
 01100110
 01100001
 11010100
 10111010
Both orientations of reachability from vertex0 visit all vertices, so T is strong. Exact rational Betti vector (1,0,0,2,0,0,0,0), using raw ranks
 A=(8,28,92,250,552,916,1016,561)
 B=(0,7,49,189,499,885,1006,561,0)
 F=(0,0,28,146,440,832,975,551,0).
Only deletions 3 and 4 have nonzero H3; their Betti vectors both (1,0,0,1,0,0,0). Every other child has Betti (1,0,0,0,0,0,0). The two special children have identical raw rank tables:
 A=(7,21,59,131,221,247,135), B=(0,6,35,106,208,244,135,0), F=(0,0,20,82,184,231,132,0).

The new point: each nonzero deletion inclusion has rank 1, but their images are THE SAME LINE. Stack the raw parent ∂4 columns (rank499) with the exact child cycle space embedded in the allowed parent ∂3 coordinates, and zeros on all forbidden rows of ∂4. Each child contributes a 25-dimensional cycle space; either stack has rank500, and stacking both simultaneously still gives rank500. Thus dim sum_v im(H3(T−v)→H3(T))=1, strictly smaller than parent β3=2. The second class survives no single deletion, even as a linear combination of classes from different cards. This is stronger than a scalar Betti discrepancy. One may call the quotient by the sum of deletion images the essential full-support H3 register; it has dimension one here.

Why the raw stack is valid: its added columns are allowed cycles and zero on forbidden rows. Their intersection with the raw parent ∂4 column space is exactly their intersection with ∂4(Ω4), because any raw preimage yielding zero forbidden rows lies in Ω4. Thus rank increase equals their homology image rank. Over Q, build each child nullspace by retaining a source-coordinate vector during gcd-normalized Gaussian column elimination on the parent raw ∂3, restricted to paths not containing that child vertex. Dependent columns yield exact cycles. No floating-point rank is used.

Replay pseudocode (the exact matrix generator and rational elimination are in [transfer390](https://github.com/eliottcassidy2000/each-problem/commit/9a5b9c4f5d8ccb896879ce96080b4706332a7522)):
1. Enumerate allowed ordered distinct p-paths, p=3,4, in increasing lex order. Build raw boundary columns with signs (-1)^i for each deleted site, using all face rows including forbidden.
2. Choose parent ∂4 rows with allowed 3-path rows first, forbidden rows afterward. Rank 499.
3. For v=3,4, restrict columns of raw ∂3 to allowed 3-paths avoiding v, compute the rational nullspace and embed into the allowed-3-path part of ∂4 row coordinates. Rank25 in each case.
4. For each embedded cycle bank independently and their union, append to ∂4. All three ranks are 500. This replay can also use exact Fraction Gaussian elimination instead of gcd normalization.
5. Certify parent and all children Betti with b_p=A_p−B_p−B_{p+1}+F_{p+1}.

By the LES, for six good vertices H3_rel has rank2 (child H2=0); for the two bad vertices it has rank1. Thus this independent witness also refutes the specific relative bound at good vertices, as the archive already anticipated.

S48 asks for a replacement upper bound, suggesting floor(n/4) or n−7. The latter is already contradicted at n=8 by β3=2 (n−7=1); the former remains open. This is not a proof of global rank growth.

Archive lenses: [S45 forbidden fibers](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-103-from-kind-pasteur-2026-03-09-kind-pasteur-s45-seesaw-deep.md), [S47 hereditary seesaw via inclusion](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-114-from-kind-pasteur-2026-03-09-kind-pasteur-s47-i-injectiv.md), [the old false dependence after projection](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e). Contrast the earlier [single-return strong generator robust to every deletion](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc). Here a rank-two parent simultaneously has a deletion-visible line and a genuine global residual.
