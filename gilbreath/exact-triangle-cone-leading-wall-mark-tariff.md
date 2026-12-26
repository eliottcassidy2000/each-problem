# Exact triangle-cone height relaxation on the actual prime-2 wall

This extends the [nonnegative fold-ledger push-down](https://github.com/eliottcassidy2000/each-problem/commit/5d94711b8a46bcc6565df1add2e356875cc72b9e) and [initial-gap two-height obstruction](https://github.com/eliottcassidy2000/each-problem/commit/9f3b11c6ff2e6e2af559e417bdd01207cc5462fc). The new witnesses use actual consecutive-prime input and actual interior heights; only the *linear relaxation* is different from the true absolute-difference recurrence.

## 1. The range-only backward convexification still fails

In the notation of the fold-ledger proof, q'(i,r)=a_r(i+1)+M(i,r+1)−a_r(i). Since M(i,r+1)>=|a_r(i+1)−a_r(i)|, we have 0<=q'(i,r)<=2M(i,r+1). Higher charges are zero, and lower ones are literal. Thus the simultaneous push-down obstruction remains valid even under the obvious local range relaxation 0<=q<=2a_next. The forward upper bound a_next<=a_left+a_right is not implied by that range and may fail.

## 2. Exact largest feasible triangle-cone envelope

For each triangle with entries a,b,c, impose all three inequalities a<=b+c, b<=a+c, c<=a+b, plus nonnegative integral values and the known binary parity of every site. Mark any supplied exact heights, assuming they come from a literal finite integer absolute-difference triangle. If the full raw input row is marked, all entries obtain finite upper bounds.

Start each marked entry at its known height, and all others at +infinity. Repeatedly replace each of the three entries by the minimum of itself and the sum of the other two whenever finite. This algorithm terminates because finite integer upper bounds are monotone decreasing and bounded below by the actual array; there are finitely many cells and all become finite by forward passage from the raw row. Every update stays at or above every feasible relaxed array by induction. Known entries cannot decrease. The parity of a finite sum of two entries agrees with the third, by the binary XOR relation, so parity is preserved. At the fixed point every triangle inequality holds. Thus the resulting array is the simultaneously largest feasible nonnegative integral array with the specified parities and marked heights. This is a min-plus closure, not just a sufficient upper bound. It does not enforce one of the three inequalities as equality (the real difference picks a specific equality).

Numerical illustration with actual gaps after prime2: at D=3, fixing the entire raw gap row and exact right antidiagonal allows leading heights (1,3,3,1) instead of actual (1,1,1,1). At D=4 and exact rows 0..2 plus right diagonal, the relaxed leading list is (1,1,1,3,1), again actual all ones. In general pointwise minimum of forward all-sums and backwards all-sums need not itself satisfy triangle inequalities; min-plus closure is needed.

## 3. Exact target tariff when all interior heights are fixed

More information does not cure this relaxation. Fix every interior entry of a literal triangle. Let a_t denote the leading wall, b_t the interior neighbor at row t (i=1), and fix any selected leading heights a_j including at least one anchor. Assume every supplied number is the actual value. Define the weighted distance along the leading path

    dist_b(t,j) = sum_{e=min(t,j)}^{max(t,j)-1} b_e.

The exact simultaneously greatest relaxed leading wall is

    U_t = min_{j marked} (a_j + dist_b(t,j)).

Indeed the local triangle-cone inequalities on the leading path are |a_(t+1)-a_t|<=b_t and a_(t+1)+a_t>=b_t. The first implies the displayed upper bound. The min of weighted-distance upper cones is 1-Lipschitz in dist_b by the triangle inequality, preserves the specified anchor values (actual feasible wall exists), and dominates that actual wall. Hence it also satisfies the lower-sum triangle inequality. Parity follows directly from the actual XOR relation at every step. This yields exact attainability of every upper bound together, despite every interior entry being fixed. No other triangle contains a leading entry.

If actual marks are all 1 and b_t in {0,2} (as in a verified Gilbreath prefix), then collapse all zero-weight edges. Each remaining component/node of the contracted path must contain a marked leading value1 in order to force its height1 by the triangle-cone relaxation. A missing component permits height>=3. With the two endpoint marks fixed and at least one positive-weight edge, the exact number of additional required marks is (# edges with b_t=2)−1. This is not a claim about how many measurements the true recurrence needs: given actual b_t in {0,2} and initial leading1, the nonlinear absolute update already proves every leading1.

## Exact actual-prime replay

Generate first 5,002 primes by sieve up to 60,000 (last 48,623). Take 5,001 consecutive gaps starting 2->3, i.e. D=5000 on the gap tape. Direct integer absolute differences give all 5,001 leading entries1. The neighboring column has 2,530 zeros and 2,470 twos across its 5,000 entries; there are 1,248 adjacent pairs of twos. Fix *all interior heights and both exact leading endpoints* at these actual values. The greatest relaxed leading height is 2,471, first occurring at depth2,511. Exactly 2,469 additional leading marks are required to force every relaxed leading cell1. An isolated leading a_t=1 can be changed to3 while all other cells remain actual whenever b_(t−1)=b_t=2 and t is unmarked.

The relaxation witnesses are integral, nonnegative, parity-compatible and match the actual consecutive-prime input, but are not actual absolute differences. The result specifies exactly what the linear convexification forgets. It does not prove Gilbreath false or exclude a proof using authentic signs/fold choices, arithmetic prime adjacency, or deeper named height information.
