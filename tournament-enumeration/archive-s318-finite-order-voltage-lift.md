# S318: exact finite-order lift test beyond involutions

[Source: ordinary dart voltage lifts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session318_reservoir_descent_20261113/VOLTAGE_LIFTS.md).

Let g have order m on the merged weighted diagram, preserving fiber sizes. Impose the source's magnitude and diagonal tests on the odd dart block and its signed off-diagonal equations e_i+e_j=w_ij over F₂, where e_i is the sheet flip on passage from i to g(i). Before requiring the lift to have order m, ordinary lifts are exactly the solutions of those equations: the same block calculation applies for a permutation of arbitrary order.

For every orbit O of g on the double fibers impose one additional equation
```
sum_(i in O) e_i = 0    if m/|O| is odd.
```
No equation is needed when m/|O| is even. These equations are necessary and sufficient for the lift to have exact order m. Indeed after |O| steps its accumulated flip is the displayed sum, and after m steps that flip is repeated m/|O| times. Because the lift already projects to an order-m permutation, its order cannot drop below m; without the equations it can only be m or 2m.

This gives a short exact count. If the edge equations are consistent, fix one solution and use one free bit for each connected component of the nonzero odd support, including isolated double fibers. Substitute in the additional orbit equations, with a coefficient of one precisely when the component intersects O in odd cardinality. If that affine system is inconsistent there is no order-m lift; otherwise there are 2^(c−rank) of them. In particular, for odd m every lift can be turned into an order-m lift: if L is any lift then L^(m+1) still projects to g, and has order m because L^(2m)=1. For m=2 the equations are exactly the source's paired equality constraints. This concerns preservation of ordinary weighted darts, not existence of a lift through the underlying marked tilings.
