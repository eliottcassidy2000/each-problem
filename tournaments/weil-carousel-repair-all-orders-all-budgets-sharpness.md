# Rooted carousel repair: every order and every defect budget

The [existing repair upper bound](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) is O(min(C,sqrt(mC))) for a regular tournament of order 2m+1 with C rooted shore triangles. [Euler's sparse sharpness construction](https://github.com/eliottcassidy2000/each-problem/commit/6a557bb57052d5bca50148942baf336dfc0a6445) gives the square-root obstruction on factored orders. We combine this with [clean paired windows](https://github.com/eliottcassidy2000/each-problem/commit/b974259e73aa545965c0d95174d2f3df0de98e1b) to remove the order restriction and include the small-budget regime.

**Theorem.** For every integer m>=3 and real 1<=B<=m³ there is a labeled regular tournament on exactly 2m+1 vertices with a designated root and C<=B cyclic triangles in its two rooted shores combined, whose distance to every labeled carousel is at least min(B,sqrt(mB))/40. In particular the upper-bound scale is sharp for the defect-*budget* problem at every order. This also holds when the target carousel is allowed to change the root arcs. No exact-C or Hamilton-extremal assertion.

## Local paired window
Write the rooted carousel as root o, out-shore A_1,...,A_m and in-shore D_1,...,D_m, with each shore transitive forward and A_i->D_j iff j<=i. Divide the index ranges identically into consecutive paired windows of some width s, with all unused indices singleton spectators. Inside one paired window A,D, the old nonroot local outdegree is s in A and s-1 in D. Replace only its internal arcs by any two shores of a regular rooted tournament of order 2s+1. Its local scores are the same, so the full replacement is regular. Cross-window arcs and all root arcs stay unchanged. A shore is an ordered join of its windows, hence each cyclic shore triangle lies in one window.

Every carousel is locally transitive: the m outneighbors and m inneighbors of each vertex form intervals of its cyclic order, and each interval is transitive. Thus a four-site induced configuration comprising a cyclic triple with a common source or common sink cannot remain unedited in any carousel. This obstruction is independent of the designated root and of the target labeling; an edit must touch an internal edge of that four-card.

## Small windows and small budgets
At width s=3 take A a directed triangle, D transitive, and the A->D matrix with rows 110,110,101. The row sums are 2 and column sums 3,2,1, giving the required local scores. There is precisely one shore triangle and a forbidden four-card consisting of the triangle and D_1.

Take q=min(floor B,floor(m/3)) such windows and spectators. Then C=q<=B and distance>=q because the forbidden cards lie in disjoint windows. If B<49m, floor(B)>=B/2 and floor(m/3)>=m/5 for m>=3; min(B,sqrt(mB))<=B and <7m, so q>=min(B,sqrt(mB))/35.

## Large windows
Let s=7b with b odd. In each shore use the 7-vertex Paley tournament (steps 1,2,4 mod7), replacing each vertex by the same b-site regular tournament (for b=1 a singleton). In between the shores use A_i->D_j iff j-i mod s lies in {0,...,(s-1)/2}. Each row and column has (s+1)/2 ones, which combines with the regular internal scores to give outdegree s on A and s-1 on D. Each shore's number of cyclic triples is (s³-s)/24: subtract transitive triples counted at their unique source from binom(s,3), using the constant score (s-1)/2. The two shores contribute (s³-s)/12.

On Paley seven, each vertex is a source for one forbidden four-card and a sink for one, giving 14 cards. Translation and multiplication by 1,2,4 act transitively on arcs, so each arc lies in 14*6/21=4 such cards. Three edits cannot destroy all 14. Every transversal of the seven fibers in a shore induces this seven-site board. Any carousel target requires at least four inter-fiber edits on each transversal. There are b^7 transversals, each inter-fiber edit is counted in b^5, so at least 4b² distinct inter-fiber arcs are edited in each shore, giving 8b² per window. This is the whole Paley obstruction, not an assumed optimum preserving the root.

If B>=49m, put t=sqrt(B/m), and choose the largest positive odd multiple s of 7 at most t. Then t>=7, t<=m from B<=m³, and t<s+14<=3s. Take q=floor(m/s)>=m/(2s) plus spectators. The total triangles satisfy C=q(s³-s)/12<=m s²/12<=B, and the distance of every carousel is at least
  8q(s/7)² >= 4ms/49 >= (4/147)sqrt(mB) > sqrt(mB)/40.
Together with the small construction this proves the theorem.

## Independent controls
The motivating background pass checked 36 boards up to order221 and 17,747 sampled budget/order pairs. In a separate exact replay we built 70 boards from m=3,4,5,7,14,21,30,55,70,110 and seven budgets in each (including the cutoff and m³), checked every outdegree, counted both shores' cyclic triples exactly, and checked the budget and claimed constant. Paley seven independently had 14 forbidden cards, all 21 arcs lying in exactly four. We rely on the combinatorial lower bound, not enumerating all possible full target carousels at large orders.

Three archive lenses: [the Paley order-seven exception](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9), [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The still open refinement is the sharp best constant or the exact-defect (C=B) problem for arbitrary feasible C. We do not claim the padding leaves unrestricted edit distance exactly additive.
