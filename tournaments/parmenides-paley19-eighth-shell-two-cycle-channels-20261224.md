# Two shortest-support odd-cycle pack channels separate the Paley-19 flips

The [formal pack-weight EGF](https://github.com/eliottcassidy2000/each-problem/commit/9a3a33dccae245faa31fb96b6a212f7262f84e59) asks which pack channels can read the [eighth-shell distinction](https://github.com/eliottcassidy2000/each-problem/commit/eca5ed6723b36118fbcf2d8b70c1eba5fc2c8f74). For the two triangle flips a={0,1,2}, b={0,1,8}, both two-cycle shapes on ten occupied sites already separate. No claim is made that the full simple-cycle channel fails at all larger lengths.

For an unoriented set of labels U of odd size k, write W_T(U;t) for the sum of products of 1+t S_ij over cyclically ordered U (rotations once, the two orientations both). This is a formal weighting over all cyclic orders, not only orders which are directed in T. At t=1 it is 2^k times the directed cycle count; division by 2^k gives the same normalization used by the Walsh cycle polynomial. Each W is even in t and has degree at most k−1.

Compare b−a in the sum of W(U)W(V) over disjoint cycle supports of lengths 3 and 7 respectively, or unordered equal-size 5 and 5 respectively. At t=0,1,2,3,4 the two columns modulo 101 are

    (0,0), (85,93), (45,73), (64,32), (6,3).

Since their degree is at most eight, their exact reductions are **85t^8** and **93t^8**. Thus the shortest possible occupied support for degree eight within the two-cycle pack channel already suffices, and the sum 77t^8 is nonzero. For comparison, the single 9-cycle aggregate gives zero modulo 101 at the same five nodes. That last observation is a modular tie, not a proof of integral equality or of a universal p=1 tie. Nor does the two-pack read give the exact total Hamilton coefficient without the other lengths and pack sizes.

## Replay outline

Use each cycle's least vertex a as its start. For each subset R of larger vertices and its last vertex j, compute

    D({j},j) = 1+t S_(a,j),
    D(R,j) = sum_{i in R\{j}} D(R\{j},i) (1+t S_(i,j)),
    W({a}∪R) = sum_{j in R} D(R,j) (1+t S_(j,a)).

Work modulo 101; for 3+7 and 5+5 keep |R|≤6. Sum W(U)W(V) when U∩V is empty in the specified size bank and count equal-size unordered pairs once. The single 9-cycle control uses |R|≤8. The five squared nodes 0,1,4,9,16 are distinct modulo 101 and so give the exact polynomial of the stated even degree. This checks the separated pack channels, not a theorem that one motif determines their values on all DRT flips.

Archive lenses: [general-r OCF telescope](https://github.com/eliottcassidy2000/math/commit/2ec0342397eb05711cc155c4dfc81bbb75cce8e3) motivates keeping the pack size variable; [Walsh covering configurations](https://github.com/eliottcassidy2000/math/commit/3d72ca09cf120fafa1a9e2ad58cc6727ef5e689e) keeps the actual disjoint components; [cycle versus support counting](https://github.com/eliottcassidy2000/math/commit/4becf74b96ee944bc443456df7da13775be8937f) distinguishes a cyclic order from the occupied set. The calculation retains both.
