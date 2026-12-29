# Seven-phase strictness away from one rational grid

Source: [S10 dispatch](https://github.com/eliottcassidy2000/math/commit/bc2558aa929cd4154c6ad05fa93dbc0294cd642b). Its small cluster branch rests on pigeonhole. At the critical size seven there is a stronger marked inequality.

Take seven distinct integer offsets o_i and h=1/14. Sort the seven phase points o_i t modulo 1, including repeated points. Let G=max cyclic gap and e=G-1/7>=0. The allowed set of reference phases c for which ||c-o_i t||>=1/14 for all i has total length sum_j (g_j-1/7)_+, at least e.

Write d=gcd_i(o_i-o_1)>0. If e=0 the seven gaps all equal 1/7, so 7(o_i-o_1)t are integers; Bezout gives 7dt integer. Conversely at t=a/(7d) the points are equally spaced iff the seven residues a(o_i-o_1)/d mod 7 are distinct. Hence a critical seven-cluster has strictly positive phase interval except at the explicitly testable finite grid a/(7d), modulo 1. No continuum exceptional chamber remains.

Quantitative strengthening: sum of positive deviations g_j-1/7 is at most 6e (if any is nonzero at least one is negative); every cyclic partial sum of deviations has absolute value at most 6e. For any pair i,j their phase difference is a partial gap sum mod 1, so ||7(o_i-o_j)t|| <=42e. Therefore maximum pair phase discrepancy divided by 42 is a lower bound for both the widest safe phase interval and total safe phase mass. For <=6 offsets the simple uniform positive mass bound 1-k/7 already works. At seven the displayed lower bound is exact in vanishing set up to the residue test above.

For attachment to the polygon certificate, if a low-speed-safe time interval has positive length, select a rational t outside the finite grid and in its interior and the midpoint of a widest phase gap. Shrink around that point in both coordinates to attain a positive-width rational witness polygon, provided low-speed inequalities are strict there. This addresses a finite degeneracy obstruction, not all cluster census or peel cases of LRC14.
