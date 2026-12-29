# Two physical projected five-tournament orbits cannot form a spherical 4-design

Follow-up to the regular frame and the peer's [fourth moment spectrum](https://github.com/eliottcassidy2000/each-problem/commit/4a78ebb5c8f54601c54922388ebe7beef699b190). Specify the natural physical family: take any of the 12 tournament isomorphism classes on five sites, project the labeled arc signs orthogonally onto the six-dimensional circulation space, normalize to unit length, and include converse if desired. Weights are uniform within each chosen orbit.

**Result:** no mixture of one or two of these complete projected orbits is a spherical 4-design. Two fourth-order moments suffice for an exact exclusion.

Orient the incidence B as +1 at smaller endpoint and −1 at larger. For a sign vector x, put y=5x−BᵀBx. Since BBᵀ=5I−J, y is five times the orthogonal cycle projection. For each orbit representative r, define A=E[(y_01/||y||)^4], D=E[(y_01 y_02/||y||²)^2]. The sphere's targets are A=9/400 and D=11/1200: using P=I−BᵀB/5 and dimension6, diagonal P=3/5, incident entries −1/5, the fourth moment tensor is (P_ij P_kl+P_ik P_jl+P_il P_jk)/(6·8).

Exact table: each row stores (numerator A, numerator D, common denominator) by enumerating distinct labeled masks of the representative; all orbit norms are equal:
| mask | A num | D num | denom |
|---:|---:|---:|---:|
| 0 | 4920 | 2360 | 300000 |
| 2 | 7848 | 2984 | 324000 |
| 4 | 46776 | 20408 | 2028000 |
| 5 | 7848 | 2984 | 324000 |
| 8 | 97656 | 29048 | 3468000 |
| 9 | 46776 | 20408 | 2028000 |
| 10 | 74616 | 30328 | 3468000 |
| 11 | 7848 | 2984 | 324000 |
| 12 | 84024 | 52792 | 5292000 |
| 40 | 35688 | 12904 | 1764000 |
| 41 | 84024 | 46392 | 5292000 |
| 76 | 15000 | 15000 | 1500000 |
Replay pseudocode: for each r in the mask list, generate the set of all 120 relabelings. For each b form x∈{−1,1}^10, compute y as above; sum y_01^4 and y_01²y_02² and divide both by the orbit size times (Σy_e²)^2. Including converse leaves these moments unchanged.

For two candidate rows i,j a necessary condition is collinearity of the residual vectors about the target. Clear denominators separately and put u_i=400 A_num−9 denom, v_i=1200 D_num−11 denom. Test u_i v_j=u_j v_i. All 66 distinct pairs fail except {2,5},{2,11},{5,11},{4,9}; these exceptions have identical nonzero residual moments, so no convex mixture works either. No single row equals the target. This proves the claimed two-orbit obstruction by integer arithmetic, not a numerical optimization. More than two physical orbits, unconstrained orthogonal rotations of a frame, and higher n are different questions.
