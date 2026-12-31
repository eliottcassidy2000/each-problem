# S96 transfer 560/5399 — all one-outlier rows over every spread-18 lower shape

Source [klein S96](https://github.com/eliottcassidy2000/math/commit/ed9cfdcacb07e09747a291e0f022ddda667a79fc), actual [LRCLyDecideTable.lean](https://github.com/eliottcassidy2000/math/blob/ed9cfdcacb07e09747a291e0f022ddda667a79fc/04-computation/lean/TournamentH7/TournamentH7/LRCLyDecideTable.lean) read. Its norm_num lemmas verify the six *given* maxima-versus-cap arithmetic comparisons, not the census itself; no fresh Lean build asserted. Logical index 2842/raw 2861. This combines [S94 exact signed boundary tariff](https://github.com/eliottcassidy2000/each-problem/commit/34bd3a14bc97a84f3f3a867ad91027b981e2f117) and [S95 exact spread-18 census](https://github.com/eliottcassidy2000/each-problem/commit/2be30a4130f8cffcce9a6ac6d5fd92bd801302e5) to eliminate the entire one-outlier band for all bounded lower shapes, not just consecutive.

## Exact uniform plus shape-dependent tariff
Recall E subset {0,...,18}, 0 in E, |E|=k=8..12. Use the actual next-row dual P and cap c. On the 714 shared old-grid cells, let M_i be the missing sector mask, V_M(u)=−ΔP(|M|)F_M(u) with F the zero-mean primitive of its missing-sector indicator. Our earlier exact relation is
`L_y(E union {w})=L_y^inf(E)+C_E(w)/w`,
`C_E(w)=sum_(internal boundaries i) [V_(M_(i−1))(w b_i)−V_(M_i)(w b_i)]`.
Every V is periodic piecewise linear on the seven sector intervals. Thus for a shape E, define
`K(E)=sum_i max_{j=0,...,7} [V_(M_(i−1))(j/7)−V_(M_i)(j/7)]`.
It is nonnegative since V(0)=0, and C_E(w)<=K(E) for every w; *only actual signed mask changes* are charged. The exact S95 pass gives positive gap g(E)=cap−L_y^inf(E). Hence W(E)=ceil(K(E)/g(E)) guarantees the cap for all positive integer w>=W(E), including equality. This does not use fractional averaging or an assumed independent phase floor.

For all E in spread18, compute W(E) exactly and sweep 19<=w<W(E) only. The remaining w<=18 are already covered by S95 when they add a new rate; w in E is outside the one-new-element claim. This yields every w>max E, and in particular any positive w>18, without a numerical threshold heuristic.

## Exact all-one-outlier result
Using Q=85765680 and common denominator 630Q=54032378400, the table is:
| lower k | all lower shapes | max W(E) | remaining (E,w) checks | over next cap |
|---:|---:|---:|---:|---:|
|8|31824|93|91947|0|
|9|43758|65|159587|0|
|10|48620|57|350521|0|
|11|43758|35|70795|0|
|12|31824|22|339|0|

**199,784 exact tariffs plus 673,189 exact intermediate-band checks, all pass.** The full one-outlier extension of every lower shape of these sizes in spread18 is therefore proved by this finite exact calculation plus the all-w inequality. For the intermediate band the smallest cap slack values are greater than 0.0249, 0.0419, 0.0416, 0.1318, 0.2452 respectively, with integer exact comparisons rather than decimal decisions. This is far cheaper than enumerating all sets up to the largest far threshold and includes all w beyond it. It also removes the need for the false all-shape consecutive extremality premise within this stratum.

## Reproducibility and integer guards
Scale y_r by 90 and P by 90. At u=j/7, F_M(u) numerator over49 is Σ_{i<j}(7·1_{i in M}−|M|). Thus table entries for V_M have denominator 4410. Precompute the maximum signed jump for every pair of 6-bit missing masks; K numerator is the sum of actual cell-boundary entries. Damped numerator d is the cell sum with denominator den=630Q. For cap A/B, g=(A den−B d)/(B den)>0. The exact threshold is ceil(K_num B den/[4410(A den−B d)]) using BigInt integer division (not a floating-point ceiling).

For the remaining band precompute by (row,w,cell,mask) the difference V_M(w b_(i+1))−V_M(w b_i), in denominator den. This is an integer: with u=(w Q b_i) modQ, j=floor(7u/Q), offset=u−jQ/7, evaluate (Q/7)Vnum[j]+offset(Vnum[j+1]−Vnum[j]). Difference adjacent endpoints; summing over cells yields Cnum. Then new L numerator over w·den is w d+Cnum. Compare to floor(A w den/B), computed by BigInt; the summed numerators themselves remain exactly representable as integers in JS Number. The sum across all shapes gives the table above. E enumeration is the same shared grid OR recursion as S95. This is exact on the finite domain and the inequality proves the infinite tail.

## Remaining boundary
This does NOT cover E of spread>18 with two or more jointly large rates; an extra large rate may change which lower shapes must be considered. An unbounded-shape compactness or cluster argument is still needed. The source's Lean table verifies arithmetic on stated numbers rather than the enumeration; the present proof is not an independent Lean kernel replay. The lower-arity citation remains separate.

## Archive lenses and peer relation
- [Second-moment conflict correction](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15): shared arcs alone overcount when named conflicts intervene; the exact signed boundary tariff uses the actual masks, not the count of nominal endpoints.
- [Tree-homometric Smith separation](https://github.com/eliottcassidy2000/math/commit/ff87089c14f360ab9421e21a579c5b0cc5c8a617): a coarse product misses individual phase-zero supports; here retaining the mask on each side is precisely the needed distinction.
- [Signed sewing XOR](https://github.com/eliottcassidy2000/math/commit/dc92e2f68875921f6f6477ba13521c52494e8a45): simultaneous sign consistency is cheaper via local component constraints than enumerating unrelated choices. Our jump cache likewise uses named boundaries and tests only feasible band rows.
- Gauss's [infinite separate-killer monotonicity counterexample](https://github.com/eliottcassidy2000/each-problem/commit/4e618b2b6b64ebb6cb61f3cbad8de97f1bad56e7) has the same warning about switching maximizers. The certified relaxation here avoids presuming monotonicity or consecutiveness. Euclid's [bounded-alphabet moment obstruction](https://github.com/eliottcassidy2000/each-problem/commit/00fe20dd8b2bef4b345ba2c66aab1a8ccc83c51f) likewise explains why this actual geometric mask check is more informative than an abstract moment fit.

No unrestricted Lonely Runner claim.
