# The five Petersen bypass packets extend to an exact Klein-packet girth classification

Archive record 5895, [Petersen torsion and Ogg prime roles](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/petersen_torsion_ogg_prime_roles_20261208/README.md). The source's (q−epsilon)/4 Klein groups through an involution is the local input. The following computes the first global cycles of the overlapping packet structure.

**Theorem.** For odd prime powers q let epsilon=χ_q(−1), r=(q−epsilon)/4. Form the incidence graph L_q between involutions of PSL₂(F_q) and Klein four subgroups containing them. It is (r,3)-biregular with q(q+epsilon)/2 involution vertices and q(q²−1)/24 packet vertices. Its girth is:
- q=3,5: no cycles (disjoint packet stars);
- q=7: 12 (subdivision of the Heawood graph);
- q=9: 16 (subdivision of the duad–syntheme or Tutte–Coxeter graph);
- q=13,17: 12;
- every other odd q≥11: 10.

This is a genuine finite exceptional classification, but for this incidence girth, not the count of Fermat primes or Ogg primes.

## Orthogonal read: all 4-cycles are excluded at once

Represent involutions by matrices X=[[x,y],[z,−x]] of determinant 1, modulo ±, equivalently projective lines of square determinant. The quadratic form Q(x,y,z)=−x²−yz has nonsingular polar form b(X,Y)=−tr(XY)/2. Two distinct involutions commute iff the representatives anticommute: a commuting pair of matrices with distinct projective classes cannot actually commute since the trace-zero centralizer line is unique. Anticommutation is equivalent to b=0. A common neighbor of distinct projective lines X,Y must be their unique perpendicular line, if it has nonzero square determinant. Hence no four-cycle of commuting involutions; two adjacent involutions have their product as unique common neighbor. The determinant of the 3D quadratic form is 1/4, a square; with Q(X)=Q(Y)=1, the Gram determinant on their span is 1−b². Therefore *any* pair of distinct involutions has one common neighbor iff χ(1−b²)=1, and zero otherwise (degenerate span gives isotropic perpendicular).

Every commuting triangle is exactly a Klein packet; every packet is one triangle. Each involution has degree 2r in the commuting graph by the source's dihedral centralizer count. Distinct packets meet at most once. A 4-, 6-, or 8-cycle in the bipartite incidence graph would yield two shared points, a triangle in different packets, or a four-cycle of commuting involutions, respectively. All are impossible. Thus girth ≥10. In fact the number of other involutions within distance two in the commuting graph is exactly d+d(d−2)=d(d−1), d=2r, since no four-cycle exists and precisely the triangle partner is repeated. The complementary missing pair count is exact. This is a degree/diameter count with paid triangles, not the girth-five Moore count.

## The two degree-two packet cases

Use the classical small group identifications PSL₂(7)=GL₃(2), PSL₂(9)=A₆ (isomorphisms). In GL₃(2), involutions are transvections I+uφ with nonzero u,φ, φ(u)=0. Two distinct ones commute exactly when both cross evaluations vanish; if both u and φ differed, two independent forms would annihilate a 2D subspace, impossible in dimension3. Thus each Klein packet fixes either common image u or common kernel φ; each has three involutions. Each involution is the flag u∈ker φ, and the packet graph (suppressing the r=2 subdivision vertices) is the Fano point-line incidence graph, Heawood, girth6. 

In A6, involutions are double transpositions. Each is in exactly two Klein packets: all three double transpositions on its four moved labels, or all three even products of the three disjoint swaps obtained by pairing its two fixed labels. The first packet is named by a duad of fixed labels, the second by a syntheme (perfect matching on six labels); the involution names precisely incidence of that duad in the syntheme. This gives 15+15 packet vertices, 45 subdivisions. The duad–syntheme graph is cubic and has no 4-cycle (unique matching containing two disjoint duads) or 6-cycle (three pairwise disjoint duads are in a single matching); it has an 8-cycle via 12,34,15,36 and their consecutive completing matchings. This is the Tutte–Coxeter graph. Thus the degree-two packet clock is neither the Petersen itself nor a generic odd polygon; 7 and 9 have genuinely different symmetry.

## All remaining fields except 13 and 17 forced by a paid breadth count
If L_q had girth ≥12, breadth-first search from one involution must have distinct packet vertices through depth5. The required count is r+2r(r−1)+4r(r−1)². But total packet count is Vr/3 with V=q(q+epsilon)/2=8r²+6epsilon r+1. Dividing by r and rearranging gives 4r²−(18+6epsilon)r+8≤0. For epsilon=−1 it requires r≤2, and for epsilon=1 it requires r≤5. Thus every nonsplit q≥11 and every split q>21 has girth10. The only remaining odd prime powers are 13 and 17 (after 5 and9).

For q=13 and17, enumerating the projective determinant-one involutions and their perpendicular edges yields zero five-cycles rooted at X=(0,1,−1); conjugacy transitivity gives zero everywhere. Explicit chordless six-cycles are:
- q13: (0,1,12),(0,5,5),(3,6,7),(2,4,2),(2,10,6),(3,9,9);
- q17: (0,1,16),(0,4,4),(1,6,11),(4,0,10),(2,12,1),(5,5,5).
Every list entry has determinant 1 and successive polar form zero including closure. Chords would force a 4- or 5-cycle, excluded, so six distinct packets give incidence girth12.

Exact finite replay: enumerate x,y,z in [0,q); keep Q=1 and first nonzero coordinate <q/2 (one of each sign pair). Build adjacency by 2xu+yw+zv=0 modq. DFS length five distinct vertices from (0,1,q−1), count closed paths, gives zero at13 and17; six gives 96 and640 oriented returns. Also verified vertex counts, regularity, and common-neighbor maximum one for every prime through43. The exceptional finite tests are tiny; the all-field tail follows from the breadth inequality without enumerating group elements.

## Historical joins
The previous [prime projection topology](hadamard-archive-5893-prime-mesh-projection-fundamental-group.md) separates a graph covering from a filled triangle; [honeycomb classification](hadamard-archive-5891-honeycomb-short-cycle-classification.md) likewise prices actual cycles; [Pollock ports](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/petersen_pollock_chanpak_20261208/POLLOCK-PORTS.md) gives the six-label perfect matching dictionary. The peer 21 Fano flags inside 63 is literal here at q7, whereas q9's 45 involutions arise from a different two-shore packet graph. This is an exact bridge from the 15 bypass cards to Moore-like incidence constraints and generalized quadrangle geometry, not a cardinality-based labeling of Ogg primes. No degree-57 existence conclusion.
