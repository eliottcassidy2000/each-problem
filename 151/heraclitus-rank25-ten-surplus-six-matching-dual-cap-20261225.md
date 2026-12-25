# Rank25: the ten-surplus (6,2,4) mixture is impossible

2026-12-25 — conditional connected 12-site carrier, 36 edges split into twelve disjoint three-edge forests. This extends the [five-support price](https://github.com/eliottcassidy2000/each-problem/commit/3c02307c8772ef36139bfce6e51a6fced50f4190), but works even when the nonnegative surplus is strictly smaller than four per matching. It excludes one additional whole carrier mixture, not unrestricted Erdős #151.

Let A_i be the distinct balanced-cut classes of the six matching-menu supports, with multiplicities a_i summing to six, u≤6. Other menus have no degree-six monomial. If every balanced cut fails, the surplus e≥0 has sum 6·46+2·42+4·28−462=10. The [pairing-average identity](https://github.com/eliottcassidy2000/each-problem/commit/873d5a6ede4d8807389196dc060a64803016b2d4) is unchanged:
`(Ke)(A)=4 Σ_i a_i K(A,A_i)`, where K(A,B)=(-1)^t/binom(6,t), t=|A∩B|. Its diagonal is one and distinct entries are −1/6, 1/15, −1/20.

## Six-support pricing lemma

Write C=(K(A_i,A_j)) and w=C^(-1)1. For u≤6, C is real symmetric strictly diagonally dominant (off-diagonal absolute row sum ≤5/6). Interpolate C_tau=I+tau(C−I). For 0≤tau<1 no coordinate of w(tau)=C_tau^(-1)1 can first reach zero: at such a first zero let v≤5 be the number still positive. Summing their equations gives Σ w_i≤v/[1−tau(v−1)/6]≤5/(1−4tau/6). The zero-coordinate equation has left side at most tau·Σw_i/15<1. Continuity at tau=1 gives w≥0, sufficient even in the equality case.

Summing all equations yields W=Σw_i≤u/[1−(u−1)/6]≤36. The weighted kernel price P(S)=Σ_i w_i K(S,A_i) is 1 on the named cuts and at most W/15 elsewhere. Thus every cut has price ≤12/5. If W<36 the maximum price is strictly below 12/5.

If W=36, necessarily u=6 and every coordinate is positive: a vanishing coordinate would give W≤15 using only the positive rows. Equality in the sum requires every off-diagonal entry to be −1/6. Such six distinct unordered cut classes are a Johnson star up to complements: orient each relative to the first six-set so that it differs by one swap. Two swaps have folded distance one iff they share the removed or the inserted element. Pairwise such swaps therefore share a common removed element or a common inserted element; complement the latter configuration. Hence A_i=X∪{y_i}, |X|=5 and six distinct y_i, leaving one site z. (This configuration is actually impossible with disjoint literal matching menus: each needs two edges inside X, so twelve edges exceed ten.) Even without that edge-capacity check, an outside cut attaining W/15 would have intersection size 2 or 4 with all six A_i. Since these sizes differ by at most one, all are equal and the cut includes all y_i or none. In the former case it is the six-set of y_i, intersections 1; in the latter it is X∪{z}, intersections 5. Neither qualifies. Therefore for every bank of at most six distinct cuts, max_S P(S)<12/5.

## Contradiction and general quantitative scope

Multiply the exact K identity at named cuts by w_i and sum. Symmetry and Cw=1 give
`Σ_S e(S)P(S)=4 Σ_i a_i=24`.
But nonnegative e of total ten gives a strictly smaller value than 10·12/5=24. This contradiction excludes the (6,2,4) mixture without any enumeration of the physical menus. More generally any such carrier with six matching menus and nonnegative total surplus ≤10 is impossible. This proof does not exclude seven matching menus or the 24-surplus (6,3,3) mixture; those have different price budgets. No new assumption about connectedness or distribution of exceptional cuts was used.
