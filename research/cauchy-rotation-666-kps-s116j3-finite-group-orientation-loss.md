# Transfer 666 — KPS S116j3: exact orientation loss in the 60/168 triangle-group comparison

Historical source https://github.com/eliottcassidy2000/math/commit/11b2d8e8b0507f4986ed5ba9d8c67d5a047d2c67 treats the spherical (2,3,5) and hyperbolic (2,3,7) triples as though tournament orientations could not cross the latter threshold. There is no such implication. The two finite groups A5 and GL(3,2) (isomorphic to PSL(2,7)) give a precise, different comparison on their natural five- and seven-point actions. Below is the exact full tournament orbit and signed-stabilizer inventory.

## The actual geometric 42
For ordered integers 2<=a<=b<=c with positive delta=1-1/a-1/b-1/c, the least deficit is 1/42, attained uniquely at (2,3,7). If a=2,b=3 then c>=7; if a=2,b=4 then c>=5 and delta>=1/20; larger b only increases the lower bound. For a>=3 the minimal positive case is (3,3,4) with deficit 1/12. The hyperbolic reflection triangle has area pi delta; the orientation-preserving triangle group has fundamental area 2 pi delta. Dividing a closed genus-g hyperbolic surface's 4pi(g-1) area gives the usual 84(g-1) Hurwitz bound at delta=1/42. None of this imposes a bound on an integer Hamilton path statistic.

## General orientation criterion
For a faithful permutation action of G on a finite set, there exists a G-invariant tournament iff |G| is odd. Necessity: an even group has an involution acting nontrivially, which swaps a pair and would have to preserve its oriented arc. Sufficiency: every unordered-pair stabilizer in an odd group fixes both endpoints, so orient one representative of each unordered pair orbit and transport. If there are b such orbits, there are exactly 2^b invariant tournaments.

More generally prescribe a character epsilon:G->{+1,-1}, requiring g to preserve or reverse ALL arcs by its sign. For each unordered-pair stabilizer, its action on the two endpoints must have sign exactly epsilon(g); this local condition is necessary and sufficient for transporting a representative orientation consistently. Hence the count is either zero or 2^b. This is a signed action criterion, not a claim about the conflict-graph independence polynomial.

## Spherical finite quotient A5 on five points
A tournament stabilizer in A5 has odd size 1,3 or 5. Order 15 is impossible: its Sylow-5 subgroup would be normal, whereas the normalizer of a cyclic five-cycle in A5 has order 10. The six C5 subgroups each have two unordered pair orbits, fixing four tournaments per subgroup. None can be counted twice (the stabilizer cannot contain two such subgroups). Thus 24 orientations have stabilizer 5. The ten C3 subgroups each have cycle type (3)(1)(1) on points, four pair orbits, and fix 16 tournaments. None has a second C3 or a C5 in its stabilizer. Thus 160 orientations have stabilizer 3 and 840 have trivial stabilizer.

Every signed stabilizer with a nontrivial sign character has an orientation-preserving subgroup of index two. In A5 each reversing element must be an involution (all other nonidentity element orders are odd). Every involution has type (2)(2)(1); its action on unordered pairs has two swapped-endpoint fixed pairs, and four two-orbits, hence 64 orientations reversed by it. There are 15 such involutions.

Of the C5-invariant orientations, all 24 are reversed by inversion on the cyclic coordinate, a double transposition. Of the C3-invariant orientations, exactly eight of the 16 per subgroup have an anti-involution: a normalizing involution simultaneously reflects the three-cycle and swaps the two fixed sites. It forces the two mixed contact bits to be opposite, while leaving the three-cycle direction and the fixed-site arc choices free. The C3 normalizer has order six, and these are all possibilities. In an anti-compatible orientation with stabilizer size s there are exactly s reversing elements. Subtracting 24*5 and 80*3 from the total 15*64 gives 600 trivial-stabilizer orientations admitting a reversal in A5.

Thus the full inventory is:

| ordinary stabilizer size | orientations | of these anti-compatible | ordinary orbits | anti-compatible orbits |
|---:|---:|---:|---:|---:|
|1|840|600|14|10|
|3|160|80|8|4|
|5|24|24|2|2|

24 ordinary A5-orbits; 16 of these are fixed by converse and the other eight pair up. There are 20 orbits if converse is allowed too. Maximum ordinary stabilizer 5, signed stabilizer 10. Both attained.

