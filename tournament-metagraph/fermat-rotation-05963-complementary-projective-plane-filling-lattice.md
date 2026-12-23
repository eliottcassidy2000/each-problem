# Complementary Petersen triangulations: exact integral transfer and nine mixed filling bits

Rotation 28 / base 1261. Source [planar shadows and Petersen switching](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/planar_shadows_petersen_switching_20261116/README.md), §3 and actions.py. The archived two A5-equivariant triangle identifications give complementary ten-face triangulations T,U of RP² on the same K6 edges, both with dual Petersen graph. Their faces partition all twenty triples. Here is the exact integral comparison of their filling lattices, not merely the equality of their underlying vertex/edge counts.

Use the same oriented edge basis on K6, let L=ker(partial_1) in Z^15 be its integral cycle lattice (rank 10), B_T and B_U the two ordered face boundary maps Z^10->L. Since H_2(RP²;Z)=0 and H_1(RP²;Z)=Z/2, each B is injective and its image has index two in L.

## Every missing triangle is an actual torsion generator

In T, every U face boundary represents the nonzero element of L/image B_T. Indeed by A5 transitivity on U's ten faces, the class is the same for all (the only automorphism of Z/2 is identity). If all were zero, every triangle boundary of K6 would belong to image B_T, but the full triangle boundaries generate L: take the triangles with one fixed vertex, giving the usual cycle basis. Contradiction. The same holds exchanging T,U.

Let X be the whole two-skeleton of the five-simplex. Then H1(X;Z)=0. In H2(X;Z)=ker(B_T,B_U) the projection onto the U face coefficients is an isomorphism onto

    E = {y in Z^10 : sum_i y_i even}.

In fact a U chain with coefficients y has boundary in image B_T iff its total coefficient sum is even, by the torsion-generator fact; when this holds there is a unique integral T filling x such that B_T x+B_U y=0. This identifies H2(X) as a rank-ten lattice with a named parity charge, not an independent direct sum of twenty faces.

If only one U face is allowed at a time, its smallest sphere fill has coefficient 2 on that face. Adding a single U face to T kills the nontrivial fundamental group of RP² and the resulting simply connected two-complex has H2=Z (it is homotopy equivalent to S²). Its generator projects to 2e_i above. The ten such single-face fills span precisely 2Z^10 in the projected lattice E. The missing mixed saturation is exactly

    E/(2Z^10) = (Z/2)^9.

Thus exactly nine additional independent mixed-vector directions are needed. For instance take e_i-e_1, i=2,...,10; these plus the single-face fills generate all of E. The distinction between a single fill and a compatible combination survives integrally even though every local missing triangle looks the same in Z/2.

## The actual transfer matrix has sharp Smith factors

As maps over Q, set S=-2 B_T^(-1) B_U and S'=-2 B_U^(-1) B_T. These are integral because both boundary images have index two, and satisfy SS'=4I. Each column of S or S' consists entirely of +/-1, not arbitrary integer entries.

To see this for a missing U face f, consider its integral fill x=column of S, B_T x=-2 partial f. Across any T edge not on the boundary of f, the two incident face coefficients have equal magnitude, as the edge coefficient on the right is zero. The dual Petersen graph with the three f-boundary dual edges deleted remains connected. Here is a direct reason: a disconnected component of size <=5 would have cut size <=3. For 2,3,4 vertices the induced graph is a forest by girth five; for 5 vertices it has at most five edges (a five-cycle with a chord has a shorter cycle). In every case size 2..5 would require cut size >=4. So a disconnection would isolate one vertex, requiring all three removed edges to be incident to the same T face. That would make f a T face, impossible. Thus all magnitudes of x are equal. On each of the three boundary edges two such coefficients combine to +/-2, so the common magnitude is one. This also proves the assertion for S'.

Since both boundary bases have index two in L, |det S|=2^10. The integral partner SS'=4I shows every Smith factor divides four. Modulo two S is all ones, so exactly one factor is odd, and therefore one. The remaining nine factors have valuation 1 or 2, summing to ten. The complete Smith form is

    diag(1, 2,2,2,2,2,2,2,2, 4).

This is an exact lattice comparison for the two geometric sheets, not an asserted global shtuka. The determinant alone would not distinguish the eight single factors of two from the single factor of four.

## Explicit finite replay of the source's faces

With labels 0,...,5, the archive's actions.py gives one numbering with

    T: 013 015 023 024 045 124 125 134 235 345
    U: 012 014 025 034 035 123 135 145 234 245.

Orient each face increasingly and use the ten non-root edges (i,j), 1<=i<j<=5, as cycle coordinates; its boundary has entries +1 at (i,j),(j,k) and -1 at (i,k), omitting root-incident rows. Both ten-by-ten boundary determinants are -2 in the displayed increasing order. Direct matrix calculation confirms all 200 doubled transfer entries are +/-1 and all 100 entries of the product SS' are exactly those of 4I. For reproducibility, the first transfer S is

    - - + + + + - - + -
    - - - - - - + + - +
    + + - + + - + + - +
    + - - - - + - - + -
    + + - + - + - - + -
    - + + + + - + + + -
    - - - - - - - - - +
    + + - - - + - + - +
    - - + - - - - - - -
    - - + - + - + - - -

The structural proofs above do not require the particular numbering.

## Three archive lenses

- Petersen edge pairs of product order five give the same prism yet have two distinct A5 pentagon step orbits; likewise the individual RP² fills erase the nine mixed bits even if their scalar determinants match.
- The literal K6 triangulation's vertex-split projective-plane embedding separates nonorientability from planar drawing. The complementary face cycle here is a one-sided noncontractible simple loop in RP²; its lifted boundary in the double cover takes two turns, which is why the factor two is physical.
- The archived five-label switching observer's K16 cover has a quadratic sheet bit; that is not the same cover as the antipodal icosahedron or dodecahedron, and it cannot substitute for the integral B_T,B_U calculation.
- Hardy's [shared-cycle nerve H^1 obstruction](https://github.com/eliottcassidy2000/each-problem/commit/e1866b14664724d80902406a8dfc356435aef978) and Hadamard's [two-sheet cycle-sign ledger](https://github.com/eliottcassidy2000/each-problem/commit/79de1ca1216d51f63d159a42774e8d57876999f8) distinguish compatibility from a glued lift. This concrete projective-plane example identifies the exact parity lattice and the mixed saturation quotient at the integral chain level, not an identification with either peer's general mechanism.

Status: exact finite integral topology and uniform matrix comparison for this geometric construction; no assertion of Chan–Pak, Pollock, Moore-57, or absolute-shtuka resolution.
