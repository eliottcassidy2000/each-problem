# Exact quadratic spectrum of the gap-diagonal observer

Source: [S110g](https://github.com/eliottcassidy2000/math/commit/54f9ed0597b40be88a8393452c94eeee89c3fa9c).

Number vertices 0,...,n−1 and assign every edge i<j sign variable x_ij. In the full-cube Walsh expansion of the Hamiltonian path count, normalize by its mean: the coefficient for a two-edge wedge is +c for a monotone wedge and −c for a common head/tail, where c=2/[n(n−1)]; disjoint edges have zero coefficient. This follows by contracting the wedge as a three-vertex run, with two orientations and (n−2)! arrangements.

Now specialize x_ij=y_(j−i) *only in the homogeneous quadratic layer* (do not specialize the full polynomial and then read its reduced Boolean degree two). For distinct 1≤d<e≤n−1, there are 2(n−d−e)_+ monotone wedges, from the two gap orders; and 2(n−e) common-head/tail wedges. The signed coefficient of y_d y_e is consequently −2c min(d,n−e). For equal gaps there are (n−2d)_+ monotone wedges and no common-head/tail wedges, making the diagonal term c(n−2d)_+ y_d².

In contrast the unsigned energy census on a gap pair is c²[2(n−d−e)_++2(n−e)] for d<e and c²(n−2d)_+ for d=e. The marked gap board therefore has two distinct readouts: cancellation leaves a minimum-distance kernel, while energy adds the two boundary lengths. Within one diagonal, wedges really exist (i,i+d) with (i+d,i+2d). Across diagonals, the chain wedge connects by an endpoint which is a row in one cell and a column in the other; a test that only compares rows to rows and columns to columns misses it.

This is a full-cube homogeneous readout, not the spectrum after Hamiltonian spine pinning. Pinning can fold higher Walsh levels down into degrees 0–2.
