# Baer disjoint graph spectrum and seven-cell observer

Source [S88](https://github.com/eliottcassidy2000/math/commit/5c274c44e8db140570cc42a80e88bd012b0482f7). Use all 360 Baer Fano subplanes of PG(2,4), already constructed in the earlier [Baer orbit and incidence census](https://github.com/eliottcassidy2000/each-problem/commit/d6cd3c8e9c862411a5407051843adfa340f6de2a). Join two if their point sets are disjoint. We retain the actual point sets, not only the number 360.

Reconstruction: F4=F2[a]/(a²+a+1); enumerate the 21 projective nonzero triples by normalizing their first nonzero coordinate to1; enumerate invertible 3×3 matrices over F4, apply each to the seven binary projective points and normalize; deduplicate by 21-bit masks. Tag each mask by determinant class in F4^×, well-defined because scalar matrices have determinant cube1 and the Fano stabilizer has determinant1. The previous census has 120 of each tag. PGL acts transitively and permutes tags by common multiplication.

Exact graph census: 360 vertices, all degree16, connected, 2880 edges, 960 triangles each edge in exactly one (unique completion of a disjoint pair). Nonadjacent vertex pairs have 0 or2 common neighbors, counts 41580 or20160 respectively. Adjacent pairs have exactly one. The distance shell sizes from any root are 1,16,112,210,21; hence diameter4. It is *not* distance regular: distance3 divides into two different inward/outward profiles (8,8,0) and (6,8,2). Pure distance loses the determinant and physical intersection distinctions.

## Equitable refinement and spectrum

Fix a root plane. Label the seven cells by (distance, point intersection size, same/different determinant class), as ordered here:
(0,7,S), (1,0,D), (2,3,S), (2,4,D), (3,1,S), (3,2,D), (4,3,S).
Their sizes are 1,16,56,56,42,168,21. Exact mask intersection and BFS gives the following equitable neighbor matrix:

    0 16 0 0 0 0 0
    1 1 7 7 0 0 0
    0 2 0 2 0 12 0
    0 2 2 0 6 6 0
    0 0 0 8 0 8 0
    0 0 4 2 2 6 2
    0 0 0 0 0 16 0

All 360 starting-root shell profiles and all pair common-neighbor counts were independently computed. The cell-neighbor rows are verified by comparing every vertex against its cell's row; root choice is invariant by PGL. The quotient characteristic polynomial is t(t−16)(t−6)(t−4)(t+3)(t+8)^2 (exact Newton recurrence coefficients [1,−7,−198,392,8320,−7680,−73728,0]). Since the equitable cell span contains the root delta function and is invariant under the symmetric adjacency, its minimal polynomial annihilates that delta. By transitivity it annihilates every delta of the whole graph. Thus the distinct graph eigenvalues belong exactly to this finite set. The closed-walk trace bank at powers0 through5 is [360,0,5760,5760,259200,835200], counted on the physical graph by repeated adjacency multiplication. Solving the six Vandermonde equations gives:

    eigenvalue  −8   −3    0   4   6   16
    multiplicity 22  128  105  40  64   1

All multiplicities positive, so every listed eigenvalue actually occurs. The determinant-class and intersection-size read preserves a distinct observer lost by the simpler distance shell.

This is an explicit 360-mask finite certificate, not an assumed infinite Baer hierarchy. The peer's [strong cospectral founder family](https://github.com/eliottcassidy2000/each-problem/commit/0e0b1d61c8ad0827349af138d5ce6c1db74a5d24) makes the same methodological point: constant modes and local distinctions can coexist, but a distance-regular or spectral claim needs its own exact test.