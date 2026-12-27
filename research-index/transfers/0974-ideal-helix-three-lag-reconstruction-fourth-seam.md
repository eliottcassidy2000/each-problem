# Transfer 974 — ideal helix geometry: three lags identify the screw, the fourth glues chirality

Source: [Kind-Pasteur March 21 S18y: Protein Folding and the Tower](https://github.com/eliottcassidy2000/math/commit/873b09dc259a074a8dc971a696f6a45fe26bc735), raw 711, index 710.

The archive's i+4 bonding and 3.6-residue idealization are useful independent parameters, not proof of quaternion multiplication. The [original Pauling–Corey–Branson paper](https://authors.library.caltech.edu/records/v4zz4-cqd29) analyzes helical geometry; the [EMBL-EBI alpha-helix reference](https://www.ebi.ac.uk/training/online/courses/foundations-protein-structure/principles-of-protein-folding-and-architecture/secondary-structure-%CE%B1-helices-and-%CE%B2-sheets/%CE%B1-helix/) describes the standard rounded 3.6, 1.5 Å and i+4 values. The [AlphaFold2 primary paper](https://www.nature.com/articles/s41586-021-03819-2) motivates triangle updates by geometric consistency, not an asserted Cayley–Dickson head. Here the mathematical object is a uniform ideal screw and its sparse distance observer; no biological performance or misfolding prediction.

## Three squared lags reconstruct an ideal screw

Let p_j=(r cos(j theta),r sin(j theta),h j), r,h>0, 0<|theta|<pi. Put D_k=|p_k-p_0|², c=cos theta, A=h², B=2r². Then

    D_k = A k² + B(1-cos(k theta)).
    Z = D_2-4 D_1 = -2B(1-c)² <0.
    Q = D_3-9 D_1 = -4B(1-c)²(c+2).
    c = Q/(2Z)-2,
    B = -Z/[2(1-c)²], A=D_1-B(1-c).

These formulas follow from double- and triple-angle identities. They characterize exactly whether three positive squared lags admit this nondegenerate ideal screw: Z<0, recovered -1<c<1, A>0. This determines |theta|, radius and axial rise, hence every lag under the ideal-screw assumption. The sign of theta is not determined by ANY pairwise distance. Two independent lags do not generically determine the three continuous parameters: with c varied in a neighborhood, Z fixes B and D_1 fixes A; strict positivity is open. Thus three lags are locally minimal among these initial lags.

For the ideal 18/5 residue-per-turn choice, theta=5pi/9, so 8c³-6c-1=0 and c lies in (-1/5,-1/10). Equivalently q=Q/Z satisfies (q-4)³-3(q-4)-1=0 with q in (18/5,19/5). The cubic alone admits two other angles (20° and 140°); the interval identifies the intended one. This is an exact test of a mathematical idealization, not a universal physical law. Angular coordinates recur at 18 sites, but the spatial displacement is 18h, not zero.

The oriented determinant of the tetrahedron of four consecutive points is

    V = det(p_1-p_0,p_2-p_0,p_3-p_0)
      = 4 h r² (1-c)² sin theta.

Indeed the consecutive horizontal increments, of squared length 2r²(1-c), rotate by theta and each vertical increment is h; elementary determinant expansion gives the expression. Thus one oriented four-site read recovers the missing chirality if the screw model is trusted.

## Without trusting the global screw, there are exponentially many local realizations

Fix n>=4 labeled sites and enforce all distances D_1,D_2,D_3 between sites separated by lags 1,2,3, using a nondegenerate ideal screw's constants. The first three sites form a noncollinear triangle, fixed up to a unique orientation-preserving isometry. At each next site the three distances to the preceding triple prescribe exactly two points reflected across that triple's plane. They exist and are distinct because the same nondegenerate tetrahedral geometry recurs at every step. Choosing either does not constrain the next step: the next three-point face has the same given distances. Therefore there are exactly 2^(n-3) labeled realizations modulo proper rigid motions, and 2^(n-4) modulo all rigid motions. These are realizations of the sparse distance constraints; nonlocal collisions and chemical exclusions have not been imposed. The chirality bits are the signs of the n-3 consecutive tetrahedral determinants.

So a local model that reads every triangle and even every complete consecutive four-site distance block cannot recover the global screw. The archive's hidden fourth coordinate is literally a reflection bit here.

## Fifth site, fourth lag: exact two-tetrahedron seam

Glue tetrahedra (i,i+1,i+2,i+3) and (i+1,i+2,i+3,i+4) along their common triangle. Let N be that oriented triangle's cross-product vector and V the common determinant magnitude from above. Each opposite vertex has height u=|V|/||N|| from the shared plane. The possible squared distances between opposite vertices differ by

    Delta = 4u² = 4 V²/||N||² >0.

This follows by splitting the opposite-vertex difference into its tangential and normal components. The tangential difference does not change under either reflection. Equal signs of the two *consecutive ordered* tetrahedron determinants put the opposite vertices on opposite sides of the common face (the earlier vertex has reversed orientation in the face-first order); their squared normal difference is (2u)². Unequal signs put them on the same side, normal difference zero. The ideal screw has constant determinant sign and consequently gives the larger squared lag4.

Thus each named lag4 contact reads precisely the XOR of adjacent chirality bits. With e of the n-4 distinct seam contacts enforced at their ideal value, the sign path has n-3 vertices and e edges: exactly 2^(n-3-e) proper-isometry classes (2^(n-4-e) modulo reflection). All n-4 reads are necessary and sufficient *within this bank* to recover the screw up to global reflection; one signed tetrahedral determinant fixes the final global bit. An omitted seam permits reflecting the entire tail at that face and changes no other marked seam. More generally either choice of the two lag4 distances specifies the corresponding signed-path parity, with the same number of solutions. For trusted D1..D3, perturbing a lag4 measured squared distance by strictly less than Delta/2 cannot change its decoded bit. This is a local noise margin, not a global error bound when the first three lags are themselves uncertain.

As a separate combinatorial correction, orienting an undirected contact graph from earlier to later sequence position gives a DAG. Its Hamilton paths have count either zero or one, determined by whether every consecutive pair is linked. It does not represent the multiplicity of general folding pathways. In an ideal graph with links of lag1 and lag4, paths from 0 to j instead count compositions into 1 and 4, with recurrence f_j=f_(j-1)+f_(j-4), f_0=1 and negative indices zero. The integer 4 in this recurrence is independent of angular period18.

## Replay and connections

Numerical independent controls: 225 screws with radii .5,1,2,2.3,5, axial rises .25,.5,1,1.5,3 and angles 20,40,60,80,100,120,140,160,170 degrees. Recover c, compute determinant directly, reflect the fifth site across the middle face and compare squared-distance gap; worst absolute numerical discrepancy 3.30e-12. All stated identities and counts are proved above, not inferred from floating point.

- [Gauss's four-site rainbow chirality bank](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/research/gauss-rainbow-chirality-four-site-sharp-asymptotic-constant.md) assumes the Gram is trusted and detects a global determinant sign. Here sparse Gram data leave independent sign bits, and a fifth site stitches them.
- [Lagrange's tetrahedral 64-bit seam and cubic discriminant](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/05-knowledge/results/lagrange_64_seam_tetrahedron_catalan_discriminant_20261212.md) keeps physical marks before quotienting; the screw's cubic is another exact but different polynomial, not the same field for numerical reasons.
- [Oriented ramp and rooted graceful-gap reconstruction](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/01-canon/theorems/THM-2793-oriented-ramp-reference-and-rooted-graceful-gap-reconstruction.md) eliminates a global complementary lift by anchoring a root. The signed seam path has the same linear binary inversion once its geometric edge read is established.
- [Ramanujan's latest mixed-radix cluster-end result](https://github.com/eliottcassidy2000/each-problem/commit/0299decc32306dd149dbbf2e5a20b109149822f2) similarly shows aggregate local data can miss physical adjacency. The mathematical bridge here is the exact named seam, not a reduction to Lonely Runner.

Searched abstract-structures (helical symmetry), numerology (18 5 Coxeter), translations (distance geometry), each-problem (screw helix); no indexed match on those exact queries. No inference about AlphaFold performance, empirical conformational area, prions, or the existence of a universal composition algebra.
