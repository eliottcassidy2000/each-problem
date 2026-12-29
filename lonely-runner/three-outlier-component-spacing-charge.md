# Count named intervals to bound three-outlier components

For distinct positive integer speeds v_1,...,v_r and 0<h<1/(2r), every connected component of the union of their open danger intervals about k/v_i, of radii h/v_i, has diameter at most
```
2h(1-2h)/(1-2rh) * sum_i 1/v_i.
```
This answers the component-diameter question left by the [two-outlier proof](https://github.com/eliottcassidy2000/each-problem/commit/bbfb0725a222e4e4151773d3eeb577cf0a2e6367). It does not require a matching assumption or case splits on speed ratios.

Proof: on the circle the total danger mass is at most 2rh<1, so some point is safe and its integer translates bound every real component. In a component of length D the same-speed centers of the intervals belonging to it lie in the eroded interval of length D-2h/v_i. The grid spacing 1/v_i gives at most v_iD+1-2h intervals (this bound is positive even for a missing speed). Summing the lengths of these named intervals yields D<=2rhD+2h(1-2h) sum_i 1/v_i. This keeps the interval identity until the spacing charge is made. It is an upper bound, not a claim of sharpness.

## Missing 1, with three outliers

For the n-1 speeds {2,...,n-3,s,t,u}, with distinct s,t,u>=n-2, n>=16, the maximum minimum distance is strictly larger than h_0=n/(n^2-n+1). The core's common safe interval [h/2,(1-h)/(n-3)] has length L. For h=h_0, the bound B above is at most 2h(1-2h)/(1-6h) times (1/(n-2)+1/(n-1)+1/n). To check L>B, divide by h and clear the positive denominators. The difference has sign equal to that of
```
(n^2-n+2)(n^2-7n+1)(n-1)(n-2)-4(n-3)(n^2-3n+1)(3n^2-6n+2).
```
On writing n=16+j this is 43868+674084j+228119j^2+31155j^3+2132j^4+73j^5+j^6, positive for j>=0. By continuity L>B still at some h>h_0, while h<1/6. A closed connected core interval longer than B cannot lie in any one open danger component. Thus it has a time safe for all speeds. The small orders and unrestricted Lonely Runner problem are not settled by this bound.

Archive parallels: [local needle-germ incidence vs. global comb coverage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L8863-L8866), [lift visibility before compression](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L26755-L26760), and [reflected band endpoint accounting](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17831-L17837).