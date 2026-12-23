# Diagonal growth: exact products on separated defect intervals

Source: [math Session 222, shell report](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session222_tiling_recursions_20261107/shells/REPORT.md). Its single-one formula and distinction between source/sink extension and anchored diagonals extend exactly to arbitrarily many sufficiently separated ones.

In the descending frame, let the only reversed arcs be y_i→x_i, with x_i−y_i≥2. Sort the integer intervals [y_i,x_i] from low to high, and assume x_i<y_(i+1). Each interval is a strong component, because y_i→x_i→x_i−1→…→y_i is a spanning directed cycle within it. Outside labels are singleton components and all intercomponent arcs descend. Thus the number of Hamilton paths is the product of 1+2^(x_i−y_i−1), one for each interval.

Anchored growth by r zero diagonals stretches each interval to [y_i,x_i+r]. Write g=min_i(y_(i+1)−x_i−1), and set g=∞ for at most one reversed arc. For every 0≤r≤g, the same strong-component proof gives

    H_r = ∏_i (1+2^r · 2^(x_i−y_i−1)).

It is strictly increasing throughout that range for a nonempty defect set. For any fixed number of repeated shell extensions, this yields families with arbitrarily many defects; one simply sets the old inter-interval clearances wide enough. An exact chamber polynomial in 2^r results, with positive coefficients. The coefficient at degree k counts paths using one reversed arc in each of k chosen components before stretching.

**What happens at the boundary.** At the first r that closes a gap, the two touching intervals already belong to the same strongly connected component: their spanning directed cycles share a vertex. More generally the nonsingleton strong components are exactly the unions of overlap clusters of stretched intervals, because every interval contains a spanning directed cycle and every arc between distinct cluster intervals still descends. Thus the product continues across clusters but an interacting cluster needs a new local count, not the old single-defect factors. This identifies the exact first event where the factorization changes, without asserting that H decreases or that general diagonal monotonicity follows.
