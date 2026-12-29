# S51k: the cleared harmonic deletion readout has an exact Smith defect in the two-fiber family

The [archived S51k](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) tested real pairing with zero-extended harmonic deletion cocycles and found rank equal to the number of bad vertices, not a fixed three-dimensional kernel. Restricting the edge coordinates of a parent cycle is not necessarily a cycle on the card, so this is a pairing with a named harmonic covector, not a natural restriction on path homology. The [all-order harmonic independence proof](https://github.com/eliottcassidy2000/each-problem/commit/05a7dbe5e4d2a6a098ce1af17ba3ace4b1c9a08a) supplies real surjectivity. The [integral root-gauge unit minors](https://github.com/eliottcassidy2000/each-problem/commit/bc81529fa23b93a44992e0b9f2a3b9fb90089) are yet another readout.

Here is the exact Smith law for the same harmonic read, using the primitive card normalization and uniformly clearing its denominator n−1. It is a **fixed-parent** pairing, unlike the universal lattice across relabelings.

## Theorem
In the [mask41 two-fiber family](https://github.com/eliottcassidy2000/each-problem/commit/05fe1a4b722759cf932422014486f0d9e63d3beb), replace good vertices 0,3 by transitive fibers of sizes p,q≥1, leaving the three bad vertices 1,2,4 singleton. Let n=p+q+3 and m=n−1. Pair the parent integral graph cycle lattice with the three primitive harmonic card cocycles multiplied by m and zero-extended. The Smith factors of this integer map to Z³ are
    1,1,1  if p and q are both odd,
    1,1,2  otherwise.
In all cases its kernel has rank (n−1)(n−2)/2−3. The index-two defect is genuinely caused by the normalized harmonic projection, not by failure of real or root-gauge integral recovery.

## Proof
Write A for the p-fiber, C for the q-fiber, u=1,v=2,w=4. Root at a fixed element r∈A. The cyclic modules of the three positive deletion cards, in orientation order, are:
    omit u: A,w,{v,C}, sizes p,1,q+1;
    omit v: A,{u,w},C, sizes p,2,q;
    omit w: {A,v},u,C, sizes p+1,1,q.
For a cyclic three-module board of sizes a,b,c, the primitive cleared harmonic vector is constant on the cyclic interfaces, with value c on A→B, a on B→C, b on C→A and zero inside modules. This follows either by projecting the single-interface indicator or by direct divergence-zero and unit cycle evaluation after dividing by a+b+c. Thus all evaluations on the parent star-rooted triangle basis [r,i,j] reduce to six columns (rows ordered by omitted u,v,w):
    uv : (1,q,0)
    uC : (1,m,m)
    uw : (−(q+1),0,q)
    vC : (0,2,0)
    vw : (−m,−q,0)
    Cw : (−m,−m,−1).
The other columns, including all that use another member of A and all repeated C-type pairs, are zero; each displayed column occurs since p,q≥1. Orientations may be reversed simultaneously columnwise, which does not change the Smith factors.

The first and last displayed columns contain a unit 2×2 minor in rows one and three, so the initial Smith factors are 1,1. They generate a saturated rank-two sublattice with quotient Z, whose primitive projection is
    ℓ(x,y,z)=y−q x+m(q−1)z.
Apply this quotient to the other four columns. The results are respectively
    m−q+m²(q−1),
    q(q+1)+mq(q−1),
    2,
    q(m−1).
Their gcd is at most 2, and the first and last are odd exactly when q is odd and m is even; the second and third always even. Since m=p+q+2, the odd case holds precisely when p,q are both odd. This proves the theorem including primitivity and the exact integral index.

## Relation to the archived claim
The real map in S51k succeeds for each such board, and the general all-order harmonic independence theorem covers every parent H1-zero board. The integral cleared version is not universally onto, already failing at (p,q)=(2,1), order6. It must not be confused with [the universal all-board lift span](https://github.com/eliottcassidy2000/each-problem/commit/782f1faef05066a8d0e6b03c63864faf6ca543ea) or [the two universal residual lattices](https://github.com/eliottcassidy2000/each-problem/commit/ccfd00447580860c2d4fb03ff39a43db03545611). In the fixed family the Smith bit is controlled by the parity of two actual fiber sizes, not merely n. No higher H3 restriction sequence is inferred. It would be useful to classify the cleared pairing cokernel in prime triple-bad boards, where the fiber argument no longer applies.
