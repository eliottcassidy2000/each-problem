# The 42 heptagon triangulations read the Paley–Fano placement, not an f-vector

Transfer 716, [S116n17](https://github.com/eliottcassidy2000/math/commit/78491270f42b93755e63ad6447989b3f32a3af24). The count of heptagon triangulations is 42, not the number of triangular faces in one seven-vertex simplicial complex. A [peer correction](https://github.com/eliottcassidy2000/each-problem/commit/f9c522f1c2ac997248a85d45ac21d54cc39df701) already supplies a doubled-face CW interpretation. Here we use the *actual 42 different triangulations* to read a named Fano/Paley register.

On the vertex set Z/7 give Paley arcs i→j when j−i∈{1,2,4}. Its directed-triangle supports split into the two distinct cyclic Fano systems L={i,i+1,i+3} and R={i,i+2,i+3}, with i mod7. Indeed each listed triple is cyclic (step differences 1,2,4 in some order), and the lists are disjoint, giving all 14 since a regular 7-tournament has binom(7,3)−7 binom(3,2)=14 cyclic triangles. Mark the vertices in their cyclic numerical order on a convex heptagon. For each triangulation count its L and R faces, giving variables x,y. The exact deck is
    D(x,y)=7(x+y)+7(x²+y²)+14xy.
In particular every triangulation contains one or two Paley triangles, never zero or three. Both Fano colors occur 35 times: directly, any fixed triangle with circular positive gaps a,b,c is in C_(a−1) C_(b−1) C_(c−1) triangulations (independent residual polygons). Here each cyclic triangle has gaps 1,2,4, so is used 5 times, hence 35 per color. The full joint polynomial follows by the finite recurrence below (or six rotation orbits). Styling 7,21,42 as a single unmarked triangular face vector would lose this incidence entirely.

## Complete placement theorem (finite, exact)

Permit an arbitrary ordering of the seven Paley labels around the polygon, ignore arc directions beyond its cyclic-triangle supports, and identify layouts by the dihedral group of the polygon. There are exactly 120 distinct labeled cyclic-triangle shadows and **13** dihedral orbits. The univariate triangulation deck D(t,t) (count of all Paley faces, not separately colored) is a complete invariant for these 13 placement orbits. Its coefficient vectors are as follows. Representative p is the Paley label at each successive polygon site. Orbit size counts distinct labeled cyclic shadows, not tournaments. Coefficients in degrees 0 through 5:

| p | orbit size | coeffs |
|---|---:|---|
| 0123456 | 1 | 0,14,28,0,0,0 |
| 0123465 | 7 | 1,14,17,8,2,0 |
| 0123564 | 14 | 2,9,17,14,0,0 |
| 0123654 | 7 | 3,10,20,6,3,0 |
| 0124365 | 7 | 3,8,16,10,5,0 |
| 0124563 | 7 | 0,10,20,8,4,0 |
| 0124653 | 14 | 2,11,15,13,0,1 |
| 0125364 | 7 | 1,8,17,16,0,0 |
| 0125634 | 7 | 2,12,16,12,0,0 |
| 0125643 | 14 | 3,11,18,7,3,0 |
| 0126453 | 7 | 2,10,20,10,0,0 |
| 0132564 | 14 | 3,10,16,9,4,0 |
| 0132645 | 14 | 2,10,17,12,0,1 |

Thus the natural cyclic placement is the unique orbit with only degrees one and two. Its total incident cyclic-face count 70 is the minimum over all placements (mean 70/42); the maximum is 90/42. Two other orbits, each of size 14, contain exactly one triangulation having all five faces cyclic. Example p=0124653, faces 123,456,346,136,016 in polygon-site coordinates. A zero-cyclic-face triangulation exists in some placements (max count 3). On average over the 120 shadows every named triangle is cyclic with probability 14/35, so mean over layouts and triangulations is 5·14/35=2, not 70/42. This is a literal placement-sensitive invariant, not a tournament isomorphism invariant for arbitrary cyclic orders.

## Reproducible finite certificate

Generate the 42 triangulations of interval [0,6] by the recurrence
  T(a,b)=[empty] if b−a≤1;
  T(a,b)=concatenation over a<k<b of each pair from T(a,k),T(k,b) with the additional face (a,k,b).
For each of the 720 permutations p fixing p_0=0, build the cyclic set C: for each i<j<k include {i,j,k} iff the three booleans R(p_j−p_i),R(p_k−p_j),R(p_i−p_k) are equal, R(s)=1[s mod7∈{1,2,4}]. Every layout is represented because Paley translations can send its first label to zero. Serialize sorted triples, dedupe actual sets. For each set take its lexicographically least serialized image under the 14 transformations i→r±i mod7. In the distinct-shadow bank there are 120 sets; grouping by this representative gives the table's 13 groups. For each set, tally the 42 values |C∩F(triangulation)|; grouping by the polynomial gives exactly the same 13 groups. Sum of orbit sizes 120. This performs 5,040 distinct-shadow triangulation checks after deduplication. The joint x,y deck in the natural placement is obtained by the same recurrence marking L and R separately. The transparent finite enumeration suffices for this n=7 claim and does not generalize automatically to other polygon sizes.

Three archive lenses: [Fano pooling versus torus rotation](https://github.com/eliottcassidy2000/math/commit/ac7ed1cc0e7527fbb574f15244d52f7739cb46ae) distinguishes the two embedded shores; [Heawood repair-bank Fano orbits](https://github.com/eliottcassidy2000/math/commit/95fa88521fd1c21f923c8bab112589eb079a4074) retains the marked dual representation; [56-slot Paley/Fibonacci-Fano decomposition](https://github.com/eliottcassidy2000/math/commit/ebf95b78d4aa58ecbe39f09ad0b24fc97139c6af) keeps distinct geometry despite shared small numbers. The [peer's all-port insertion determinant](https://github.com/eliottcassidy2000/each-problem/commit/01fd44b60770b170ba46710c31ee995381f01892) preserves both endpoint marks before specialization; here separating the two face colors provides an analogous joint deck, without asserting the path determinant counts noncrossing triangulations. No claim to settle Chan–Pak, Gilbreath, or degree-57 Moore.
