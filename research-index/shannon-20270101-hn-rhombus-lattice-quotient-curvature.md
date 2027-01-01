# Hadwiger–Nelson: rhombus lifts, the Fano quotient, and smaller curvature regimes

2027-01-01. Source: [OpenAI, The chromatic number of the Euclidean plane is seven](https://github.com/openai/math/blob/main/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf), PDF SHA-256 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75, 248 pages. This is a source-based mathematical extension, not an independent replay of the SAT/Band computation.

## Source observations

Section 3 is an exact Eisenstein Voronoi quotient by the ideal (2−ω), of norm seven. Section 13.4's "square" is an arbitrary unit-sided rhombus with four formal reached corners, including equal/opposite direction degeneracies. It records a 12-valued angle gap; opposite corners have the same gap and adjacent corners differ by six. Section 15.2 forces the four active edges and two crowns from complementary live triples at strict distance between 0 and 2. Section 26.1 has a separate facing-crown visibility result. Section 31.1's two curvilinear pods instead come from a mixed sign six-cycle: alternate vertices cut out complementary strict disk chambers. These are not literal unions of two equilateral triangles. Sections 43.1–2 and 44 construct the truncated-icosahedral gate graph and its evaluation-orbit surface; valences five and ten, independent centers, and curvature are the key. Section 44.5's sharp 72/84 bounds and valence-12 infinite example are source results.

## Three spatial lifts, one triangular projection (proved)

Let e_i be cubic coordinate vectors, l=(1,1,1), and pi orthogonally project R³ to l-perpendicular. The pi(e_i) have length sqrt(2/3), pairwise dot product −1/3, sum zero, angles 120 degrees. Thus a pair of adjacent faces of a projected elementary triangular tiling can be read as a slanted square (a projected coordinate square in the cube). Rescale to unit sides. Orthogonal projection of the whole cube along l gives a regular hexagon tiled by three rhombi (take three visible square faces). This is an exact square→triangular/hexagonal transition.

The cubic, face-centered cubic, and body-centered cubic lattices may be normalized as
- Z³;
- D3={z in Z³: sum(z) even};
- BCC=Z³+Z*l/2.

All three project onto exactly the **same** triangular lattice: for D3, add l if needed to correct parity, and for BCC the half-body diagonal projects to zero. Their vertical kernels are Z*l, 2Z*l, and (1/2)Z*l respectively. Consequently the plane cannot distinguish these three 3D carriers; an extra fiber period does. Their Voronoi cells are the cube, rhombic dodecahedron, and truncated octahedron respectively. This does not identify their cells as congruent: e.g. a rhombic-dodecahedral face has diagonal ratio sqrt(2), versus sqrt(3) for the projected cubic lozenge; a BCC hexagonal face is perpendicular to a body diagonal.

## The exact norm-seven quotient is a Moore graph and a tournament (proved)

Identify the common scaled plane lattice with Z[ω], ω²+ω+1=0, with the three positive projected coordinate vectors corresponding to 1,ω,ω². In the paper's specific norm-seven quotient, ω maps to 2 mod 7 since ω=2 mod (2−ω), so the axes have residues 1,2,4. The quotient map on integers x,y,z is x+2y+4z mod7 and vanishes on the body diagonal; the projections from all three spatial carriers realize it.

The six nearest directions give all six nonzero residues. Hence the quotient of the full triangular cellulation by the index-seven sublattice is a triangular **torus** with 7 vertices, 21 edges and 14 triangular faces; its one-skeleton is K7. Orient the edges by positive axes. This is the Paley tournament on F7, with directed steps 1,2,4. Every directed triangle must use exactly one of each step: among sums of three elements of {1,2,4}, only the multiset {1,2,4} is zero mod7. Both face orientations therefore appear as directed triangles. There are 14 (seven of each type), which are precisely the elementary triangles of this quotient.

Label the two face types as A_i={i,i+1,i+3} and B_i={i,i+2,i+3}. The three neighbors of A_i in the dual graph are B_i, B_(i+1), B_(i+5), as one checks along its three named edges. The six oriented differences between 0,1,5 are exactly the six nonzero residues. Thus two A-faces meet a unique common B-neighbor. This is the point/line incidence graph of the Fano plane, i.e. the Heawood graph. It is cubic, bipartite, has no 4-cycle and contains 6-cycles. Its order 14 attains the degree-three girth-six Moore bound 2(1+2+4). The degree-two girth-six bound is 2(1+1+1)=6, attained by a hexagon. The pairing of two equilateral triangles across an edge into a rhombus is literally a dual Heawood edge after quotienting; the 21 edges of K7 correspond to the 21 point-line incidences in the dual.

This is a structural bridge between the **upper bound's** seven-color hexagonal tiling, the tournament archive, and a specific degree 2→3 Moore transition. It does not prove the lower-bound classification and does not assert that the paper's arbitrary square records have a triangular lattice. The two pods in section 31 have alternate knots closer than 1, whereas a regular unit hexagon's alternate knots have distance sqrt(3).

## New sharp lower-normal-valence curvature extension (proved)

Use the same class of connected locally finite triangular surfaces without boundary, three distinct vertices per triangle and incidences counted with multiplicity as in Proposition 44.6. Designate independent centers with valence at most D<infinity, normal valence at most q. For q=3 or 4 the whole surface is finite for every D, and the sharp total vertex bounds are:
- q=3: at most 4 (tetrahedron).
- q=4: at most max(6,D+2) (octahedron or D-gonal bipyramid for D>=4).

Finiteness: prescribe edge lengths s on normal-normal edges, s/(2 sin(phi/2)) on center-normal edges. Choose 0<phi<min(60 degrees,360 degrees/max(1,D)). Use small spherical triangles, with limiting angles 60 degrees for all-normal triangles, phi at a center and (180−phi)/2 at the other corners. A normal of valence r has a<=floor(r/2) center incidences in its cyclic link. Precisely 2a incident triangles have a center; its limiting angle sum is 60r + a(60−phi). For r<=4 this is at most 360−2phi (if r=4), strictly below 360. Center sums are at most D phi<360. The source's uniform finite-patch properness and spherical shortest-path diameter argument in Lemma 44.4 now apply unchanged. For q=5 the worst normal sum becomes 420−2phi, so positive defect requires phi>30 and D<12. This recovers the source's critical finite regime and explains why q=4 has no fixed center-valence threshold, whereas q=5 does. At q=6 the all-normal triangular plane already supplies an infinite example.

Counting: for C centers, N normals, e center-normal edges, Euler gives 12>=6chi=sum(6−degree)>= (6−q)N+6C−e. For q=3, e<=N; if C>=2 then N=0, impossible for a nonempty triangulated surface with independent centers; if C=1 then N<=3; if C=0 then N<=4 by the direct degree bound. For q=4, e<=2N gives C<=2. Since e<=DC, N+C<=6+(D/2−2)C<=max(6,D+2). The two poles of a D-gonal bipyramid are independent centers of valence D, the equator normals have valence 4. The octahedron with no designated centers realizes 6. Thus all bounds sharp (including parallel-edge allowance).

## Curvature and Fermat-prime lens

Regular spherical maps {p,q} have positive per-vertex defect 2π−qπ(1−2/p), or (p−2)(q−2)<4. Integer p,q>=3 gives five possibilities (3,3),(3,4),(4,3),(3,5),(5,3); equality gives exactly the three Euclidean tilings (3,6),(4,4),(6,3). All five spherical face/vertex orders are constructible polygon orders (3 and 5 are Fermat primes, 4 a power of two). This is an intersection of the curvature and constructibility classifications, not a deduction of further Fermat-prime existence or nonexistence. In particular, the Heawood quotient's seven is an Eisenstein norm/splitting prime, not a Fermat prime. The same seven emerges independently from the source's sharp 72-vertex branched cover (140 triangular faces / 20 base faces); those are not isomorphic surfaces (sphere vs torus).

## Archive connections to develop
- [Fano incidence orientation cube and related rotation work](https://github.com/eliottcassidy2000/each-problem/commit/1b589a495a6b4b181b4121ec1c4c049b55e7f694): retain named cycles rather than just counts; the quotient supplies exactly 14 triangles.
- [Degree-two versus higher branching, independent scope](https://github.com/eliottcassidy2000/each-problem/commit/631310e81c19169f0263f3205432a0474d371e98): a named field frame distinguishes hidden lifts, analogous to the missing axial period but not a Jacobian reduction.
- [Marked gap window](https://github.com/eliottcassidy2000/each-problem/commit/c96153f29f21ae76862cb1d6166282efdc38ce0c): keep actual slot phases before projecting paths; in HN the gap is a literal rhombus angle code.
- [Cycle and entropy correction](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61): named support data are what recover dual incidence.

Next source pass: §1–2 read in full, then §§4–12, §13–30 remaining ranges, §31.4–42, §43–44 remainder, Appendix and bibliography. Persist exact coverage, not just headings.
