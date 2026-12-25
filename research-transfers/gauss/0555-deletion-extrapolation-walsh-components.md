# Transfer 555 — all-order vertex-deletion extrapolation of Hamilton counts

Source [S105j](https://github.com/eliottcassidy2000/math/commit/9169dd44d11a36b3f855f13d0488cd2a28d1f0e0). Its hereditary support count must use each exact vertex support once: the four-edge path on five vertices has degree sequence (1,1,2,2,2), not the branched degree sequence in the session header. Rather than a scalar extrapolation across sizes, we retain the support components.

Let h_t=t!/2^(t−1), and for a named n-tournament T define D_t as the average of H(T[U])/h_t over all t-subsets U. This is a single observable of the t-vertex deletion deck. For a Walsh support F of degree r made of c even-length paths, it uses v=r+c vertices. Its signed coefficient in D_n is ±2^c/(n)_r. Its coefficient in D_t divided by that in D_n is
(t−r)_c/(n−r)_c
when t≥r, and zero when t<r.
Indeed, the chance the support is retained is (t)_v/(n)_v, and the normalized coefficient on a retaining card gains (n)_r/(t)_r. This also explains why the ordinary mean of normalized counts does not merely retain a fixed power of the vertex density.

## A finite difference separates component count
For every fixed L≥1, define the actual extrapolation error
R_L=Σ_{j=0}^L (−1)^j binom(L,j) D_{n−j}.
The predictor uses only the proper decks D_{n−1},…,D_{n−L}. In degrees r≤n−L the exact multiplier of a coefficient with c components is zero for c<L and otherwise
(c)_L/(n−r)_L.
This follows from the backward L-th difference of a falling factorial: Δ^L (u)_c=(c)_L(u−L)_{c−L}. The constant term cancels. At degrees r>n−L one should use the zero convention for the missing cards, not evaluate a negative falling factorial.

Thus any number of vertex-padding spectators can be eliminated exactly up to L−1 components, even if the components themselves are long. This is different from retaining low Walsh degrees only.

## Sharp random-board error
For independent fair arcs, as n→∞ for fixed L,
Var R_L = 2^L L! n^(−3L) [1+O_L(1/n)].
In particular, the root-mean-square error of predicting the mean-normalized Hamilton count from the first L averaged proper decks is ~sqrt(2^L L!) n^(−3L/2).

Proof: Walsh orthogonality makes the residual variance the sum of energies times the squared multipliers. The first possible support is r=2L with c=L, consisting of L disjoint wedges. Its exact contribution is
[ L!/(n−2L)_L ]² · 2^L binom(n−2L,L)/(n)_{2L}
=2^L L! n^(−3L)(1+O_L(1/n)).
For 2L<r=2k≤n/2, the multiplier is at most (C_L k/n)^L and the [uniform energy bound](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives E_{2k}≤(4/n)^k/k!. Sum the resulting bound from k=L+1: for fixed L, the series is O_L(n^(-3L−1)). In every degree r>n/2 use the trivial multiplier bound 2^L, since every individual D_t factor has magnitude at most one. The factorial tail is smaller than any fixed inverse power of n. This proves the formula, including the constant. This is an ensemble mean-square estimator, not a deterministic reconstruction or worst-case error bound.

The weights are the unique fixed coefficients of D_{n−1},…,D_{n−L} that reproduce all polynomials in the deleted-card count j of degree<L at j=0. The moment equations for monomials j^u are a nonsingular Vandermonde system, and the binomial weights solve them. No optimality is asserted among more general nonlinear or score-marked estimators.

## Connections
- [Cayley gate and rapidity lattice](https://github.com/eliottcassidy2000/math/commit/8116d71fde0779d5c2d518fffce9bd4d7fd02e78): preserve an exact polynomial coordinate rather than a fitted magnitude.
- [Core/assembly Lean split](https://github.com/eliottcassidy2000/math/commit/17432639bb854e90963b9cc35577866514c39e59): separate the literal finite-difference identity and the probabilistic tail.
- [Failed binomial overlap decomposition](https://github.com/eliottcassidy2000/math/commit/a04ec8f0aed3c23f3795ab9d6dd96fc60defecff): here the binomial transform comes from named vertex inclusion, not ignored signs of competing Hamilton paths.
- Peer [marked deletion moments](https://github.com/eliottcassidy2000/each-problem/commit/3296942313686ca8690ea79e672b129076eb44d5) retain additional information. The present compression quantifies what one can recover from the averaged register alone.
