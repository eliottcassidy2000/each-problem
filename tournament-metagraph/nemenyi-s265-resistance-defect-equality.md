# Exact resistance defect and equality blocks in tournament path shadows

Source [S265 electrical shadow](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session265_converse_dyadic_20261111/geometry/PROOF.md) proves R_W(u,v)<=sum_P d_P(u,v)/H². Here classify equality and give a quantitative strict gap. Not a reconstruction of internal directed arcs.

Fix distinct named u,v. Let L_P be the unit Laplacian of the undirected Hamilton path P, W=sum_P adjacency, H=#paths, Lbar=L_W/H. Ground v and let b=e_u in grounded coordinates. Define phi_P=L_P^(-1)b, phi=Lbar^(-1)b, inverses taken after grounding. The path voltage phi_P(x) is the distance from v to the projection of x onto the u-v subpath (zero on the v-side tail, full distance on the u-side tail). It is integer valued; reversing the path changes no voltage.

**Exact identity**:
```
(1/H)sum_P d_P(u,v) - H R_W(u,v)
    = (1/H)sum_P (phi_P-phi)^T L_P (phi_P-phi).
```
Expand the RHS, use L_P phi_P=b, and Lbar phi=b. The three terms are mean path resistance, minus twice b^T phi, plus b^T phi. Grounded path matrices are positive definite, so equality iff ALL clamped path-voltage vectors phi_P agree, not merely the endpoint distance.

**Equality classification.** In the ordered SCC decomposition of T, equality holds iff u,v are both singleton SCCs and every SCC strictly between them is a singleton. For the forward direction of this criterion, if the interval consists entirely of singleton SCCs then every Hamilton path contains exactly that fixed directed segment, and all exterior vertices clamp to the appropriate endpoints. Hence all voltages agree.

Conversely, every nontrivial strong SCC has a directed Hamilton cycle, and all its rotations are valid local Hamilton paths (Camion's theorem, already used in S265). Fix a path in every other SCC and vary these rotations. If u,v lie in distinct SCCs and either endpoint component is nontrivial, the distance in that component from its marked endpoint to its boundary varies with rotation; the global u-v distance changes. If an intervening SCC is nontrivial, its vertices all lie between u,v, and their relative positions vary with rotation; the distance may stay constant but the named voltage vector changes. If u,v are in the same nontrivial SCC, rotate its cycle so the break lies first on one u-v arc and then on the other. The resulting u-v paths use disjoint cycle interiors. If their lengths differ, the distance changes. If equal, each has length >=2, and an interior vertex of one arc is clamped at an endpoint in the other, so the voltage differs. Nontrivial SCCs have order >=3, excluding both arcs of length1. This proves strictness in all remaining cases.

**Explicit strict margin.** For any differing voltage coordinate x, on each unit path with grounded v we have
`z(x)^2 <= d_P(x,v) z^T L_P z <= (n-1) z^T L_P z`
by Cauchy–Schwarz along the path. The H integers phi_P(x) are not all equal. Their uniform variance is at least (H−1)/H² (the minimum is attained by one exceptional integer one away from the rest; equivalently use number of unequal unordered pairs >=H−1). For every real phi(x), mean squared deviations from it are at least that variance. Therefore in every strict case
```
sum_P d_P(u,v)/H² - R_W(u,v) >= (H−1)/(H³(n−1)).
```
This small universal margin retains named path-pair diversity and can be stronger if several coordinates vary; no claim of optimal constant.

The equality test is decidable from W alone via S265's exact tight-cut SCC recovery up to chain reversal. No rooted chirality is inferred. In particular all pairs in a strong nontransitive tournament have strict resistance inequality, whereas a long transitive interval between nontrivial components can have exact equality.

Cross-links: S265 rank-one SCC seam, S257 weighted path-cover braid sheets, and S259 prime-square transport components. The named voltage vector is the same kind of retained endpoint sidecar that the shared-root parity reader needs. The formula is an actual Dirichlet-energy decomposition, compatible with the adjacent-path seam geometry, not a statement that W equals the Hamilton count.
