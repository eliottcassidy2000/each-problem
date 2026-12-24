# Transfer 295 — the exact first base Walsh projection of a named arc flip
Historical source [kind-pasteur S7](https://github.com/eliottcassidy2000/math/commit/376b0fb1e57a47bd29b2b9e15bd9f9f030008013), THM-015 and complement cut pairing f(S)+f(S^c): n=4 universal cancellation fails at larger n. Extend [Transfer 294](https://github.com/eliottcassidy2000/each-problem/commit/0f82de110c6967542f5136ac139cb8baf3c43466) by exchanging which variables are held fixed: freeze all actual interface arcs, average random base.
## Notation
B has r≥2 sites, i→j is the flipped arc, p_x=a_xi, q_x=a_jx, α_x=1−p_x−q_x, P_x=(1+p_x−q_x)/2, Q_x=1−P_x, τ_x=2P_x−1. Write A=Σα_x, T=Στ_x. On an ordinary tournament, each (α_x,τ_x) is exactly one of (±1,0),(0,±1). Let s be the number of split (α≠0) ports and u=r−s the number of unsplit ports. Let δ(B)=H(T')−H(T) for the flip i→j to j→i. In the contracted block z, contribution for predecessor a and successor b is α_a Q_b+P_a α_b times the weight of remaining arcs; a missing endpoint has α=0, weight 1.
## Exact expected gain
For each x, the endpoint block configurations where x is sole neighbor of z contribute 2(r−1)!/2^(r−1). For each y≠x, the two orientations x,z,y and y,z,x contribute (r−1)!(Q_y+P_y)/2^(r−2)=(r−1)!/2^(r−2). Remaining independent fair arcs each have expected weight 1/2. Hence
```
E_B δ = r! 2^(2−r) A.
```
Here A=d_i−d_j−1 in the original tournament, and normalization by unconditional E H_n with n=r+2 gives 8A/[n(n−1)]. This is an exact conditional expectation over random base arcs, not a deterministic score formula.
For the S7 complement cut, |S|=a, |R|=b≥1, the expected coefficient of α_x in the sum of gain contributions at complementary cuts is (a−1)! b!/2^(r−2) for x∈S, and (b−1)! a!/2^(r−2) for x∈R. The empty/full pair has every coefficient 2(r−1)!/2^(r−1). These follow from endpoint expectations on the disjoint subsets. The r=2 pairing is constant, but general cut sizes need not share that coefficient.
## Exact first base degree
For base coordinate ε_ab=2a_ab−1 with a≠b, its Walsh coefficient (E_B δ ε_ab) is
```
C_ab = (r−2)!/2^(r−2) · [(α_a−α_b)(T−τ_a−τ_b)−(τ_a−τ_b)(A−α_a−α_b)].
```
Proof: extract half the difference of the two conditional means for a→b versus b→a. Only paths containing consecutive a,b enter. Collapse this second edge block; if not adjacent to z, reversing its order does not affect the remaining expected weights and cancels. If adjacent to z at the start/end, the terms α_a−α_b and α_b−α_a cancel. Otherwise let w be z's other neighbor. The two orders w,z,(a,b) and (a,b),z,w minus their reversals have contribution
```
α_w(Q_a−Q_b)+P_w(α_a−α_b)
+ (α_b−α_a)Q_w+(P_b−P_a)α_w
= τ_w(α_a−α_b)−α_w(τ_a−τ_b).
```
Each has (r−2)! placements and r−3 remaining unbiased base edges. Divide by 2 for the Walsh coefficient and sum w. For r=2 there are no such w and C=0.
## No mixed interface can hide its first base projection
Put k=(r−2)!/2^(r−2). Exact squared first-level energy is
```
Σ_(a<b) C_ab² = k² [4su + (r−4)(s T² + u A²)].
```
Proof: same-class split pairs contribute (s²−A²)T²; same-class unsplit pairs contribute (u²−T²)A². Cross pair gain, with α_a∈{±1},τ_b∈{±1}, is α_a T+τ_b A−2α_a τ_b. Summing its square over cross pairs yields su(T²+A²+4)+2A²T²−4sT²−4uA². Adding gives the formula.
For r≥4 and s,u>0, the first energy is at least 4su k² strictly positive. At r=3, |A|≤s,|T|≤u yields the lower bound su k²>0. For r≥3 there is zero first-level energy iff every port is split or every port is unsplit. (This does not assert all-split higher levels vanish.) Thus mixed interfaces necessarily read base arcs at first order, even if the scalar conditional gain is zero. For r=4 the first-level energy depends only on class sizes, exactly 4su k², independent of the signed imbalance. Parseval gives Var_B δ≥this quantity; no deterministic high-degree estimate is implied.
## Exact controls
All 4^r interfaces, all labeled base orientations, r=2,3,4, direct contracted path expansion and exact first-level averaging: 1,744 named coordinate controls, all match both the mean and projection formula. Energy formula is symbolic and follows from pair summation, not from the census.
## Cross-links
- [effective comparison noise](https://github.com/eliottcassidy2000/math/commit/ebcf4a319bfd6455af6001f325c793055c83aa6e): avoid relying on an effective-size heuristic; exact biased interface information determines the first projection.
- [Chebyshev complement pairs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1393-from-kind-pasteur-2026-06-28-kps-s255-chebyshev-unifying-f.md): keeping complementary positions can expose a tight residual; here two endpoint arrangements cancel and the shared third port is decisive.
- [Smith selection and monodromy](https://github.com/eliottcassidy2000/math/commit/353f9dc59aec40ff901ad754137ce41f2168358f): an invariant may enforce a necessary structural condition without realizing all candidates. Here the first-projection zero condition is exact, while top-level behaviors remain separate.
- [Gauss's one-line inverse tariff](https://github.com/eliottcassidy2000/each-problem/commit/08ef1f965a5d0a4531b5711ed752d09f44809c9e): a single scalar guard cannot certify physical realizability. Here the named first-level energy detects a mixed interface even if its mean/degree gap vanishes.
- [Euler physical support compression](https://github.com/eliottcassidy2000/each-problem/commit/84b9235de1b30322865c09ca15803e30d1779b21): a small named register suffices only in a controlled regime; here first order exactly detects mixed-port structure, not every deterministic tournament difference.
Next: classify second base Walsh energy on the all-split class, where the first level vanishes.
