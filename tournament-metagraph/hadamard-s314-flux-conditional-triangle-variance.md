# S314 extension: flux is orthogonal but not independent, exact conditional triangle variance

Source [line flux](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session314_metagraph_constraint_algebra_20261113/LINE_FLUX.md). Work in the literal all-line sign cube, one open/closed representative per complement line, not the simple score graph. The source proves the linear flux uncorrelated with closed cyclic triangle count. We compute its nonlinear dependence in every order.

## All-color conditioning

Let n>=5, d=n−3, k=2d. Remove the cycle from K_n. The endpoint-incidence signs are A_i on 1--i (i=3..n−1) and B_i on i--n (i=2..n−2), oriented so that z_1−z_n=S=sum of all k signs. The directed flux is Delta=1+S/2. Let C be the closed triangle count, C0=E C=n(n^2−1)/24−n(n−3)/8. For incidence vectors v_e,
```
C = C0 − Q/4,   Q=sum_(e<f) (v_e dot v_f) x_e x_f.
```
Under S fixed the endpoint signs are exchangeable. Distinct-pair and distinct-quadruple expectations are
```
u=(S²−k)/(k(k−1))
v=(S⁴−(6k−8)S²+3k(k−2))/(k(k−1)(k−2)(k−3)).
```
These follow by expanding powers of S and using x_i²=1, or sampling without replacement from (k+S)/2 plus signs and (k−S)/2 minus signs.

Endpoint-endpoint inner products are +1 on each of two K_d's and −1 on the d−1 shared-interior matching pairs, zero otherwise. Their sum L=(d−1)². All terms with an interior-edge sign have conditional mean zero. Therefore
```
E[C | Delta] = C0 − (d−1)² (4(Delta−1)²−2d)/(8d(2d−1)).
Cov(C, (Delta−1)²) = −(d−1)²/8.
```
The second identity follows from E[Q S²]=2L. The quadratic correlation is strictly negative at all n>=5 despite the exact zero linear covariance. Thus ignoring the signed endpoint pairing hides genuine nonlinear information about closed triangle levels.

## Conditional variance in closed form

Define
```
L=(d−1)², T=d²−1,
W=(d−1)(d−2)²+(d−1)²−T,
U=(L²−T)/2−W,
I=2 binom(d−1,2)+(d−1) binom(d−2,2).
```
The exact variance is
```
16 Var(C | Delta) =
 T+2W u+2U v−L² u²
 +2(d−1)² (1−u)+2d u+ I.
```
Proof: split Q into endpoint-pair, mixed-pair, and interior-pair sums. These are conditionally uncorrelated because interior signs remain independent symmetric bits, and the mixed term is linear in them whereas the interior term is quadratic.

The endpoint-pair diagonal sum of squares is T; W is the sum of products over unordered pairs sharing a sign, since there are 2(d−1) weighted-degree d−2 vertices and two weighted-degree d−1 vertices. The disjoint sum is U. Thus its conditional second moment is T+2Wu+2Uv and its mean is Lu.

For a mixed term grouped by an interior edge i--j, write its coefficient as a linear form in endpoint signs. Each interior label has t_i endpoint incidences (one at 2 or n−1, otherwise two) and signed total g_i (1 at 2, −1 at n−1, zero otherwise). The conditional square of that coefficient is (1−u)(t_i+t_j)+u(g_i−g_j)². The graph on interior labels is the complete graph minus a path, with degrees d−1 at ends and d−2 elsewhere. Summing gives 2(d−1)²(1−u)+2du. The interior quadratic variance counts incident pairs, giving I. This proves the formula for every n>=5 including extreme flux.

## Blue subbank

In the blue reflection-fixed sign bank, the d endpoint orbits have vectors v_i=e_1−e_i+e_(n+1−i)−e_n, i=3..n−1. Their sum of pair inner products is L_B=d(d−1)−2 floor((d−1)/2); each pair contributes 2, except a distinct mirrored pair contributes zero. The flux now has R=Delta−1 equal to the sum of d independent orbit signs. Write C_B=E_B[C] using the source's orbit squared-norm formula. Then
```
E_B[C | Delta] = C_B − L_B (R²−d)/(4d(d−1)).
Cov_B(C,R²) = −L_B/2.
```
The black conditional mean follows by subtracting the blue weighted first moment from the all-line weighted first moment and dividing by the difference of respective fiber sizes. Do not subtract unweighted means. On odd n the zero-flux blue fiber is absent by the source parity law.

All-line direct cube check: [{"n":5,"signs":32,"fluxClasses":5},{"n":6,"signs":512,"fluxClasses":7},{"n":7,"signs":16384,"fluxClasses":9}]. Blue direct cube check: [{"n":5,"orbs":3,"fluxClasses":3},{"n":6,"orbs":5,"fluxClasses":4},{"n":7,"orbs":8,"fluxClasses":5},{"n":8,"orbs":11,"fluxClasses":6},{"n":9,"orbs":15,"fluxClasses":7}]. All conditional means and all-color variances agree on every fiber.

## Fresh cross-connections

- [S90bw triangulating naturals](https://github.com/eliottcassidy2000/math/commit/537c0d5bb52718aa1396da5d53024cd05140b767): one linear lens can be blind to a real quadratic dependence; the pair of conditional moments is a strictly stronger read.
- [S23 variance moment seam](https://github.com/eliottcassidy2000/math/commit/8e2b39b8a735efe50eff70678558f92117db5dcb): replacing dependence by decorrelated marginals fails; here the matching pair term is a literal exact correction rather than an inequality estimate.
- [S275 exact-fiber second-order drift](https://github.com/eliottcassidy2000/math/commit/97f7fb63b999a5cd5005699ff9879ece7eede39f): the first-order orthogonality is exact but leaves a strictly nonzero second-order coefficient.
- Euler [marked matching tensor rank](https://github.com/eliottcassidy2000/each-problem/commit/a66d8829177f894cff39fc4b66e9ee04a8b7ea0b): the matching itself is a hidden joint register; the flux-conditioned triangle-level distribution is an independent exact example, with two explicit marginal/conditional laws.
