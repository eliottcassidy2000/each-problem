# Petersen 3/5 rotation: exact orientation barrier and Hamilton count separation

Corpus pass 100, chunk15, lines4206–4477. The five tetrahedral frames in the source give the ten duads of a five-set. Here a tournament means a complete orientation on these ten vertices, NOT an orientation of just the fifteen Petersen edges. Distinguish its marked A5 action from the full tournament automorphism group.

## Symmetry obstruction & orbit theorem
Let V=binom([0,4],2), with Petersen adjacency defined by disjointness. The rotation group A5 acts on V. A nonidentity involution (ab)(cd) fixes exactly the two duads ab,cd, and swaps the remaining eight in pairs. It cannot preserve a tournament orientation (a swapped pair would reverse its arc), nor send one to its converse (the arc between the two fixed duads is unchanged).
Any subgroup preserving an orientation has odd order. Its possible orders in A5 are 1,3,5: order15 is impossible by the Sylow theorems (both Sylows would be normal, hence a cyclic subgroup of order15, impossible in S5). Hence the fixed sets of different nontrivial prime-order subgroups are disjoint. There are ten C3 subgroups and six C5 subgroups. On all 45 unordered pairs of duads, a generator has all orbits of length 3 respectively 5: for C3 there is just one fixed duad, for C5 none, and odd order cannot swap two endpoints. Each orbit carries one binary oriented choice. Thus
- each C3 fixes 2^15 tournaments, total 327680 with such a rotation; 16384 A5-orbit classes;
- each C5 fixes 2^9 tournaments, total 3072; 256 A5-orbit classes;
- trivial stabilizer gives (2^45−10·2^15−6·2^9)/60=586406195968 classes.
No element of A5 can send a tournament to its converse: if g does, an odd-order g is impossible by taking its order, and an even-order such g in A5 is an involution, excluded above. Hence all these rotation classes pair freely under converse. This exact count concerns the marked carrier, not A000568.

## Sharp 8-arc barrier between the two kinds of rotation
Fix s=(01234). There are two classes of C3 under conjugation by <s>: the complement of the moved triple is an adjacent or nonadjacent pair on the marked pentagon. Representatives r=(012) and (013). Label V in lex order, label E=all i<j in lex order. For each odd rotation sort edge orbits by their least E index, begin each at that least pair i<j. Inspect oriented orbit images; sign 1 means its two endpoints have reversed numerical order. An invariant tournament is one bit per orbit XOR the respective sign.
For a fixed C5 board, the nearest r-invariant board chooses the majority in each signed triple independently; uniquely (three elements). The distance is exactly the number of non-unanimous triples. Petersen edges (disjoint duads) and complementary edges are separate: 3 C5 bits/5 C3 bits and 6 C5 bits/10 C3 bits respectively.
The two independent nearest-distance enumerators are identical for both representative r:
 D(z)=4z^3+4z^5,
 I(z)=4z^5+12z^6+8z^7+8z^8+20z^9+12z^10.
Their product = 16z^8+48z^9+48z^10+80z^11+112z^12+80z^13+80z^14+48z^15.
Thus exactly eight arc reversals are necessary and sufficient, three on Petersen edges and five on the other edges; exactly sixteen nearest pairs attain it for either r. The enumeration is a 3+6 bit test, not a search over 2^45 boards. If the nearest distance is d, the full distance polynomial to all r-fixed boards is z^d(1+z)^d(1+z^3)^(15-d), since each different majority selection costs 1 or 3 extra. This gives the complete joint distance enumerator.
For reproducibility: for r=(012), the signed triples of s-bit indices on disjoint edges are (5,6,8),(6,~5,~8),(~5,5,~6),(8,8,5),(~8,~6,6); on remaining edges they are (0,2,~4),(1,0,~1),(2,1,~7),(3,~2,7),(4,3,~3),(~4,7,0),(7,~4,3),(~0,~1,~2),(0,7,~1),(2,~3,~4). Tilde means complement. The disjoint-edge bank has three forced non-unanimous triples and two others that are either both unanimous or both nonunanimous. Both 3-cycle representatives can be replayed by literal permutation algorithm above.

## Stronger exact-height obstruction
For either group, any Hamilton path is a full ordered list of vertices, so the rotation acts freely on these paths; H is a multiple of the order of its symmetry. But even selecting only multiples of 15 fails to join the two attainable spectra.
Exact subset recurrence F(S,v)=sum_{u in S-{v}, u->v}F(S-{v},u), F({v},v)=1, H=sum_v F(V,v).
The C5 histogram (H: number of boards) is:
225:32, 8175:80, 8245:40, 8265:40, 15395:80, 15465:120, 15505:40, 15565:40, 15745:40.
For C3, there are 142 distinct heights spanning 27–14733 (inclusive endpoints). Of the C5 heights, the only multiples of 15 are 225,8175,8265,15465, none of which occur in the C3 spectrum. Closest pair of integer heights across the two families is 8265 versus 8277, distance12. Thus no Hamilton-count-preserving 3→5 rotation switch exists on this specific ten-duad carrier, even with arbitrarily many arc edits. This does NOT assert a global missing height for all tournaments, or that changing a board by 8 arcs always changes H by a particular amount.
Exact computational certificate pseudocode (exhaustive small-width replay):
```
V = lex sorted 2-subsets of range(5)
E = lex sorted pairs of vertex indices (i,j), i<j
for c in [(0,1,2), (0,1,3), (0,1,2,3,4)]:
    O = oriented edge orbits of permutation c, as described above
    hist = Counter()
    for mask in range(1 << len(O)):
        for orbit index b, signed edge (i,j,flip) in O[b]:
            arc i->j iff ((mask>>b)&1)^flip == 0
        hist[HamiltonDP()] += 1
    record hist
assert keys(hist3).isdisjoint(keys(hist5))
```
One exact run evaluated all 512 C5 boards and all C3 heights by representative DP (4096 masks, expanded by converse and the normalizer generated by (01),(34)). These involutions independently permute masks, leave H unchanged, and cover the eight-element action together with converse; every mask was assigned. Independent direct DP for each of the two relative marks likewise found zero neutral pairs through distance15: 116936 tested pairs per mark (only candidate C5 heights divisible by 3), 18372 distinct C3 boards evaluated per mark. Count separation is stronger than the finite distance cutoff.
Peer connection: Cauchy's CRT unit coverage and Ramanujan's direct all-modulus strong one-apex bank demonstrate that ordinary modular realizability cannot itself show a missing integer. Here two rigid marked action families have disjoint exact heights despite the overlap of their allowed divisibility class. The necessary extra data is the orbit geometry, not another modulus. No unrestricted Chan–Pak, Moore-57 or Fermat-prime theorem follows.

## Historical roots
- https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md T04 anchor vs switching class, O04 parent and three children.
- https://github.com/eliottcassidy2000/math/commit/fcb2395559fbe694e7295a2700a6a76f188f401f : projective collar action retains the triple but not an orientation.
- https://github.com/eliottcassidy2000/math/commit/a64a29a233980143ca5df41acf65363abf03d3f0 : parent/three-child Pythagorean branch.
- https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/golden_quintic_recursive_colors_20261203/QUINTIC.md : solvable affine quintic vs added order-three action.
- https://github.com/eliottcassidy2000/each-problem/commit/6c476d1d83c7f974dbd04f5521b9104a1d90f834 : Cauchy's prime-depth CRT bank.
