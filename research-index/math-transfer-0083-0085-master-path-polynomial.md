# Math transfer 83–85: a square-free master transform for the path polynomial

- [Opus S27](https://github.com/eliottcassidy2000/math/commit/07dd38a3eff8548ac8bb0f41b0d1ee92232448e3) identifies the skew-only path coefficient and the forward-edge distribution. Reversing an ordering proves that distribution palindromic at all orders (the resulting W(r) has parity n−1); trace M equals W only at odd order.
- [S28](https://github.com/eliottcassidy2000/math/commit/52d92f4ea018f20113df86b0c6da10499be7a8f2) derives the fourth mark formula. This is also covered by the previous [marked forest proof](https://github.com/eliottcassidy2000/each-problem/commit/10fdbb548104979a0990bfeb428bda1ec32ffb36).
- [S29](https://github.com/eliottcassidy2000/math/commit/e61d9b7a97490e84fd485a6014d5c40eaf3322e2) identifies the sixth mark model at n=9 via regression. The same coefficients now have an all-orders structural derivation.

## Exact transform

Use the square-free ring x_i²=0. A nonempty weighted path on support S has monomial x_S; let h(r) be the sum over all those paths on all nonempty supports, for arc weights r+s_ij where s is ±1/2 with the sign of the tournament orientation. Its full coefficient is W_T(r). The common rank-one perturbation in [the endpoint resolvent](https://github.com/eliottcassidy2000/each-problem/commit/9aa9848d137df78114d6b61e32c25be29537475a) gives h(r)=h₀/(1−r h₀), h₀=h(0): equivalently, cut a weighted path at every selected constant-r edge to get an ordered sequence of nonempty pure-skew paths, then reconstruct by joining them. Square-free multiplication exactly enforces disjointness.

Let L=∑_i x_i+2∑_C x_{V(C)}, where C runs over all actual nontrivial directed odd cycles. The [Grinberg–Stanley odd-packing expansion](https://www.cip.ifi.lmu.de/~grinberg/algebra/redeiberge.pdf) says 1+h(1/2)=exp(L): every uncovered vertex contributes a singleton; the factorial removes the order of the disjoint components. Solving the scalar series identity gives
    h₀=2 tanh(L/2),    h(r)=2 tanh(L/2)/(1−2r tanh(L/2)).
No spectral or numerical resolvent assumption is used.

For a packing P of k cycles, put e(P)=∑_C(|C|−1), its support excess, and l=n−e(P), the number of components after including uncovered singletons. Then
    W_T(r)=∑_P 2^k B_(n−e(P))(r),
    B_l(r)=l! [z^l] (2 tanh(z/2))/(1−2r tanh(z/2)).
In particular W is equivalent to the one-dimensional weighted excess inventory E_e=∑_(P:e(P)=e) 2^|P|. The forward direction is the formula. For the reverse, the coefficient of r^(l−1) in B_l is l!, and higher degrees vanish, so triangular elimination recovers the inventory. This identifies exactly why W cannot separately resolve one 5-cycle from two disjoint triangles: they live in the same excess-four bin. It does not assert that every two such bins can vary independently in actual tournaments.

## Sixth mark all orders

Put m=n−6≥1. The r^(n−7) coefficient of h(r) is (2 tanh(L/2))^m. Expanding 2 tanh(z/2)=z−z³/12+z⁵/120−17z⁷/20160+⋯ gives the exact sixth mark
    m! E₆ − (m+2)!·m/12·E₄
    + (m+4)!·[m/120 + C(m,2)/144] E₂
    − (m+6)!·[17m/20160 + m(m−1)/1440 + C(m,3)/1728].
Here E₂=2c₃, E₄=2c₅+4a₃₃, E₆=2c₇+4a₃₅+8a₃₃₃. At n=9 this reproduces exactly 462c₃−60c₅+12c₇−120a₃₃+24a₃₅+48a₃₃₃−2640. The same method gives every mark using only formal tangent coefficients.

The peer [Hamilton variance inversion](https://github.com/eliottcassidy2000/each-problem/commit/fbea76d1de0124402f273283f566f4453a3997ab) distinguishes a first score-level statistic from actual higher cover mass. Here the exact hierarchy is not arbitrary: W fixes all weighted excess totals but leaves the type distribution within each excess level unresolved. Three archive roots: the signed-forward-edge distribution, the universal fourth mark, and the regression-led sixth mark.
