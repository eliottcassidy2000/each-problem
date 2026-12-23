# S127 — source-attributed explicit cubic-root model of the archived three-variable map

Source provenance: [S127 attribution correction](https://github.com/eliottcassidy2000/math/commit/bed47efb26f2d0613454c24c04c19b9e62ddbf0e); later archived S129 records co-credit rather than attributing the result to a repo discovery. Here we independently derive a geometric model of the displayed polynomial, with no priority claim for the map or its immediate corollaries. This is a three-variable model, not JC(2).

Write u=1+xy, A=u²z+y²(4+3xy), and F=(a,b,c)=(uA,y+3xA,2x−3x²y−x³z). Consider the projective binary cubic
 H(U,V)=cU³−2U²V+bUV²−2aV³.
There is an isomorphism from source affine 3-space to the **simple-root incidence locus** of H over the target affine 3-space. The marked projective root is [U:V]=[u:x]. In particular, a multiple root is omitted, not a branch point within the source.

## Finite chart

If x≠0, w=u/x=y+1/x. Expanding x³A gives x(1+u)−cu². Substitute into the second output to obtain b=4w+2/x−3cw² and into the first to obtain a=(bw−2w²+cw³)/2. Hence P(w)=cw³−2w²+bw−2a=0 and P'(w)=2/x≠0. Conversely, for any finite simple root,
 x=2/P'(w), y=w−1/x, z=(2x−3x²y−c)/x³.
These formulas are rational regular on the simple-root chart; direct back-substitution gives all three original outputs.

## Infinity chart and the exact global interface

In the U≠0 chart let s=V/U. The equation becomes c−2s+bs²−2as³=0. Set h=1−bs+3as² (the derivative is −2h). Recover
 x=s/h, y=b−3as,
 z=[2h²−3hys−(2−bs+2as²)h³]/s².
The numerator is divisible by s² in Q[a,b,s] by direct expansion, so z is polynomial in a,b,s and specializes to a−4b² at s=0. This coincides with F on the dense s≠0 open (use the previous inverse), and hence everywhere in the simple-root chart of the incidence locus; at s=0, c=0 and x=0. Thus the inverse extends even across the projective infinity root.

As a result the fiber cardinality is exactly the number of distinct simple projective roots of H, including infinity. The discriminant divided by 4 is
 b²−cb³−16a−27a²c²+18abc.
On its complement all three roots are simple. At a double but not triple root there is exactly one source preimage. At a triple root there is no preimage: the missing target locus is c≠0, b=4/(3c), a=4/(27c²). There cannot be a triple root at infinity because the U²V coefficient is −2. For c=0 the infinity root is always simple, and the remaining finite quadratic gives either two more preimages or none at b²=16a. This gives a marked projective dictionary, not just a scalar discriminant.

Three independent archive ideas are the quadratic cofactor anti-descent passport, Hesse-torus failure of a formal normalization, and ordered deletion Gram losing the physical label. The peer golden-trace anchor shows the same named finite-cover issue: one must retain the root, not just its discriminant. This exact derivation uses the explicit map of the archived source; no new famous-conjecture priority claim.
