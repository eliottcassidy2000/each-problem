# Independent minimal strong crossing example with a common Hamilton cycle

The order-eight tournament with outgoing bitmasks `70,204,8,49,231,199,140,13` contains the named spine 0→1→⋯→7 and its closing arc 7→0. Toggle the two forward arcs 06 and 57. They strictly interlace along the spine (0<5<6<7), and neither meets an edge of the named cycle. **All four boards share that cycle**, hence all are strong. For Boolean toggle variables x,y respectively, their Hamilton counts are exactly
```
         y=0 y=1
x=0      185 259
x=1      175 245
```
Thus the polynomial is `(37−2x)(5+2y)`; both toggles change the count. This independently corroborates the collaboration's other eight-vertex witness (toggles 13 and 24), not a counterexample to the [transitive-baseline theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/aca1fc4da60c98ace38af815ba95f67c4b3911d3).

**Minimality in the fixed-spine, initially forward model.** Enumerate the free arcs of a fixed spine; compute H by subset DP, starting from one path for each singleton and appending along permitted forward transitions. For each increasing quadruple i<j<k<l, compare the four counts toggling ik and jl, considering baselines with both arcs forward. Require both single toggles to alter the count and test H00·H11=H10·H01. A board with the fixed spine is strong iff every prefix cut has a backward arc: any nontrivial SCC cut in a tournament is one-way and, because of the spine, is a prefix cut. The independent exact replay:

| n | Baseline and marked-pair tests | Product-independent and nonconstant | Strong |
|---|---:|---:|---:|
| 4 | 2 | 0 | 0 |
| 5 | 80 | 0 | 0 |
| 6 | 3,840 | 4 | 0 |
| 7 | 286,720 | 72 | 0 |

**One renewal pitfall.** Replace only unmarked vertex 2 by a nonempty transitive module of size t. For any permutation of the seven other vertices, choose occupied gaps (including both exterior gaps) occupied by runs of module vertices. An occupied gap must admit its two marked contacts; an empty internal gap must admit its direct arc. Grouping by the number of runs gives skeleton coefficients, and a fixed r-run skeleton has exactly r!·S(t,r) internal realizations, where S(t,r) is a Stirling number of the second kind. Here only one or two runs occur; the two-run coefficients in state order 00,10,01,11 are (103,101,147,144), obtained by the gap enumeration. Consequently with z=2^t−2 the determinant of the count table becomes −9z−15z², strictly negative for every t≥2. Appending a transitive clone without checking the additional run register does not preserve equality.

Archive parallels: [energy versus anchored relations](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L18783-L18793) separates visual shape from a signed invariant; [observer-category split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49151-L49160) distinguishes spine coordinates from the tournament itself; [finite defect island](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L71624-L71634) is a parallel for an exact local correction surviving a geometric test.
