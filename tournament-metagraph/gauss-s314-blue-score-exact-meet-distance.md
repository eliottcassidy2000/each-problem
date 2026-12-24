# S314: exact all-pairs distance in the blue score quotient

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session314_metagraph_constraint_algebra_20261113/BLUE_PROFILE_SUPPORT.md) proves the blue score-profile support is the feasible Young-box graph minus edges with both ends nonstrong, and distance to zero is area. We determine the full metric on distinct vertices.

For n≥3, m=floor(n/2), M=m (n odd) or m−1 (n even), take feasible nonincreasing integer profiles a=(a_1,…,a_m)≥0 with slacks D_r(a)=rM−binom(r,2)−Σ_(i≤r)a_i≥0. Strong means all D_r>0. Order profiles by coordinatewise inclusion, meet a∧b coordinatewise minimum. This is feasible since it belongs to the downward-closed feasible set. Strength is downward closed within the feasible set. Ignore loops (which cannot shorten distances).

**Theorem.** For distinct feasible profiles a,b, the distance in the actual blue *score quotient* is
d_blue(a,b)=Σ_i |a_i−b_i| + 2·1{a∧b is nonstrong}.
The extra two is exact, not an upper bound from routing via zero. It does not give class-level blue distance.

## 1. A tight prefix ends at a genuine corner

At the first tight prefix r of a nonstrong profile, D_{r−1}>0 for r>1 and D_0=0. If r<m and a_r=a_(r+1), D_r−D_(r−1)=M−r+1−a_r≤0 implies a_r≥M−r+1. Then D_(r+1)=M−r−a_(r+1)≤−1, impossible. Thus every equal run meeting index r ends at or before r. If r=m, the last value is positive: if a_m=0, D_m=D_(m−1)+M−(m−1) cannot vanish by first tightness, for n≥3 (also directly for m=1,n=3). Hence r is a removable corner in all cases. Removing any corner at index j≤r increases every slack D_i for i≥j by 1 and leaves earlier slacks positive. It yields a strong neighbor by the inherited support theorem.

## 2. Strong meet: exact box distance

Let c=a∧b be strong. If a is nonstrong with first tight r, then c has strictly smaller sum over the first r rows than a. There exists an excess row i≤r with a_i>c_i, equivalently a_i>b_i. At the last index j of its equal run, we still have a_j>b_j (b is nonincreasing), and j≤r by part 1. Thus we can delete that excess corner to obtain a strong profile still containing c. Delete all remaining excess boxes in any partition-compatible order. Every intermediate after the first deletion stays strong since strength is downward closed; if a starts strong the same monotone deletion works immediately. Do likewise from b to c. Reverse b's path and concatenate. This costs |a|+|b|−2|c|=ℓ1(a,b), and the universal box lower bound gives equality.

## 3. Nonstrong meet: exact two-box detour

If c is nonstrong, choose its first tight r. The equality of its prefix sum with the feasibility upper bound forces all coordinates of both a and b to equal c through row r: they dominate c but cannot exceed that prefix bound. Hence a and b themselves first become tight at exactly r, and both have a removable corner there. Delete the same box at row r in both profiles. The resulting a′,b′ are strong; the meet is now strong, and ℓ1(a′,b′)=ℓ1(a,b). By part 2, concatenating the two deletion edges and the internal geodesic costs ℓ1+2.

A path of length ℓ1 would have to make only coordinate changes toward its endpoint, so every intermediate profile would dominate c. Every feasible profile dominating a tight c is nonstrong: its tight prefix cannot gain any box because the upper bound is already saturated. No edge joins two nonstrong profiles. Therefore ℓ1 is impossible for distinct endpoints. All nonloop edges change rank/area parity, so the next possible length is ℓ1+2. This proves the exact correction.

This yields a simple metric algorithm: compute prefix sums of min(a_i,b_i) once; each tight wall decides the extra two. Any endpoints with a strong meet admit a geodesic through it; otherwise one common box is temporarily removed, and the resulting strong meet serves as the new corridor. In particular the strong subgraph is isometric to its ordinary Young-box metric, despite the full blue quotient not being induced in the full feasible lattice. The proof remains valid for even profiles where same-profile lines exist; such loops do not affect shortest paths.

Direct all-pairs BFS controls n=3,…,13: 195,926 unordered distinct profile pairs, all matching the formula. Corresponding profile counts are 2,2,5,6,15,19,48,64,161,223,557. The proof uses the archived all-order support theorem rather than extrapolating this census.

## Cross-index
- [S131 Zeckendorf carry boundaries](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S131.md): a named first tight prefix, rather than total area, owns the exceptional charge.
- [S164 canonical Boolean carriers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S164.md): reachability of a local move depends on a literal guard.
- [S265 context-uniform sorting](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S265.md): retaining an SCC condition avoids treating all score shadows as interchangeable named graphs.
- [Carousel clean-cut first-excess count](https://github.com/eliottcassidy2000/each-problem/commit/3ace8d0f2f05694ee147510c5a40959323a4dc2b) also isolates the first additional boundary charge, but on a different physical repair graph. Here the two-box detour is exact for the score quotient only.
