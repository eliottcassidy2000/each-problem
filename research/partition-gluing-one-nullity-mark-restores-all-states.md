# One marked nullity read restores every invisible boundary state

Use the [partition gluing transform](https://github.com/eliottcassidy2000/each-problem/commit/266c2cbfe28e40d8619af7a874b4ead63ffb2e68) for an independent random edge set on a graph G with t terminal vertices. Work over the reals. Write ν for graph cycle-space dimension, b(P) for the number of blocks of a terminal partition P, and w_P(q)=E[q^ν 1_{partition=P}]. The edge probabilities are held fixed. For each partition Q glue on a deterministic spanning forest of its blocks, with fresh internal degree-two vertices if needed to keep the graph simple. Write Y_Q(q) for the expected q to the nullity of that glued graph.

**Theorem.** At any fixed positive integer r, knowing the two vectors

    Y_Q(r),         E[ν_glued r^ν_glued] = r Y'_Q(r)

over these contexts determines every w_P(r), even if r<t and the unmarked matrix is singular. No values at other alphabet sizes and no knowledge of w'(r) are required. This is one extra kind of observation per context, not an assertion that ordinary external forest coefficients alone provide it.

Indeed, for Z_PR=1[P refines R] and D_PP(q)=q^(−b(P)), the previous factorization gives

    Y(q) = q^t D(q) Z diag((q)_{b(R)}) Zᵀ D(q) w(q).

Here (q)_k denotes the falling factorial. Transform the measured jet by the invertible left factor to the jet of U(q)=Z^−1 D(q)^−1 q^(−t)Y(q). Each coordinate is (q)_k V_R(q) with V=ZᵀDw. If k≤r, read V_R(r) by ordinary division from U_R(r). Otherwise the zero is simple:

    V_R(r) = U'_R(r) / [r! (−1)^(k−1−r) (k−1−r)!].

The term with unknown V'_R vanishes identically at this evaluation. Invert ZᵀD to finish. This proof even works after a common differentiable nonzero scalar rescaling of all context values, recovering relative masses. If only log derivatives and ratios Y_Q/Y_discrete are observed, differentiation of the ratios recovers precisely that rescaled jet.

## A direct binary statistic

For t=3 order the contexts as discrete, the three pairs, all connected. Put v=(2,−1,−1,−1,1). The gluing matrix M(q) has first row and column all ones; its pair submatrix has q on the diagonal and one elsewhere. The last row has the three pair entries q and final entry q². Thus

    vᵀ Y(q) = (q−1)(q−2) w_all(q).

Consequently the all-connected mass **itself**, not just a separation, is

    w_all(2) = 2Y'_discrete(2) − Σ_pairs Y'_pair(2) + Y'_all(2).

Or use the same signed sum of the total-nullity weighted reads and divide by two. There is no internal derivative contamination, even when the hidden graph has many cycles.

For example, take the equally weighted terminal triangle with edge probability 1/2. Then w_all(q)=(3+q)/8, so the binary signed derivative gives 5/8. A star with all arm probabilities sqrt(2/3) and a pendant fair triangle has the same binary context vector, since its total mass is also 9/8 and each normalized pair probability is 2/3. But its all-connected mass is (9/8)(2/3)^(3/2) ≠ 5/8. Hence the extra observation is strictly stronger even on physical networks. For all t>3 append isolated terminals to exhibit the same binary failure on ordinary reads.

The argument extends by formal series division: order j+1 data recover order j hidden derivatives at every blind coordinate. At visible coordinates no order is lost. The extra read sees total **internal plus external** nullity, and hence is a real change of the observation rules. A vanishing ordinary read by itself would not justify dividing or inferring nullity of a probability event.