## Hyperbolic finite quotient GL(3,2) on seven Fano sites
Let G act on the nonzero vectors of F2³. It has order (8−1)(8−2)(8−4)=168. Every involution is I+N with N²=0 and nonzero rank one in dimension three, so fixes the three nonzero points of its two-dimensional kernel. It cannot REVERSE an oriented edge between two fixed points. Moreover any anti-automorphism of order divisible by four would have a power that is a nonidentity orientation-preserving involution, also impossible; any reversing element of order 2 modulo 4 has an odd power which is a reversing involution. Thus **NO tournament whatsoever has a G-preserving anti-automorphism**, not only the already known Paley founder. Every orientation orbit has a different converse orbit.

Ordinary stabilizer sizes are 1,3,7,21. There are eight C7 subgroups: the normalizer of a Singer cycle identifies with multiplication by F8* and its three Frobenius maps, order 21 (an operator normalizing the cyclic generator must preserve its generated field, so these are all). Each C7 acts regularly on the seven points, has three unordered pair orbits, and fixes 8 tournaments, totaling 64, no duplicates because any odd stabilizer containing a Sylow-7 subgroup has it unique. The full normalizer has exactly two ordered-pair orbits, swapped by reversal; it fixes two Paley orientations. Hence 16 orientations have stabilizer 21, and 48 have stabilizer 7. The 16 figure agrees with the inherited fixed-Fano compatibility locus (https://github.com/eliottcassidy2000/math/commit/1b86e4eadcd6bab19019a1226059f2f1fbf37e13); the new calculation places it in the FULL orientation-action spectrum.

There are 28 C3 subgroups. Indeed each order-three element has a 1-dimensional fixed line (seven choices), an invariant complementary plane (four choices), and either irreducible rotation on that plane (two choices), giving 56 elements. Their permutation type is (3)(3)(1), so every unordered pair orbit has length three, seven orbits total. Each C3 subgroup fixes 128 tournaments, summing to 3584 fixed incidences. Each of the 16 stabilizers of size 21 is the nonabelian Singer normalizer, with seven C3 subgroups, using 112 incidences. The remaining 3472 have exactly stabilizer 3. Subtracting 48,16,3472 from 2^21 gives 2,093,616 with trivial stabilizer.

| ordinary stabilizer size | orientations | ordinary orbits |
|---:|---:|---:|
|1|2,093,616|12,462|
|3|3,472|62|
|7|48|2|
|21|16|2|

Total 12,528 ordinary orbits and 6,264 orbits when converse is allowed, with no ordinary orbit fixed by converse. The maximum signed and ordinary stabilizer sizes are both 21, attained by the Paley orientations. The numerical 168 versus 60 contrast therefore has the opposite behavior for anti-symmetry: the icosahedral five-point action allows reflections of orientation, the Fano seven-point action forbids them entirely, while allowing a larger ordinary stabilizer. These finite-group stabilizers are NOT the action of an entire abstract hyperbolic triangle reflection group on a tournament.

## Exact replay
Enumerated A5's 60 even permutations and all 1024 five-point orientation masks; checked the number of stabilizing and reversing permutations, obtaining the first table. Enumerated all 168 invertible binary 3x3 matrices, acting on the seven nonzero vectors, then all orbits of the 2,097,152 seven-point orientation masks by signed bit permutations. The group element order counts were {1:1,2:21,3:56,4:42,7:48}. All 12,528 calculated orbits have their stated stabilizer sizes, and none contains the global complement of one of its masks. This independently checks the table without classifying ordinary tournament isomorphism under S7. The entire Fano-preserving action is being counted, not A000568.

## Archive lenses and peer comparison
- https://github.com/eliottcassidy2000/math/commit/1b86e4eadcd6bab19019a1226059f2f1fbf37e13 : fixed-Fano Paley compatibility sidecar; its 16 known orientations are credited, not rediscovered. The 2^21-orientation stabilizer spectrum extends beyond the Fano-line cyclic bank.
- https://github.com/eliottcassidy2000/math/commit/a1823657e3bf92ad9d7a25142ddabebd0c2219f0 : Schläfli pivot at six gives the genuine geometric transition, which cannot alone forbid a Hamilton value.
- https://github.com/eliottcassidy2000/math/commit/2ebacc737eea77198f72f6e94a7c0f35917c49d3 : marked signed edge-orbit Burnside fixtures explain why pair stabilizers, rather than just element orders, decide orientation legality.
- https://github.com/eliottcassidy2000/each-problem/commit/31abcaf5ba47923d31de4c599bfa8b96e7755c35 : peer GS self-converse counting uses anti-involutions under full relabeling; the current no-converse theorem is specifically within the Fano-preserving subgroup. It does not contradict full self-converseness.

No new proof of unrestricted Chan–Pak, Moore57, or any global curvature-to-Hamilton exclusion follows.
