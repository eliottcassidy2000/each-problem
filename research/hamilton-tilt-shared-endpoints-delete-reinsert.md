# The square-root Hamilton tilt survives a diverging number of collisions

The [logit CLT, partition function and total variation law](https://github.com/eliottcassidy2000/each-problem/commit/2da075513c4166b2c875ff2e66e4143f54cfcf93) hold verbatim under the weaker condition

    k→∞,   k^(3/2) log(k+1) = o(n).

For example k=⌊n^0.64⌋ is allowed. This is not merely a bound conditional on distinct endpoints. Large shared components need not be individually classified.

Generate iid continuous endpoint pairs rounded to n cells as there. Condition only on no loop and no repeated unordered edge, a loss of probability O(k/n+k²/n²)=o(1). Call a chord dirty if one of its endpoint cells also occurs on another chord. Discard **all vertices** of dirty chords. The clean reversed arcs remaining on the induced board form a matching. Every Hamilton path of an induced subtournament extends injectively to the whole tournament: insert each missing vertex in a fixed order just before the first path vertex it beats, or append if there is none. Deleting those labels recovers the original path. In particular one need not preserve any particular descending seam through insertion.

Let B(x) count original intervals covering x, D(x) count dirty ones there. By the matching lower bound on this induced board, with the at most 2k original marked cells charged separately, and by the [run upper bound](https://github.com/eliottcassidy2000/each-problem/commit/800c0b3489b3899cd011f1f618a3585bc9a90af5) (for the shared-endpoint version see the CLT proof),

    ∫log(1+B−D) − O(k log(k+1)/n) ≤ log H / n
      ≤ ∫log(1+B) + O(k log(k+1)/n).

The loss in the integral is at most 2log(k+1) ∫D/(1+B), by convexity of −log(1−z) compared to its secant on [0,k/(k+1)]. Now the key is to charge the **particular deleted interval covering x**, not a global count times a worst inverse height. Before conditioning, sum over ordered pairs i≠j. For q=2x(1−x),

* the probability i covers x and j hits either endpoint cell of i is ≤4q/n by conditioning on i;
* the remaining k−2 intervals contribute an independent binomial W at x, with E[1/(1+W)]≤1/((k−1)q).

As 1+B≥1+W, this proves E[D/(1+B)]≤4k/n pointwise for almost all x. Integrate and apply Markov; conditioning costs 1+o(1). Thus the lower-bound loss times √k goes to zero in probability. No restriction on the maximum degree of the random flip graph was used.

The deterministic upper bound still has o(1) scaled error; therefore the exponential-moment domination from the original tangent proof is unchanged. In particular for np/√k→t≥0, under H^p weighting the centered statistic √k(log H/n−log k−log 2+2) has Gaussian limit with mean t(π²/6−1) and variance π²/6−1. A sharper next step would be to retain the order-k log k correction from the marked cells and the descent-order count rather than bounding them separately.
