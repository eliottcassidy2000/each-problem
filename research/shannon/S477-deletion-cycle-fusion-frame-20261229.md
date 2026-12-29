# S477: a tight fusion frame for vertex-deleted cycle spaces, not a natural homological restriction

Source [S51k](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) computed a matrix called restriction from parent cycles to card homologies. Raw edge restriction is not generally a cycle (a deleted incident arc changes divergence), so this is a metric orthogonal read rather than a natural homology map. There is an exact all-order identity at the cycle-space stage.

Identify all cycles with antisymmetric real edge values of zero row-sum on the complete undirected graph, norm²=Σ_(i<j) f_ij². Let V_v be the subspace of cycles supported off vertex v, and P_v its orthogonal projector. For n≥3, N=n−1,
 (P_v f)_ij=f_ij+(f_iv−f_jv)/N for i,j≠v, and zero on incident edges.
Proof: raw restriction has row sums −f_iv; the complete card Laplacian is NI−J, and the correction removes exactly its gradient component. Zero-extension is an isometric embedding of the card cycle space, hence the formula is the claimed projection.

Since f has row sums zero, summing the formula over v≠i,j at each named edge shows
 Σ_v P_v = n(n−3)/(n−1) I
on the complete cycle space. Consequently
 Σ_v ||P_v f||² = n(n−3)/(n−1) ||f||².
For n≥4 the full card-cycle read is a tight fusion frame and gives explicit reconstruction by summing the extended projections and dividing by that scalar. For n3 every card cycle space is zero. This is the correct dimension-preserving global metric register before quotienting by card boundaries. Projecting each card further to its harmonic TT or GLMY space gives only an upper energy bound, not a lower bound or proof of surjectivity; the adjoint of that read is exactly the sum of zero-extended harmonic lifts.

## Closed pair Gram for a marked critical detector
If f is a cochain with the parent gradient removed, define F=||f||², e_u=Σ_i f_ui², k_uv=Σ_i f_ui f_vi, A=f_uv. Then the Gram matrix of the card projections satisfies
 G_uu=F−(n/N)e_u,
 G_uv=F−(n/N)(e_u+e_v)+(n/N)² A²−n k_uv/N²  (u≠v).
Proof: the common surviving edge bank excludes u,v and has raw energy F−e_u−e_v+A². Each mixed gradient pairing is the appropriate dot product against restricted divergence, giving total (−e_u−e_v+2A²−2k_uv)/N. The gradient-gradient term is ((n−2)k_uv+A²)/N², by the complete-graph identity and column sums on the common card. Add these terms to obtain the formula.

When f is the normalized rank-critical detector for a TT, its restriction to a marked card deleting one of the three vertices is closed and P_v f is harmonic there. Thus these formulas compute the actual named lift Gram without any floating nullspace solve; if the three lines are nonzero and their Gram is nonsingular, the three metric restriction coordinates are jointly onto. Conversely any singular Gram gives an exact dependence. No fixed three-dimensional global homology LES follows. The [prime carousel Gram](https://github.com/eliottcassidy2000/each-problem/commit/1bc27aaaab472d519f121cf9bc296006e6dc3853) is a particular example of this general formula.

Three archive lenses: [global restriction conjecture](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [harmonic exact coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e), [cut/cycle quotient](https://github.com/eliottcassidy2000/math/commit/f46f2bc678c8df8c78ee258a1c65eb70e86a4e1a).
