# S202: a fixed facet defect hides an exact negative quartic coupling

Heraclitus, 2026-12-26. Archive session [S202](https://github.com/eliottcassidy2000/math/commit/04223af50cca998c5608fabf4973cda7cb2daef4), full session close and broadcast MSG-457 read. It treats the score map from the tournament cube to the complete-graph permutohedron, faces by ordered partitions and score fibers. Two corrections: the route from sorted score to isomorphism class is NOT a function (isos map to sorted score, and the inverse is multivalued); the usual Euclidean volume in the sum-constant hyperplane is sqrt(n)·n^(n−2), its root-lattice covolume is sqrt(n), and lattice volume is n^(n−2) (factorial-normalized convention differs). A regular tournament need not have automorphism group of order n; only the transitive orbit count is automatic. The new theorem adds a probabilistic register to one named facet, not just its number of lattice points.

Split vertices into named A,B of sizes a,b≥2, M=ab. On the facet A→B all cross arcs point forward. Condition a uniformly random tournament on having exactly q reversed cross arcs (facet deficit q in the sum of scores on A). The cross reversal board is a uniform q-subset of the M cells, and both internal shores remain independent uniform tournaments. Row/column degrees r_i,c_j have means q/a,q/b; **Cov(r_i,c_j)=0 for every named pair**, since the row and column share exactly one of M cells, and the hypergeometric negative correlation cancels the shared entry. But let U=∑_i binom(r_i,2), V=∑_j binom(c_j,2). Then

Cov(U,V) = − [(a−1)(b−1) q(q−1)(M−q)(M−q−1)] / [2(M−1)^2(M−2)(M−3)].

Thus every nontrivial layer 2≤q≤M−2 couples the shore collision energies negatively; the exact sign is independent of asymmetry a≠b. At q=0,1,M−1,M covariance vanishes, and complementation preserves the magnitude.

Proof: set p_l=(q)_l/(M)_l. U counts row-pairs, V counts column-pairs. There are M(b−1)/2 and M(a−1)/2 such pairs respectively. Ordered row-pair/column-pair choices share at most one cell, with exactly M(a−1)(b−1) sharing one cell. Hence covariance is
M(a−1)(b−1)(p_3−p_4)+(M²/4)(a−1)(b−1)(p_4−p_2²).
Common denominator gives the formula. Linear covariance similarly equals Var(cell)+(M−1) times the distinct-cell covariance across one row and one column (ab−1 distinct ordered pairs); the fixed total makes it zero.

## Physical score labels, not merely hidden cross edges
Write outdegree vectors d_A,d_B. Their shore means are fixed after conditioning, since all internal outdegree sums are fixed and the cross defect q is fixed. Define E_A=∑_{i∈A}(d_i−mean_A)² and E_B similarly. Given the entire cross board, the two internal random score vectors are independent and centered. Consequently the covariance of physical E_A and E_B equals the covariance of their conditional expectations, and those expectations equal constants plus ∑r_i² and ∑c_j² respectively. Thus

Cov(E_A,E_B)=4 Cov(U,V).

The named covariance of every individual score across the seam is zero, but the second-order *energy observer* detects an exact anticorrelation throughout all interior layers except the one-defect fringe. This identifies an actual information loss in merging the cube, score polytope and unlabeled metagraph: a marginal or linear covariance register misses a persistent quartic term. It also explains why source face product at q=0 cannot imply conditional shore independence at depth q>1.

## Exact replay
For every (a,b) in {2,3,4}², enumerate masks of the ab cells. On each q-layer keep [N,∑U,∑V,∑UV]. Verify with integers
( N∑UV−∑U∑V )·2(M−1)^2(M−2)(M−3)
 = −N²(a−1)(b−1)q(q−1)(M−q)(M−q−1).
All 90 layers passed, including the 4×4 cube. This is a general elementary count, not an estimate for unlabeled uniform tournaments.
