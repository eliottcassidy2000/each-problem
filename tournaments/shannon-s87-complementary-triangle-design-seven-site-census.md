# S87: structural complementary-triangle design and exact seven-site disjoint-pair census

Read [actual S87 receipt](https://github.com/eliottcassidy2000/math/commit/2a2310e4615f16340390a8826d8e48d959413e26) and complete [alpha2_gap_and_pisano_87.py](https://github.com/eliottcassidy2000/math/blob/2a2310e4615f16340390a8826d8e48d959413e26/04-computation/alpha2_gap_and_pisano_87.py). The Jacobsthal clock was generalized in the preceding S86 note. Here we isolate the actual count d_2 of unordered disjoint directed TRIANGLE pairs, not a count of all disjoint odd-cycle pairs for larger orders.

## The six-site 3→4 mechanism without whole tournament enumeration

A partition into complementary triples can be encoded as a balanced ± binary row, up to global complement. For three distinct partitions on six sites, there are exactly two S6-orbits. Representatives, listing the triple containing 0, are

I: 012,013,014;
II: 012,013,024.

One way to see exhaustiveness: the first two leaves a 2+2+1+1 intersection partition. Inspecting a third triple containing 0 gives exactly these two orbits after allowing permutations of the three partitions and complements. Independent finite check: S6 relabelings of each displayed representative produce 60 distinct triple banks, disjoint, exhausting C(10,3)=120.

Type I is impossible if all three partitions are both cyclic: their complementary triples 345,245,235 must each be cyclic. Around vertex5, this requires each pair among 2,3,4 to have opposite incoming/outgoing status with respect to 5, an impossible 2-coloring of a triangle.

Type II: write the three incidence bits of each vertex. The codes 111,110,101,010,001,000 pair complementarily as (0,5),(1,4),(2,3). Every one of the three partitions consists of two complementary transversals of this perfect matching. The 8 transversals form a 3-cube, two adjacent transversals sharing an edge. The prescribed three partitions cover six vertices of that cube (delete opposite vertices), and these six form a connected C6. Every cyclic directed triangle on a transversal has one of two chirality choices relative to the ordered matching groups. Adjacent transversals share an intergroup edge, forcing the same chirality. All intergroup edges occur among the six selected transversals (each occurs in two cube vertices, and the missing two vertices are opposite). Thus every cross-group arc has the uniform cyclic orientation between the three matched pairs. In particular the remaining two complementary transversals are cyclic automatically. No other partitions can be both cyclic: any triple containing both members of a matched pair sees the third vertex uniformly towards or away from them, hence is transitive.

So every board with d_2≥3 has d_2=4, and is exactly a directed triangle inflated by three transitive 2-site groups. Each perfect matching gives 2 cyclic orientations and 2^3 internal directions, exactly 16 boards, all 15 matchings distinct as their sets of four transversals distinguish the matching. Hence 240 labeled maximal six-site boards.

The 15 four-element banks form a 2-(10,4,2) BIBD on the TEN complementary partitions, not on fifteen vertex-pairs. Indeed any two distinct partitions have intersection sizes 1,2,2,1 after complements. A matching splitting both pairs the singleton opposite cells uniquely and matches the two double cells in 2! ways. Every compatible triple determines its unique matching, hence its unique fourth partition. Correction to source commentary: random cyclic triple probability is 2/8=1/4, not 6/8; mean d_2 at n6 is 10/16=5/8.

## Seven-site full labeled census

Enumerated all 2^21=2,097,152 labeled tournaments, 35 triples and 70 complementary-to-one-site disjoint triangle pairs per board. The d_2 histogram:
0:293664, 1:171920, 2:228480, 3:105840, 4:270480,
5:231840, 6:263760, 7:146400, 8:241920, 9:35280,
10:79968, 11:5040, 12:21840, 14:720.
No count 13 or >14 occurs. There are 35 distinct sorted seven-card d_2 vectors. At d_2=14 every six-card has count2. Witness row masks [112,97,67,7,14,28,56] are the cyclic interval tournament in cyclic order [0,6,5,4,3,2,1]. Its automorphism group has order7: rotations give seven, and fixing a vertex forces preservation of both transitive ordered in/out shores and fixes every vertex. Therefore its exact orbit has 7!/7=720 labeled boards, exhausting all maximal hits. This proves a finite order-seven uniqueness theorem, not an all-order packing or Hamilton extremum.

The next-to-top sorted profiles are 0000444 (6720 boards) and 0022224 (10080) at d_2=12; 1122222 (5040) at d_2=11. There is no d_2=13 profile.

Replay rule: lexicographically index each arc ij with i<j and a bit1 for i→j. For triangle i<j<k with masks A=ij,B=jk,C=ik, it is cyclic precisely when mask restricted to these three equals A|B or C. Sum products of indicators over all pairs of disjoint triple masks; sort per-deleted-vertex counts to get card profiles. This uses literal combinatorial tests, with the full integer histogram above.

Three archive lenses: [complementary six-site pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2), [Fano direction parity](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The exact design mechanism is complementary incidence plus edge chirality propagation; it does not arise by assuming any Fano or numerological identification.