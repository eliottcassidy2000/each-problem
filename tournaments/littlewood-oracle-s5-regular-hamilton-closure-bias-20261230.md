# Oracle S5: Hamilton endpoint-closing bias under regularity

Historical source: [Oracle S5, BasePathSource](https://github.com/eliottcassidy2000/math/commit/4b6d36c5d830e32d5b86160f1d2abe2f901055e1) proves the first named path vertex has outdegree at least one. The companion [S4 endpoint law](https://github.com/eliottcassidy2000/each-problem/commit/fc0f5fb5c3d1e44508ada9e1cda9a61d9f4afe9d) preserves first/last components. Here we quantify the coupling between the two endpoints when regular scores and the entire directed path are fixed.

## Theorem

Let n=2m+1≥3, and choose uniformly among labeled regular tournaments containing the fixed directed Hamilton path 0→1→...→n−1. Then
`Pr(n−1→0 | fixed path, regularity) ≥ (n−1)/(2(n−2))`.
The bound is exact at n=3 and n=5. Equivalently, over all uniformly sampled regular labeled tournaments, E[n c_n]/E[H] obeys the same bound, where c_n counts directed Hamilton cycles without starting-point marks. This is an ensemble inequality, not a pointwise inequality on all regular tournaments.

## Proof by stable orientation polynomials

Set d=m−1 and remove the undirected edges of the spanning cycle 0,1,...,n−1,0 from K_n, obtaining G of degree 2d everywhere. Denote the endpoints by u=0 and v=n−1. In the remaining orientations all other vertices must have outdegree d. If the closing arc is v→u, every vertex must have remaining outdegree d; if u→v, the endpoints must have remaining outdegrees d−1 and d+1 respectively. Let b_k count orientations of G with u-outdegree k and v-outdegree 2d−k, all interiors fixed at d.

Consider the orientation enumerator F=∏_{ij∈E(G)}(x_i+x_j), a product of stable linear forms. Extract coefficient ∏_{i≠u,v} x_i^d by repeated differentiation and zero specialization, which preserve real stability or yield zero (the standard stability closure rules, see [Borcea–Brändén](https://arxiv.org/abs/math/0606360)). The nonzero result is the homogeneous bivariate polynomial Q(x,y)=Σ_{k=0}^{2d} b_k x^k y^{2d−k}. It is nonzero because an even-degree graph has balanced orientations by orienting Euler circuits; in particular b_d>0. Reversing every edge gives b_k=b_{2d−k}. Specialize y=1; the real roots of Q(x,1) are nonpositive since coefficients are nonnegative.

Newton's inequalities give log-concavity of b_k/binom(2d,k), including when end coefficients vanish (equivalently use the homogeneous degree 2d version, allowing zeros). At k=d, symmetry implies b_{d−1}/b_d≤binom(2d,d−1)/binom(2d,d)=d/(d+1). Therefore closing probability is b_d/(b_d+b_{d−1})≥(d+1)/(2d+1). For d=0 the only regular completion closes; this matches the stated formula.

By relabeling symmetry all marked Hamilton orders have the same number of regular completions. Summing their indicators proves the ratio of expectations statement, since each directed Hamilton cycle contributes n marked paths with a closing arc.

## Exact finite coefficient replay

| n | b_0,...,b_(2d) | exact closing probability |
|---|---|---|
| 3 | 1 | 1 |
| 5 | 1,2,1 | 2/3 |
| 7 | 3,31,60,31,3 | 60/91 |
| 9 | 91,2212,11005,18152,11005,2212,91 | 18152/29157 |

Finite replay enumerates orientations of G by increasing vertex. Maintain remaining target outdegrees. At step i choose a subset of the unprocessed neighbors of i of size its remaining target, orient outward toward that subset, and orient all other remaining incident edges inward, decrementing their other endpoints' targets. Reject negative targets and sum valid branches; memoize by remaining targets. This computes every coefficient exactly, no floating point. The n=5 complement of the cycle is another cycle, giving Q=(x+y)^2 directly.

The key cross-connection is that the named boundary does not merely fix two endpoint score inequalities: it yields a real-rooted port polynomial. Newton's normalized binomial bound gives a universal bias under global score conditioning. Compare [the archive's Hamiltonian Walsh needle stalk](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-848-hamiltonian-path-walsh-needle-stalk.md) and [stable multicomponent cycle zeta](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/stable_multicomponent_cycle_zeta_tournament_triangle_20261210.md). This does not evaluate the high-degree Walsh tail and does not establish a deterministic closing probability in a given regular tournament.
