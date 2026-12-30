# Transfer 1760 (Opus S519): exact all-owner gap race and terminal spline

Source [S519 / THM-387](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58870-L58879) proves right-gap monotonicity and left-gap antitonicity between wraps. Its simplified no-swap race was explicitly insufficient for certain wall/owner changes. The following exact race evaluates all those changes without sampling, including simultaneous equality contacts.

Let v_i be distinct positive integers. On any open wrap cell (s,t), write f_i=floor(v_i u), constant in the cell. Define

    A(h)=max_i (f_i+h)/v_i, B(h)=min_j (f_j+1−h)/v_j.

At h=0, A(0)=s and B(0)=t. For h>0, A(h)>s and B(h)<t due to the runners wrapping at the respective ends. The complete safe set on the cell at threshold h is [A(h),B(h)] if A≤B, empty otherwise. Thus the exact maximum on this cell is

    H = min_(i,j) [v_i(f_j+1)−v_j f_i]/(v_i+v_j).

Indeed A(h)≤B(h) iff every lower bound is ≤ every upper bound; rearrange each pair inequality, including i=j, which enforces H≤1/2. H is positive since the cell's interior has strictly positive margins. At h=H the interval degenerates to one unique phase U; if (i,j) attains the minimum then

    U=(f_i+f_j+1)/(v_i+v_j).

All pairs achieving the minimum identify precisely the Cartesian product of clockwise and counterclockwise limiting owners. This covers owner swaps and multiple binding runners. A global maximizing phase is attained in one of these finitely many cells (wrap points have gap zero), with rational denominator at most 2 max v. A lonely witness at threshold 1/n is equivalent to some cell having H≥1/n; this gives the exact all-owner form of the source's race. It is not a proof that such a cell exists for every speed vector.

## Terminal tail and equality cells
Within this cell the safe mass is

    M_cell(h)=max(0, min_(i,j) [ (f_j+1)/v_j−f_i/v_i − h(1/v_i+1/v_j) ]).

Before H this is a nonnegative decreasing piecewise-linear concave function, the lower envelope of linear constraints. Just below H it is exactly (H−h) times the **minimum** reciprocal sum 1/v_i+1/v_j among the minimizing pairs at H. Proof: all other affine constraints have strictly positive slack at H, and the tied constraints have slope magnitudes given above; the smallest value just below H uses the smallest slope magnitude. Thus in a tie one selects the fastest binding runner on each side for the terminal mass slope, while retaining all ties for deciding closed existence. Summation over cells gives the exact global piecewise-linear mass curve. There are as many isolated top phases as wrap cells attaining the global maximum. Close to the maximum, the global slope is the sum of those cells' terminal slopes; a zero-measure witness at the exact threshold is not missed.

This explains the all-threshold [additive-return](https://github.com/eliottcassidy2000/each-problem/commit/ecf3a71a9b2c2b03a4ffb716b710b8a63b7b8609) and [1,3,q](https://github.com/eliottcassidy2000/each-problem/commit/c1b4a0bcde4b4c50b7d0df5194c0ae7ee39033ed) terminal slopes as actual pair reciprocal sums, rather than extrapolating slopes across owner changes. At an AP equality phase the cell has A=B and no positive mass.

Three archive lenses: [S519 directed gap flow](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58870-L58879), [gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), and [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The previous [S518 first-pass embryo comparison](https://github.com/eliottcassidy2000/each-problem/commit/6c1c458917eff08de539160b0c167564a6acfc4a) is one particular anchored version of this min/max envelope. The exact race is finite and complete for a supplied speed bank, not yet a uniform lower bound.
