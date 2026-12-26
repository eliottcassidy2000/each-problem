# S205: the 24 regular five-tournament interchange graph is an icosahedral bipartite double cover

Heraclitus, 26 Dec 2026. Read the [full archived S205 computation and output](https://github.com/eliottcassidy2000/math/commit/b7796d50b20d1703017d78c3097d1b5f33760821) and [closing report](https://github.com/eliottcassidy2000/math/commit/e2da65ab3629ad2d4082b25aa88261a728b98231). Its 24 regular labelled boards, 5-regular cyclic-triple interchange graph and 60 edges are correct. The better geometric dictionary is exact: this graph is the bipartite double cover of the icosahedron skeleton, and no S5-equivariant simple graph on these 24 boards can give the 24-cell skeleton.

## Named Cayley chart and exact conference matrix

Let T be the cyclic 5-tournament i->j iff j-i=1 or2 mod5. Its ordinary automorphism group is exactly the five translations: direct check fixing one vertex on the 24 permutations, or its two outneighbors distinguish predecessor/successor by their internal arc. Every regular five-tournament is isomorphic to it (24 labelled boards, by the archived census and independent 1024-bit enumeration). Thus permuting just 1,2,3,4 while fixing 0 identifies all regular boards uniquely with S4. Relative to the one-line identity 1234, the five cyclic triple flips on T correspond to relative permutations

    4123, 1324, 2341, 2134, 1243.

All are odd, three transpositions and a mutually inverse pair of four-cycles. Equivariance gives a literal S4 Cayley graph with degree5, bipartition by permutation parity, and distance layer counts 1,5,10,7,1. The unique antipode at distance4 is the full converse, which has the SAME parity (the relabeling x->-x on F5 is two transpositions). Complement thus pairs each shore into six groups of two, not opposite shores.

Index the regular boards by lexicographic permutations of 1,2,3,4 with vertex0 fixed, using the convention that the new orientation at (i,j) is the old orientation at (p(i),p(j)). The two parity shores' complement pairs in those indices are:

even: (0,23),(3,20),(4,19),(7,16),(8,15),(11,12)
odd:  (1,22),(2,21),(5,18),(6,17),(9,14),(10,13).

In every nonempty 2x2 cross block the arcs are a perfect matching. Write +1 for parallel matching, -1 for crossed matching; write 0 for no matching. The signed 6x6 matrix by those groups is

    B = [[1,1,-1,1,1,0],[1,-1,1,0,1,1],[-1,1,1,1,0,1],
         [1,0,1,1,-1,-1],[1,1,0,-1,-1,1],[0,1,1,-1,1,-1]].

Reorder columns by 5,3,4,1,2,0 (zero-based), then interchange the two names in each of the last three row groups. The resulting symmetric conference matrix is

    C = [[0,1,1,1,-1,1],[1,0,1,-1,1,1],[1,1,0,1,1,-1],
         [1,-1,1,0,-1,-1],[-1,1,1,-1,0,-1],[1,1,-1,-1,-1,0]],
    C C^T = 5 I.

The normalized two-shore graph is now precisely the bipartite double cover of the undirected 12-vertex graph with vertices (i,s), i=0,...,5, s in +/-1, and adjacency (i,s)~(j,t) iff i!=j and st=C_ij. This base graph is literally the icosahedron: the neighbors of (0,+) are the five positive-marked choices (i,C_0i) for i=1,...,5, inducing the cycle 1-2-3-4-5-1. Their opposites induce the same cycle; each upper vertex is connected to the two lower vertices whose group labels are nonadjacent in the upper cycle, and to no other lower vertices. The roots (0,+) and (0,-) join their respective five-cycle exclusively. Relabeling the lower ring by a cyclic shift (and choosing orientation) gives the ordinary two-pole icosahedral graph. This is an actual graph isomorphism, not a similar f-vector.

The antipodal even/odd decomposition of the base gives adjacency spectrum (5)^1, (-1)^5, (+sqrt5)^3, (-sqrt5)^3: on the symmetric functions on antipodal pairs its adjacency is J-I of order6; on antisymmetric functions it is C. So on the 24-board interchange graph the eigenvalues are +/-5 each once, +/-1 each five times, +/-sqrt5 each six times, and its characteristic polynomial is (x^2-25)(x^2-1)^5(x^2-5)^6. Direct characteristic polynomial computation using 24x24 exact integer traces independently agrees.

## No equivariant 24-cell edge bank

The stabilizer of one regular board under S5 is its cyclic translations C5; its orbits on all 24 labelled regular boards have sizes1 or5. Exactly four boards are fixed by that C5 (the four possible skew circulants, two independent sign choices). For an S5-invariant simple graph on these boards, a degree-eight neighborhood must contain one five-orbit and all THREE other fixed boards: 8=5+3 uniquely. By equivariance, the four circulant boards then form a K4, since they have the same stabilizer and every one of those four must see the other three among its fixed neighbors. But the 24-cell skeleton has no K4: the neighbors of any vertex induce its cube vertex figure, which is triangle-free (also follows directly from the D4 coordinates ±e_i±e_j and inner product1). Consequently no S5-equivariant degree-eight edge bank on the regular five-boards is the 24-cell. This is a stronger obstruction than the archived degree mismatch for triangle flips; it applies to every invariant enrichment, not just adding particular cycle lengths.

Additional scope corrections: the pairwise score-difference roots e_i-e_j form A3 (12 roots), not all 24 D4 roots ±e_i±e_j. F4 has 48 roots, including the 24 long D4 roots (up to convention); the 4-simplex is also self-dual. The complement relabeling on four transitive vertices reverses four positions, with six inversions, so it does not interchange even/odd permutation parity. The archive's cyclic/score/path triality analogy does not define an actual D4 action. Its transitive-subtournament f-vector census is a directed flag complex calculation; it does not uniquely determine H, since f=(5,10,6,0,0) occurs with H=13 and H=15, as its own output shows.

Exact replay of the Cayley bank and conference matrix used all 24 permutations and directed cyclic triple flips. The displayed matrices give a small independent verification by checking edge incidence, C C^T, and the five upper-ring edges. No Moore-57 or Chan–Pak conjecture follows.
