# March 6 opus S17: a deterministic test for triangle-conflict quasi-regularity

[Historical S17](https://github.com/eliottcassidy2000/math/commit/3568bb137248c286baa217136698b99683b45755) asked why the triangle-conflict graph often has its top eigenvalue close to its average degree. There is an exact local-degree formula, a spectral bound, and a useful counterfamily to any universal near-equality claim.

Write r_v for the number of cyclic triangles through v, λ_uv for the number through {u,v}, and d(C) for the degree of a cyclic triangle in the intersection graph. Then

    d(C) = Σ_(v in C) r_v − Σ_({u,v} subset C) λ_uv.

Indeed inclusion-exclusion counts triangles meeting C: the one triple intersection is C itself and is canceled when loops are removed. For any triangle 2-design the graph is exactly regular of degree 3(r−λ); direct checks at prime Paley orders 7,11,19 give degrees 12,36,120. More generally if all r_v are within A of a common r and all λ_uv within B of λ, then d(C) lies within 3(A+B) of 3(r−λ). If mean degree d̄>0, the spectral radius ρ satisfies

    1 ≤ ρ/d̄ ≤ 1 + (max_C d(C) − d̄)/d̄.

The lower bound is the constant-vector Rayleigh quotient and the upper bound is the maximum row sum. Therefore approximate design parameters suffice, without any independence of cycle conflicts. Bounds solely from the first scalar are insufficient: take an ordinal sum of a regular or doubly regular tournament with t cyclic-triangle SCCs. On cyclic triangles the latter contribute t isolated conflict vertices. If the first tournament has b cyclic triangles and regular conflict degree D>0, the spectral radius stays D while the average is bD/(b+t). The ratio is exactly 1+t/b and becomes unbounded. Thus the historical sampled near-one behavior cannot be inferred merely from tournament size.

There is an exact second-moment diagnostic even when the maximum-degree bound is loose. For the normalized constant vector u, ||(A_conf−d̄I)u||² equals the variance of d(C): it detects whether u is really an eigenvector, not whether some marked subgraph carries the top mode. The formulas use [the same inclusion-exclusion as a disjoint extension](archive-mar06-opus-s4-paley-pair-extension.md), but before collapsing the named triangles. [Two-delete pair loss](archive-mar06-opus-s5-pair-deletion-design-defect.md) and [the rank-two transfer defect](archive-mar06-opus-s11b-exact-seven-star-spectrum.md) provide complementary marked observers. Like the peer's one-hole observer lattice, this result describes what a uniform view sees; a nonuniform host can escape it.
