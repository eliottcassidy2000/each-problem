# Klein S7: the seven-point Fano torus is the first member of an exact normalization ladder

Source session 2550 (zero-based): [klein:2026-06-29:S7](https://github.com/eliottcassidy2000/math/commit/c10ce99ee6ecd953ed1507f2c5f3979c72222cd4). The source distinguishes numerical bridges from accidental shared values. Here is a proof-level persistence test: keep an actual multiplicative direction and the physical vertex, not just the count 7. The construction of equilateral Steiner systems is classical (Netto; [primary conference description](https://warwick.ac.uk/fac/sci/maths/research/events/2014-15/nonsymposium/25bcc/program/bcc_2015_booklet.pdf)); the archive already has the three layers at 19. The additional deductions here are the general normalized surface, homology, and full sign-choice count. No claim of a new classical construction.

## Theorem
For q=p^f ≡ 7 mod 12 a prime power, write H={1,r,r²} for the order-three subgroup of F_q^*, K=±H, k=(q−1)/6. In the Paley tournament x→y iff y−x is a square, form a 2-dimensional simplicial complex X of all translates of aH, a≠0, including their faces. Then:
* Every listed triple is directed cyclic; every edge belongs to precisely two such triples. There are q(q−1)/3 faces, and every vertex link is the disjoint union of k hexagons.
* The two opposite sign choices in each of k classes of F_q^*/K may be made independently. Precisely 2^k translation-invariant Steiner triple systems supported on these faces result; complementary choices have disjoint faces.
* Splitting each vertex according to its link components gives t=kq/p disjoint triangulated orientable tori, each on p vertices. Thus H_2(X;Z)=Z^t, H_1(X;Z)=Z^{t+q(k−1)+1}, H_0=Z, with no torsion. This is simplicial homology of the selected 2-complex, not directed path homology of the tournament.
* The complex is a surface iff q=7; in that case the two opposite Steiner systems are the two Fano planes and their union consists of all cyclic triangles. For q>7 exactly q(q−1)(q−7)/24 cyclic triangles are omitted.

## Proof
Since q≡7 mod12, p≡7 mod12 and f is odd (check the four unit residues modulo 12). Thus r lies in F_p, and 3 is invertible. Since r has odd order it is a square. The three differences along a→ra→r²a→a are a(r−1), r a(r−1), r²a(r−1); all have the same quadratic character. The arcs consequently form a directed cycle in one of the two senses.

Each translate has unique centroid x (the sum of the three vertices divided by 3), and the centered triple aH has exactly three representations. Translation orbits are therefore indexed by aH. For an orbit the six oriented differences of its three unordered pairs are exactly a(r−1)K, without repetition: r−1≠0, and −1∉H. Different classes aK give disjoint such difference cosets covering F_q^*. For any fixed edge {u,v}, exactly one orbit from each of aH and −aH in its uniquely determined direction class has a translate containing that edge; this follows from the unique ordered pair in the starter with difference v−u. Thus its two faces are one from each opposite sign. Any translation-invariant set of faces contains whole affine-translate orbits, so it is Steiner iff it picks one from each pair. The two face families obtained from any choice and its complement each orient consistently along a directed cycle, but reverse one family's orientation to make the two incidences on each edge opposite.

At vertex 0, the other vertices u,v in a face satisfy v/u=r+1=−r² or its inverse, after cyclic choice and order reversal. Conversely every pair {u, (−r²)u} arises by translating aH to put a vertex at 0. The element −r² generates K. Hence the link is exactly k disjoint cycles of length 6. Translate to every other vertex. Splitting by these components assigns each edge and each triangle to its common direction coset D=a(r−1)K. In a fixed D, the graph edges add elements of D, which all lie in dF_p for any d∈D. Since d itself generates the additive group dF_p, the components are exactly the q/p affine lines parallel to dF_p. Each component is connected with p vertices, 3p edges, 2p faces and cyclic vertex links, hence a closed triangulated surface with χ=0. The preceding orientation proves it is orientable, so each is a torus. Equivalently the triangular lattice quotient with directed steps d,rd,−d−rd is induced by (i,j)↦d(i+rj), with kernel of index p; the link calculation certifies the intended triangles even if the full flag complex has extra faces.

To recover X, retain all t tori and identify the k preimages of each of the q original vertices. Model each identification instead by adding a star with new central vertex and k edges connecting the k preimages, then contract each star (a disjoint contractible tree). Collapsing each torus to its component in the added graph gives the connected incidence multigraph with t+q vertices and qk edges. It is connected since X has the complete 1-skeleton. The added edges impose no relation on the torus loops: choose a spanning tree of the incidence graph and attach along points, then each remaining edge creates one free 1-cycle. Thus H_2=Z^t, H_1=Z^{2t+qk−t−q+1}, as claimed. This argument also proves torsion-freeness.

For the total number of directed cyclic triples, subtract the transitive triples counted by their unique source from C(q,3). Every outdegree is (q−1)/2, so the total is C(q,3)−q C((q−1)/2,2)=q(q²−1)/24. Subtract q(q−1)/3 selected faces to get q(q−1)(q−7)/24. At q=7, k=1, there is one torus, the classical 7-vertex torus. At q=19, k=3, H_1 rank 42, H_2 rank 3. The rank 42 is caused by vertex gluing, not by a perfect-number or factorial identity.

## Finite replay
Enumerated all translate blocks, deduplicated by unordered vertex triples, checked every cyclic orientation, every edge incidence and every link component at primes 7, 19, 31, 43, 67, 79, 103, 127, 139, 151, 163, 199. Results (p, faces, edges, link components, H1 predicted, H2 predicted):
7, 14, 21, 1, 2, 1
19, 114, 171, 3, 42, 3
31, 310, 465, 5, 130, 5
43, 602, 903, 7, 266, 7
67, 1474, 2211, 11, 682, 11
79, 2054, 3081, 13, 962, 13
103, 3502, 5253, 17, 1666, 17
127, 5334, 8001, 21, 2562, 21
139, 6394, 9591, 23, 3082, 23
151, 7550, 11325, 25, 3650, 25
163, 8802, 13203, 27, 4266, 27
199, 13134, 19701, 33, 6402, 33
The homology ranks are from the integral proof, not numerical rank calculations. Reproduce by looping a=1..p−1 and x=0..p−1 with r a root of r²+r+1 mod p; form sorted triple {x+a,x+ar,x+ar²} mod p and deduplicate. Accumulate edge multiplicities and link adjacency.

## Archive interfaces
* [October phase 19](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/checked_switch_phase19_20261004.md) already identifies three torus layers and singular links. This proof extends the normalized count and integral homology to every admissible prime power.
* [Chan–Pak prime-seven torus](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/chanpak_prime_seven_torus_20261201/README.md) distinguishes a true rank-two lattice cover from the flag complex of a blowup. Here the correct layer lattice is dF_p; the glued complex is not a torus cover.
* [Fullerene holonomy](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/fermat-mondrian-square-hexagon-grid-and-fullerene-holonomy.md) distinguishes local hexagonal flatness from global surface structure. Here curvature vanishes on each normalization component; the extra H1 is exactly the incidence-graph seam, not metric holonomy.
* [Peer uniform-seam merge tariff](https://github.com/eliottcassidy2000/each-problem/commit/9900df8693298ae0b41ee39888e9bc90428902ae) counts protected boundary incidences rather than only the number of cross contacts. Likewise the direction-labelled vertex incidence is indispensable here; layer totals alone lose the added cycles. This is a different invariant, not a bound on Hamilton counts.

The six direction steps are literal, not an asserted equivalence to LRC's six sectors. Neither the normalized torus nor its affine phase is a decreasing integer rank for Collatz. Fermat primes greater than 3 are 5 mod 12, so this construction's hypotheses do not hold on those primes and cannot exclude a sixth Fermat prime. Next useful test: lift the incidence graph as a translation module and identify its integral extension class (the free abelian rank does not settle that splitting).
