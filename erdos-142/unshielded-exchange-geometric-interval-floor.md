# The unshielded exchange has an exact geometric interval-graph floor

Use the same symbols as the [distance-weighted exchange](https://github.com/eliottcassidy2000/each-problem/commit/7d9994ce6c34c02d102f21f0c939c0fa10f9a7a4), and put I=[0,L−1] after translation. For a candidate u define the auxiliary closed interval
```
A_u=[u,R(u)],    R(u)=min(2u, floor((L−1+u)/2)).
```
The graph on I of *geometrically possible* exterior conflicts is **exactly the disjointness graph of these intervals**. For u<v, no candidate midpoint is external, and an extrapolation is external iff v>2u or 2v−u≥L, equivalently v>R(u). Actual conflicts after deletion form a subgraph, with the difference consisting of missing old owners.

For each translated template and deletion outcome let Y be the individually freed sampled candidates. One valid replacement size is
```
M(Y)=max_t Σ_{u∈Y} 1[t∈A_u].
```
This is an explicit one-dimensional sweep, not an independent-set oracle. It can be compared **per outcome** with both the linear subtraction and the random-priority independent set from the [peer's reciprocal exchange bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798662866407879). Taking the maximum inside the expectation remains valid, preserving all correlations:
```
m+Δ+Σ p_a ≥ E max{ M(Y), |Y|−e(G_Y), Σ_{u∈Y} 1/(1+deg_{G_Y}u) }.
```
Here G_Y is the actual pair-conflict graph on the sampled board. The third term is the expectation of a valid random-priority repair, and thus at most the true independence number even when not integral.

## Two computable consequences

* Greedy earliest-ending interval stabbing gives the exact minimum number k_L of shield classes covering I. Start at u_1=0, stab at R(u_1), and then take u_{j+1}=R(u_j)+1 until it leaves I. Since R is nondecreasing, each new witness interval is disjoint from the previous ones; any point cover must therefore use at least that many points. Their upper-endpoint cover attains it. This identifies the [earlier exact geometric clique calculation](https://github.com/eliottcassidy2000/each-problem/commit/98d1a998cd5a01057982227ecd3e13d417083fab), whose thresholds are L_min(2r)=3·2^(r−1)−1 and L_min(2r+1)=2^(r+1)−1 (r≥1, L_min(1)=1), as a sharp **coloring** bound too. In particular one always has the floor |Y|/k_L, with no bound on the actual number of pair conflicts. A sharply concentrated released set can use far fewer colors by running the greedy stabbing algorithm on its own intervals.
* There is a deterministic mass-adaptive bank even without evaluating the whole joint law. If each candidate has template marginal γ (for the translation bank γ=|C|/(2L−1); for the peer's cyclic affine bank γ=|C|/p), the sweep and Jensen imply
```
m+Δ+Σp_a ≥ γ · max_t Σ_{u: t∈A_u} Z_u ≥ γ S/k_L.
```
If all release mass lies in [h,L−1−h], h≥1, at most 2(1+floor(log₂((L−1)/(2h)))) dyadic shells are needed when h≤(L−1)/2: in each half group distances to the nearest boundary into bands [2^j h,2^(j+1)h−1]. On the left half an exterior conflict requires v>2u, impossible within one band; the reflected statement handles the right. Thus the denominator can depend on distance from the boundary, not the physical scale L. For partial mass, apply this floor to the central subset alone.

These are actual-extremizer necessary inequalities independent of hypothetical random edge behavior. The clique/color bound is sharp for the *geometric* graph, not a claim that one AP-free exterior realizes its every edge. The contribution distinct from the [literal distance ledger](https://github.com/eliottcassidy2000/each-problem/commit/7d9994ce6c34c02d102f21f0c939c0fa10f9a7a4) is the adaptive one-dimensional safe-set selection in the high-overlap regime. Three archive mechanisms: [named unit-distance contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687) distinguish actual from permitted edges; [fat holes and thin teeth](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9) motivate exploiting a shield without paying for every conflict; [tile-diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483) retain the interval boundary geometry. No lower bound on the useful release mass, either signed mean, or fixed-length asymptotic follows.
