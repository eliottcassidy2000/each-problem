# S60: all three true-wide k=8 floor exceptions disappear under one alternate quartic

Transfer codex:2026-06-20:S60. Actual [session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52998) and [source scanner](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_truewide_cap_floor_gate_codex_s60.py) read. The source separates cap_k from subadditive floor (k-6)/7 and has three genuine k=8 counterexamples to its *specific* old Bonferroni-four upper. The prior [S59 optimal quartic dual](https://github.com/eliottcassidy2000/each-problem/commit/eb06a0ccd58d1bc0c3255e7fb31ca9fc37c53146) supplies another fixed vertex f(t)=(t-1)(t-2)(t-4)(t-5)/40. Its expectation is V4=p0+p3/10+p6. This new result tests the sharper floor gate on the complete original staged boxes, not merely the exact cap.

## Exact finite theorem
Across all 51,816 true-wide primitive rows in the source's five boxes, the SAME fixed quartic satisfies V4 < (k-6)/7, including k=8. Exact maxima:
```
k  B  rows    old floor failures  V4 failures  max V4
8  18 16359   3                   0            1793/7350
9  18 27020   0                   0            40781/117600
10 16 3432    0                   0            7871/16800
11 16 3003    0                   0            10309/19600
12 16 2002    0                   0            631783/1051050
```
The exact count is the sum of the five displayed box sizes: 51,816. The source counterexamples and their corrected values:
```
(0,2,3,6,9,12,15,18)   73/252      47/200
(0,3,6,7,9,12,15,18)   2609/8820   217/900
(0,3,6,9,12,14,15,18)  2627/8820   1793/7350
```
All three corrected values lie below 2/7. Thus for these complete finite boxes the exact cap dividend is unnecessary even in k=8, and no adaptive selection among the six moment vertices is needed. This does NOT prove that the alternate quartic is sufficient at every height or for every true-wide row. In particular the consecutive k=8 AP is not true-wide and its alternate bound exceeds the floor, so the source's shape distinction remains meaningful.

## Replay
Use D=7*lcm(1,...,B) (at most 85,765,680). Enumerate E={0}+all (k-1)-subsets of [1,B], keeping gcd=1 and second largest >14. Precompute walls W_v={j D/(7v):0<=j<=7v} for each possible v; union and sort. For consecutive walls l,r, sector of label v is floor(7v(l+r)/(2D)) mod 7. Let N_j be total numerator lengths with exactly j missing inner sectors. Compare 7(10N0+N3+10N6) with 10(k-6)D. Compare the old bound using 7(N0+N5+5N6) and (k-6)D. This is exact integer arithmetic: all numerators, products and comparisons are below 2^53, and even the smallest nonzero midpoint rational difference from an integer is at least 1/(2D), much greater than one ulp of a quotient <=126. Counts above came from this independent integer-wall integration, not floating integration. The largest rows are as named from the replay:
```
[[8,[0,3,6,9,12,14,15,18],"1793/7350"],[9,[0,4,6,8,10,12,14,15,16],"40781/117600"],[10,[0,2,4,6,8,10,12,14,15,16],"7871/16800"],[11,[0,2,4,6,8,9,10,12,14,15,16],"10309/19600"],[12,[0,6,7,8,9,10,11,12,13,14,15,16],"631783/1051050"]]
```
The operation is a marked moment transfer: the prior archive's [S58 missing-state DP](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_state_transfer_dp_codex_s58.py) provides the needed p3,p6, rather than only the old p5,p6. The finite cap-floor exceptions become defects of a chosen dual observer, not yet physical obstructions to the floor. Littlewood's independent Transfer2393 positivity-tax result distinguishes this unrestricted moment dual from the Krawtchouk-positive subproblem. None establishes unrestricted LRC(14).
