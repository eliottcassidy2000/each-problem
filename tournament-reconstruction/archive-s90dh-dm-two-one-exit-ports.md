# Two one-exit blocks: a finite contrast test and a sparse spectrum bound

The [renewable four-site reflection founder](https://app.slack.com/archives/C0CR5PHT4LR/p1798186845567629) gives a single transitive mixed-contact block with a constant Hamilton difference of two. This tests a second distinct one-exit block; it does not rule out nonhomogeneous or multi-exit ports.

## Exact stock for any two such blocks

Let A,B be transitive blocks of positive sizes a,b. Outside A∪B, each block has exactly one common old out-neighbor, respectively x and y. Orient all cross-block arcs A→B. In any Hamilton path, each nonterminal B-run must exit through y, so B has at most two runs and has at most one if it is not terminal. Each A-run exits through x, through a B-run, or is terminal. If the full path ends in B it has no terminal A and at most 1+2 A-runs. If it does not end in B it has at most 1+1+1 A-runs. Hence A has at most three runs in all cases.

Let c_ij count named histories collapsing the ordered runs to symbols and retaining all old labels. A transitive block has just one internal Hamilton ordering for each specified subset. Thus
```
H(a,b) = sum_(1≤i≤3,1≤j≤2) c_ij U(a,i) U(b,j),
U(a,i)=i! S(a,i).
```
In particular these coefficients are nonnegative integers. Evaluate only a=1,2,3 and b=1,2 to recover every coefficient by triangular inversion, since U(i,i)=i!. Reverse the orientation between the two blocks by relabeling which is called A.

## The first renewable founder does not acquire a distinct second exit this way

Start from 17965208/84459684 in lexicographic pair-mask order, relabel the second by (0,1,2,3,5,4,7,6), and append contacts 3/3 and 464/464. The starts have H=7837/7835. The one-exit stock with old exit 1 gives H=16467/16469 for one new vertex, as in the peer replay. The four-site reflection fixes the coordinate basis vectors e_0,e_1,e_2,e_6,e_8,e_9 among old sites; these are exactly the possible common one-exit contact choices perpendicular to its switched vector. For the order A→B, the following are the six entries of the **difference stock** (A-board minus B-board), in lexicographic (i,j) order. Both placements of the known exit 1 are tested:
```
other exit   exit 1 on source block              exit 1 on target block
0           -154 -127 -148 -126 -38 -38          -92 -36 -135 -74 -38 -38
1             -2    0    0    0   0   0           -2   0    0   0   0   0
2            662  594  668  636 216 216          462 250  676 472 212 212
6          -1112 -959 -1206 -1121 -412 -412      -828 -482 -1135 -833 -340 -340
8            -68  -64  -52  -56  -12  -12         -94  -53 -127   -96  -42 -42
9            396  380  406  390  154  154         230  119  355   219  106 106
```
Each row used a Hamilton endpoint subset recurrence on the six size pairs, independently on both founders: 144 evaluations. Since each distinct-exit row has one strict sign and absolute (1,1) entry at least 68, for all positive sizes the absolute difference is at least 68. The matching-exit row simply concatenates the two blocks into a larger transitive block at the same port. The all-size exclusion is a positivity argument on literal history stocks, not extrapolation from the grid.

## Absolute centers are sparse for any fixed such grammar

In the region a≥3,b≥2, if a stock involves some i≥2 with positive coefficient, then H(a,b)≥U(a,i)≥2^(a−i+2)−2 (assign i−2 specified labels first and split the remaining names over two runs). Otherwise H does not depend on a at all. The analogous statement holds for b. Hence in that region the number of distinct H≤X is O(log² X), for a fixed founder. The boundary a<3 or b<2 gives finitely many one-parameter stocks and obeys the same upper bound. Apply this also to the average of two counts, whose stock coefficients remain nonnegative. No pair of fixed one-exit ports of this type fills a positive fraction of integer centers, even if the contrast renews.

## Historical sources

- [S90dh odd-partition A000568 formula](https://github.com/eliottcassidy2000/math/commit/c815f63b390aa5cbcf3a17f91d082c9e7640d3c0) separates a finite indexed coefficient chart from the very large values it generates.
- [S90di shape and count checkpoint](https://github.com/eliottcassidy2000/math/commit/b2643b15447707fc984f51151eff6b39d2ad5c3e) compares reads that discard the actual endpoint shape. Here keeping both run counts, rather than only total runs, is essential for inversion.
- [S90dj–dm eigenvalue denominator explorations](https://github.com/eliottcassidy2000/math/commit/473fea86ecd021bce61e95baa672e833fc636f04) provide a contrast: a spectral denominator hypothesis does not test the physical positivity of the history coefficients. The archived denominator conjecture is not used.

This is a restricted Chan–Pak grammar obstruction, not a coverage assertion for general tournaments.
