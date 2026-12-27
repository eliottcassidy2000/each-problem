# The nine-site joint twins do not revive under a single transitive clone

The two eight-site founders have masks (out-neighbor bit sets, zero based)

    A = [4,17,26,35,105,135,47,95]
    B = [4,9,74,49,135,23,59,111].

Doubling vertex 7 in each yields strong nine-site tournaments A',B' with masks

    A' = [4,17,26,35,105,391,47,351,95]
    B' = [4,9,74,49,391,23,59,367,111].

These have the same two marginals: I=1+141x+48x² and F_q=q⁹+30q⁷+186q⁵+232q³+26q, but different joint odd-cycle packs. For K(x,z)=sum x^(number of cycles) z^(number of unused vertices), their difference (A' minus B') is −xz(x−2z)(z²−1).

**All-size obstruction.** Replace any one vertex of A by a transitive t-vertex tournament and any one vertex of B by another transitive t-vertex tournament. For t≥2 the only joint-marginal hit is at t=2, with marks (7,7). In fact all other choices disagree already on F_2. For the two nine-site boards A',B', no pair of marks at all gives an F_2 hit at any t≥2. This excludes later reappearance, not just renewal at the next size. It is a claim about these specific two pairs, not arbitrary simultaneous multi-fiber replacements.

## Exponential certificate

F_2(T)=sum_{S⊂V} H(T[S])H(T[V−S]), using H(empty)=1. This follows by expanding each Hamilton count as a sum over disjoint directed odd-cycle packs, with weight 2 per cycle (the Rédei–Berge identity), and assigning an independent color to every uncovered vertex and every cycle.

Fix an order of one color's old vertices other than the marked one (the remaining board is called the old board). Each internal gap with an old arc in the correct direction may stay empty; if its left vertex points to the marked vertex and that mark points to its right vertex, it can also carry a nonempty run of clones. When the old arc is backwards, a clone run is required and the same two contact tests must pass, or else the order contributes nothing. The first gap accepts clones iff the mark points to the first old vertex; the last gap accepts them iff the last old vertex points to the mark. There is one optional gap if the old order is empty.

In each gap the clone run is forced to be increasing. For an old order with r required and o optional gaps, its contribution for j named clones is the number of assignments of those clones to the admissible gaps hitting each required gap. Inclusion–exclusion gives sum_{h=0}^r (−1)^h binom(r,h)(r+o−h)^j, using 0^0=1. For the two colors, sum over subsets of the old board and then over all partitions of the t clones. The binomial theorem convolves gap bases b,c to b+c. Thus F_2(t)=sum_g a_g g^t exactly for every t. In these two pairs all bases above 5 vanish.

Rows below correspond to the inflated mark, columns to bases 0 through 5. All four matrices follow by the stated gap inclusion–exclusion.

    A
    0,-358,144,1322,0,0
    34,-122,-292,902,474,0
    28,-2,-892,542,924,72
    14,-54,-224,530,582,96
    20,290,-936,-326,1284,264
    22,50,-984,530,966,72
    16,-114,28,838,360,0
    0,-370,108,1350,0,0
    B
    0,-286,0,1394,0,0
    24,-154,60,862,336,0
    28,230,-1212,46,1308,144
    20,110,-828,294,1020,96
    22,58,-976,426,1038,72
    8,-14,-208,586,552,72
    10,-118,-384,962,474,0
    0,-358,96,1354,0,0
    A'
    0,-1186,504,4130,0,0
    98,-342,-728,2774,1422,0
    56,-110,-2416,1646,2784,216
    26,30,-1040,1034,2190,480
    0,1014,-2168,-2366,4008,1320
    -70,1878,-2864,-4934,5646,1656
    48,-150,-560,2094,1800,0
    0,-370,216,4050,0,0
    0,-370,216,4050,0,0
    B'
    0,-982,96,4334,0,0
    60,-386,248,2642,1044,0
    68,446,-3216,274,3804,432
    32,510,-2264,-510,3840,480
    -70,1906,-2728,-5418,5934,1656
    16,122,-768,934,2256,360
    30,-142,-1488,1950,2370,0
    0,-358,192,4062,0,0
    0,-358,192,4062,0,0

To replay the infinite exclusion, subtract each pair of rows, let m be its largest nonzero index, and increase T from 2 until

    |a_m| m^T > sum_{g:a_ga_m<0} |a_g| g^T.

Once true, divide by m^T to see it remains true for all later integer t. The greatest T is 14 for A,B and 16 for A',B'. Checking exact integer powers for 2≤t<T gives just the stated (7,7,2) equality. An independent subset-cycle DP checks all four source matrices' F_2 values for t=1,2,3,4 and checks the nine-site polynomials. In the DP, count odd cycles on each vertex subset by fixing its least vertex and building paths; the pack on any exact support has a unique cycle containing its least vertex, so sum over that cycle and recur on the complement.

## Cross-index

- [Named endpoint debt](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L39723-L39733): endpoint constraints are separate from the ordered interior; the two exterior gaps must have their own contact tests.
- [Apex majority-shift guard](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48614-L48625): one forbidden class can consume many lifts, the analogue of a backwards seam requiring a run rather than just offering one.
- [Staircase full independence polynomial](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61292-L61303): keeping the full cycle-pack support distinguishes even tied marginals. The present all-size exclusion instead needs only one color evaluation.
- [Earlier eight-site joint ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/a98b8b9beab45568fdbe0632dbc3c41a0d42b04b) is a different seed pair. [Contextual run profiles](https://github.com/eliottcassidy2000/each-problem/commit/d4c4bfa9b358e31ae179f50d824966f42bea84c9) retain the partition information rather than just the one-apex marginal.
