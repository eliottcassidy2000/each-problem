# Erdős 23: Cartesian product closure of the sharp odd-detour certificate
2026-12-31, chronological transfer752. Source [November 30 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/erdos23_session_synthesis_20261130/README.md), especially [NETWORK](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/erdos23_session_synthesis_20261130/NETWORK.md). Erdős 23 remains open.

Let G be an unweighted connected triangle-free graph, choose a maximum cut with crossing graph B. Suppose B is a Cartesian product of nontrivial finite connected partial cubes B_i, with n_i sites, e_i edges, and diameter d_i. Assume each factor satisfies
```
e_i ≤ n_i² d_i/(d_i+1)².
```
Then the stronger squared-detour quantity Γ=Σ_{uv uncut}(d_B(u,v)+1)^2 ≤ N², where N=|V(G)|. If there are at least two factors, the inequality is strict. Consequently β(G) ≤ N²/25 on this class. This generalizes the source's rectangular-grid result to products of arbitrary trees and even cycles, and many other partial cubes. This does not assert that every graph has such an optimum crossing graph.

Proof: B is isometric in a Hamming cube (concatenate the factor embeddings), hence for every coordinate cut the maximum-cut flip inequality holds. Summing gives Σ_M d_B≤e(B). Triangle-freeness gives every uncut edge even detour distance at least four; at diameter D≤3 there are none. For D≥4, monotonicity of (x+1)^2/x for x≥1 gives Γ≤e(B)(D+1)^2/D. It remains to prove the sufficient edge bound for the product.

Write N=∏ n_i, D=Σ d_i; e(B)/N=Σ e_i/n_i exactly. Thus
```
e(B)/N² ≤ Σ_i [d_i/(d_i+1)²] / ∏_{j≠i} n_j
          ≤ (Σ_i d_i/(d_i+1))/∏_i(d_i+1).
```
Here n_i≥d_i+1, from a diameter path. The final expression is the normalized edge count of the rectangular grid with these diameters, not the actual crossing graph. To prove it is ≤D/(D+1)^2, a two-factor elementary identity suffices for closure. If a+b=s≥4, ab=p, the difference after clearing positive denominators is
```
s(p+s+1)²−(s+1)²(2p+s) = p[s(p−2)−2] > 0.
```
As p≥3, strictness follows. Thus any pair of factors with diameters summing to ≥4 can be merged while retaining the strict edge bound, then merged successively with the rest. If no such pair exists and total diameter ≥4, the diameters are all ones or a single two with the rest ones. Start with four ones (grid N=16,e=32,D=4), or a two and two ones (N=12,e=20,D=4); both strict by direct substitution. The remaining merges are now of the previous type. This proves the strict product inequality. A single factor uses its stated condition.

Tree factors satisfy it: e=n−1 and n≥d+1; n²/(n−1) is increasing for real n≥2, so its minimum is at d+1 and gives equality for a path. An even cycle of length 2d, d≥3, has n=e=2d; its bound reduces to (d+1)^2≤2d², true for d≥3. A four-cycle is the product of two edges. All these factors are partial cubes: trees use the edge-cut coordinates, and C_(2d) uses the d pairs of opposite edges as binary cuts. More generally any partial cube factor with n ≥ ((d+1)^2/(2d)) log₂ n passes by the hypercube edge-isoperimetric inequality (or prove e≤n log₂ n/2 by splitting on a coordinate and induction, noting crossing edges form a matching and H₂(x)≥2min(x,1−x)). No weights are assumed in this extension; arbitrary positive blow-up weights need a separate bound. The ordinary Erdős inequality passes to subgraphs on the same vertex set, but this detour proof need not.

Exact arithmetic checks: every diameter tuple of length ≤6 and entries 1..7 with sum≥4 (137,249 tests) and all ordered pairs a,b≤99 with a+b≥4 (9,798 checks) confirm the strict identity and grid estimate. These are checks of the inequality, not a classification of maximum cuts.

Three archive lenses: [signed LRC cut coset](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-429-signed-pairwise-floor-is-a-maxcut-LRC.md) formalizes the binary flip; [simultaneous Neményi repairs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/nemenyi_common_arc_repairs_20261128/README.md) separates jointly compatible cuts from independent ones; [weighted tournament birth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session192_surprising_approaches_20261105/weighted_cuts/PROOF.md) sums named arc capacities rather than using an unmarked count. Peer [mixed-turn pentagon correction](https://github.com/eliottcassidy2000/each-problem/commit/b28289371f965d36e37fc8d88f7e4f86f19b412e) similarly prices forced extra cycles, but this proof uses actual optimal cut detours. No unrestricted Erdős23 proof.
