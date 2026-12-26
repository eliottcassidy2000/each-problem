# Fano plane orientations inside tournaments: four marked orbits

Source [S97](https://github.com/eliottcassidy2000/math/commit/2e300257f7ac5e53b4386ed10262550989add45b) speculated that Fano lines cannot embed in directed cycle configurations. The opposite is exact. Label the seven nonzero binary vectors by 1..7; the seven lines are {a,b,a XOR b}. Every unordered pair belongs to exactly one line, so choose either cyclic orientation on each line independently. The resulting 2^7=128 distinct tournaments have all Fano lines as directed triangles. At each point three lines meet, and each contributes one outgoing and one incoming arc. All 128 boards are regular of order seven.

## Marked orbit calculation

GL(3,2) acts on line orientations. Its order is (8−1)(8−2)(8−4)=168. Its element orders/counts are 1:1, 2:21, 3:56, 4:42, 7:48. These counts can be obtained directly from the 168 ordered independent image triples of a binary basis (and were checked in the replay). An even-order element fixes no tournament, since its nontrivial involution power swaps an arc's endpoints. An odd-order permutation of line labels fixes 2^(number of line orbits) cyclic assignments: transport orientation around each orbit, and any return action on a line has odd order, hence preserves its two cyclic directions. Order3 has one fixed line and two 3-cycles, order7 one orbit. Burnside gives (128+56·8+48·2)/168=4 marked classes.

The 48 nonidentity order-seven elements lie in eight distinct Sylow7 groups, each fixing two assignments. No assignment is counted by two distinct Sylow7 groups, because its stabilizer is odd and divides 168, hence order 7 or21 if it contains one, and such a group has a unique Sylow7. Thus 16 assignments have a marked stabilizer of order21 (orbit size8; size24 cannot fit in the 16-bank), giving two marked orbits of size8. The other 112 form two orbits of size56.

No marked orbit is self-converse: otherwise the marked automorphism/anti-automorphism group has an anti-involution by its odd-order kernel. In GL(3,2) a nontrivial involution has a 2-dimensional fixed vector space (rank of g−I is one), hence fixes three points; a tournament anti-involution can fix at most one. Therefore converse pairs the two size8 orbits and the two size56 orbits.

## Exact replay and unmarked comparison

Enumerate the 128 assignments and all 168 linear permutations, then independently all 7! permutations for each assignment. Calculate H by checking each directed Hamilton ordering. Marked orbit sizes and H are:
56: H=171, representative orientation mask=0
56: H=171, representative orientation mask=1
8: H=189, representative orientation mask=8
8: H=189, representative orientation mask=15

Unmarked isomorphism collapses the paired marked orbits into just two classes, H=171 and H=189, with 112 and16 assignments respectively. This exact finite census does not claim that every regular seven-site tournament has a marked Fano system. It does establish that a complete Fano triangle bank is compatible with literal tournament orientations and that the marking carries chirality lost on forgetting it.

The arithmetic identities 168/24=7 and 168/8=21 are real, but their role as forbidden Hamilton values is not a consequence of the Fano structure. The [full versus selected conflict graph boundary](https://github.com/eliottcassidy2000/each-problem/commit/98bc90f79d9bcff8a33a3b50f27eadf9399c011b) supplies the relevant distinction: the seven marked triangles all pairwise intersect, yet the full cycle bank contains other cycles. This also parallels [Littlewood's marked Venn completion](https://github.com/eliottcassidy2000/each-problem/commit/8d0e6785bbb5dd8c8d03d86341c76b272d2cda6e), where an apparent conflict clique forces extra carriers.
