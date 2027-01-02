# Filled odd-graph hexagons: integral deck module and exact RP2 wedge type

Credit [Euler's filled-hexagon topology](https://app.slack.com/archives/C0CR5PHT4LR/p1798864196651729), extending the [local Hodge rigidity](https://github.com/eliottcassidy2000/each-problem/commit/5938e3ea33bfdec230222e641c971e8532ad3473). Let X_r be KG(2r+1,r), r>=2, with one disk attached to every named hexagon. Its bipartite middle-level double cover Y is simply connected after filling the lifts: compress every two-step inclusion to a Johnson edge, use the triangular 2-faces of the hypersimplex to contract loops, and lift intersection-type triangles to hexagon disks and union-type triangles to backtracking loops. Thus pi1 X_r=C2, Y is the universal cover.

Put V=binom(2r+1,r), E=(r+1)V/2 and h=binom(2r+1,r-1)*binom(r+2,3)/2. The count of h follows from the common (r-1)-subset and the three varying labels at the bottom of the lifted hexagons, with exactly two lifts of each downstairs hexagon. Write chi=V-E+h.

**The stronger integral and homotopy conclusion:**
    H_2(Y; Z) = Z_- direct sum Z[C2]^(chi-1)
as an integral deck lattice, and
    X_r is homotopy equivalent to RP^2 wedge (chi-1) S^2.
Here Z_- is the one-dimensional sign lattice. This is not just a rational eigenspace computation. At r=2 this gives RP2 wedge four spheres, and at r=3 RP2 wedge 69 spheres. It concerns this disk-filled graph, not a physical HN carrier.

## Integral involution classification

Let R=Z[C2], tau the deck involution. Any Z-free finite-rank R-lattice L splits as a direct sum of trivial lines, sign lines and regular blocks. For completeness, put L_+=ker(tau-1), L_-=ker(tau+1). The quotient L/(L_+ + L_-) is killed by2; its images via x+tau x, x-tau x inject in L_+/2L_+ and L_-/2L_-. Thus the quotient is the graph of an isomorphism between corresponding subspaces. Choose integral bases of each sign lattice lifting compatible bases of the two F2 subspaces (GL over Z surjects onto GL over F2). Each matched pair u,v gives an integral basis (u+v)/2,(u-v)/2 swapped by tau. The remaining unmatched eigenvectors give trivial and sign lines. This proves the asserted decomposition.

Let a,b,c be the counts of trivial, sign and regular blocks in M=H_2(Y;Z). Tate H^0(C2,M)=M^tau/(1+tau)M is (Z/2)^a; Tate H^(-1)=ker(1+tau)/(1-tau)M is (Z/2)^b. Because Y is simply connected and two-dimensional, its augmented chain sequence is exact:
    0 -> M -> C2(Y) -> C1(Y) -> C0(Y) -> Z -> 0,
with each cellular chain module free over R. Tate cohomology of a free module vanishes, so natural dimension shifting through the three short exact sequences gives
    Tate H^j(C2,M) = Tate H^(j-3)(C2,Z).
For trivial Z the even degrees give Z/2 and odd degrees zero. Hence a=0, b=1. Since Y is connected simply connected and chi(Y)=2chi, M has rank 2chi-1, so c=chi-1. This gives the exact integral lattice and explains why the rational + and - eigenspaces are not independent integral summands.

## The homotopy wedge, not just the lattice

Choose a loop in X representing the nontrivial element of pi1 and a nullhomotopy of its square. This extends the loop to a map f:RP2 -> X inducing the identification of pi1. On the universal covers it induces a deck-linear map Z_- = H_2(S2;Z) -> M. The naturality of the preceding augmented-chain dimension shifting (compare the cellular chains of the RP2 cover) says the image of the sign generator is nonzero in Tate H^(-1), i.e. its coefficient on the distinguished Z_- summand is odd.

Changing the chosen filling disk by any class z in pi2(X)=H_2(Y;Z) changes this image by (1-tau)z: the two lifted 2-cells of the RP2 cover occur with opposite signs in the generator. On the sign summand this change is an arbitrary even multiple, and on each regular summand it is an arbitrary antisymmetric vector. The image therefore can be made exactly the chosen integral sign generator. Add chi-1 based sphere maps into X representing one generator of each regular summand using the universal-cover Hurewicz isomorphism. Together they define
    RP2 wedge (chi-1) S2 -> X.
Its pi1 map is an isomorphism and the lifted map on H2 of simply connected covers is the integral module isomorphism above. Both covers are simply connected 2-complexes, so the lifted map is a homology equivalence in all degrees and a homotopy equivalence by Whitehead; thus the map downstairs is a homotopy equivalence as well. No cancellation of CW cells or elementary simple-homotopy equivalence is asserted.

This is a topological realization of the sole deck sign class and the paired free modes. In particular the only integral obstruction to splitting all + and - modes is the chi-1 regular gluing blocks, each an index-two seam. No conclusion about the Moore existence problem or the planar coloring conjecture is drawn.
