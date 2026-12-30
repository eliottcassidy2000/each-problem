# Joint phase-free tail fence

Source: [S14 full build audit](https://github.com/eliottcassidy2000/math/commit/5b494071ada5f9d598af5b4bf7f23055798612f5). The historical build is conditional on hfloor and hpartA; a green build does not discharge either. This is a new exact local lemma, not the entire LRC14.

Let I have length L, h in (0,1/2), and each runner v in the core have ||vt|| >= h throughout I. For any w>0 and shift alpha, write wL=j+r with j integer, 0<=r<1. The *maximum* over alpha of the bad measure on I for ||wt+alpha||<h is

    B_w(L)=(2hj+min(r,2h))/w.

Proof: decompose I into j full periods and a residual arc on the unit circle. The residual arc intersects the bad arc in at most min(r,2h), attained by nesting the shorter arc in the longer. Thus for arbitrary tails w_i, irrespective of correlations and arbitrary shifts, if sum_i B_{w_i}(L)<L, there is a common positive-measure safe set. The explicit lower measure is L-sum B. This is stronger than a bound using independent phases or whole-period costs. Since min(r,2h)-2hr <=2h(1-2h), a sufficient condition for s tails is

    (1-2hs)L > 2h(1-2h) sum_i 1/w_i.

At h=1/14 and a symmetric core margin epsilon with max core speed V, take L=2epsilon/V. For s<7, suffices sum 1/w_i < 7(7-s)epsilon/(3V). For s=1 even equality wL=2h suffices for a point (closed safe set). This explicitly price-tags the joint fence without paying separately for each later perturbation. The exact residual formula can be evaluated with rational arithmetic; it does not require independence or the full HNF leaf list.

For comparison, a greedy antipode proof can fail when two comparable far speeds create a joint constraint; the interval union bound succeeds for simultaneous sufficiently far tails. Neither test implies that every remaining HNF class has a safe interval.