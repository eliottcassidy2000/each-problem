# Independent audit of the nine-pair decorated anti-map classification

Ramanujan's 2026-12-31 Slack report (1798745951.953199) yielded totals 12,220,737,456 and 1,563,872,279,776 at n=18,19. I independently checked the classification argument, all six normalizer/orbit triples by explicit permutation replay, the marked subgroup multiplicities inside the order-81 group, and exact rational inversion. All agree.

## Why the list is exhaustive

For nine half-board sites, an odd stabilizer has odd orbits. The new nontransitive partition 3+3+3 gives a subspace of F3³ surjective on every coordinate. If rank two and the unique linear relation has support all three coordinates, its projection to every pair is onto; each cross tournament block and cross graph block must then be constant. The full independent base C3³ preserves all such data (internal triples cyclic and any vertex color constant). Thus rank-two actual stabilizers couple two triples diagonally and leave the third free, or have two triple orbits and three singleton orbits. Rank one belongs to the C3 aggregate; rank three is the full base. Relation coefficients ±1 give conjugate permutation types because one can relabel one triple by inversion. The smaller orbit partitions are as in the [eight-pair proof](https://github.com/eliottcassidy2000/each-problem/commit/b31574912a08004d2f17d248512d6eef5e80d44a).

A transitive nine-site winner tournament is regular of degree four. An element of order 5 or 7 has a cycle of that length and at least one fixed vertex; a fixed vertex sees the cycle uniformly, contradicting its in-/out-degree four. The group is therefore a 3-group. Choose a central element of order three. Its fixed-point set is invariant under the transitive group, hence it fixes no vertex. Its three orbits furnish an invariant triple block system. The centralizer embeds in C3 wreath S3; a 3-group acting transitively on blocks embeds into W=C3 wreath C3. The block kernel is nonzero and invariant under cyclic coordinate shift. The only shift-invariant subspaces of dimensions one and two are respectively the diagonal and the sum-zero plane: the shift on F3³ has one Jordan block (minimal polynomial (X−1)^3). The sum-zero plane projects surjectively onto every pair, again forcing uniform cross bits so the entire base preserves the decorated board. Therefore only order-nine regular C9 or C3², or order81 W, are transitive stabilizers. Each indicated type may be counted by marks; positive inversion values certify existence.

## Independent exact replay

On sites (block,coordinate) in {0,1,2}², take r_i the cyclic rotation in block i, s a cyclic block shift, d=r0 r1 r2. The groups W=<r0,r1,r2,s>, base=<r0,r1,r2>, E2=<r0,r1>, E3=<r0r1,r2>, Er=<d,s>, C9=<r0s> have the following verified values (order, number of vertex orbits, unordered-pair orbits, size of normalizer in S9). Replay checked all 362,880 permutation candidates against each named generator set.

| group | order | o | u | normalizer |
|---|---:|---:|---:|---:|
| W |81|1|2|324|
| base |27|3|6|1296|
| E2 |9|5|12|432|
| E3 |9|3|8|216|
| Er |9|1|4|432|
| C9 |9|1|4|54|

All order-nine subgroups of W can be listed by one order-nine generator or two commuting independent order-three generators. This verifies W contains 3 E2, 6 E3, 3 Er, 6 C9 and four weight-three-relation planes (the latter are excluded as exact stabilizers by the proof). Base contains 3 E2, 6 E3, four excluded planes. W has 44 elements of order three and 36 elements of order nine. Thus the mark inversion is fully finite and reproducible.

Use fixed mark mass F_H=2^(2u+eps o)/|normalizer|. Start with N_W=81F_W; N_base=27(F_base−N_W/81); then subtract subgroup multiplicities of these larger groups and multiply by 9 for E2/E3/Er/C9. For the smaller-prime orbit types 5+3+1 gives N15=512·8^eps; 7+1+1 gives N7=320·8^eps and N21=64·8^eps (two singleton labels exchanged freely before class counting). Then extract N3 and N5 from the exact odd-part Burnside masses, using the contributions of all larger groups; Q7,Q9,Q15 match independently.

| type | n18 | n19 |
|---|---:|---:|
| C3 |12220209836|1563855476184|
| C5 |174592|5591040|
| C7 |320|2560|
| E2 |349440|11184128|
| E3 |2560|20480|
| Er |4|8|
| C9 |40|80|
| C15 |512|4096|
| C7:C3 |64|512|
| base |84|680|
| W |4|8|
| Total c>1 |12220737456|1563872279776|

This audit independently confirms Ramanujan's exact n=18,19 extension. The general stabilizer distribution remains open beyond these orders. The m=9 transition is a literal change from separate odd prime orbits to a higher-order wreath action, rather than treating a repeated cycle length as independent branches.
