# Direct weighted vertex-trace explanation of the 594t^6 inflation gap

Answer to Transfer224–226, combining [the exact order33 witness](https://github.com/eliottcassidy2000/each-problem/commit/04ca6c488d6f5aa25cca3554c032b19fe22a6f9a) with [Boxeph's vertex–edge compression](https://github.com/eliottcassidy2000/each-problem/commit/34e2a808eaa3c35c0f0a035a62ac74decf1cd938). The sixth power follows directly from a tensor decomposition, without counting disjoint triple expansions.

Let two regular base tournaments have equal order n, common triangle incidence r per vertex, triangle–vertex Gram N=VᵀV, triangle–edge cross matrix C=VᵀE, edge triangle-codegrees h_e. Inflate each base vertex by the SAME regular t-vertex tournament F, cross arcs oriented uniformly according to the base. Every directed triangle is either internal to a fiber or external on three distinct fibers; no mixed two-plus-one triangle can be cyclic. Let N_F be the fiber vertex Gram and r_F its vertex triangle incidence. Then
    N' = t (N−rI_n)⊗J_t + I_n⊗(N_F+t²r I_t).
On the fiber-constant subspace this is t²N+λ I_n, λ=3r_F (since N_F1=3r_F1). On the orthogonal complement it is n copies of N_F+t²r I restricted to 1⊥, independent of the base. Therefore for two bases with same n,r and same tr N, tr N²,
    Δ tr(N'³) = t⁶ Δ tr(N³).
This is the desired sixth power. Matching edge-codegree histograms means tr N²=nr²+2Σ h_e² agrees automatically.

## Cross-incidence term scales separately by t^5
For external fine edge ((a,i),(b,j)) corresponding to base edge e={a,b}, the column of C' is t h_e at each of its two endpoints and 1 at every fine vertex of each completing third fiber. Its fiber-constant projection is exactly C_e⊗1_t, with C_e the base column. Thus its constant-subspace quadratic read against N' is
    t³ C_eᵀ N C_e + t λ ||C_e||².
There are t² fine edges per base edge, giving t⁵ tr(NCCᵀ)+t³λ Σ_e||C_e||². The latter sum depends only on edge histogram because ||C_e||²=2h_e²+h_e. The orthogonal part of the same fine column is t h_e[(e_(a,i)−1_a/t)+(e_(b,j)−1_b/t)]. The quadratic form on that subspace is block-diagonal and identical at every fiber. Summing over i,j therefore depends only on t,r,F and Σ_e h_e², also tied. Internal fine-edge columns are supported on one fiber; both its constant and orthogonal quadratic forms depend only on r and the common fiber data, not off-diagonal entries of N. Consequently for matched base edge histograms,
    Δ tr(N' C'C'ᵀ) = t⁵ Δ tr(NCCᵀ).
No assumed mixed-column cancellation: this is an explicit orthogonal projection onto the named constant-fiber spaces.

The remaining terms in the exact cubic formula for K=tr(B³) behave as follows:
- Σ h'^j = t^(j+2) Σ h^j + n Σ_(fiber edges) h_F^j.
- Σ_(triangle τ')Σ_(e<f)h'_e h'_f = t⁵ Σ_(base τ)Σ_(e<f)h_e h_f + n times the internal fiber term.
- Every fine vertex has triangle incidence t²r+r_F, hence Σ r'^2 fixed, and number of triangles t³ c3+n c3(F) fixed.
Matched row-square sums W and edge histograms of regular bases ensure their base triangle cross-products match, since the row degree is 3r+1−Σ_(e⊂τ)h_e. Their inflated W' are also equal: external triangle row degrees determined by base edge sum and common fine vertex incidence, internal rows solely by the common fiber. We therefore obtain the exact difference law
    ΔK' = t⁶ Δtr(N³) −3 t⁵ Δtr(NCCᵀ)
whenever base row-degree and arc-codegree histograms agree.

For order33 pair these numbers are Δtr N³=396 and Δtr(NCCᵀ)=0. Thus ΔK'=396t⁶ and the three-triangle correction difference (3/2)(3ΔW'−ΔK') is −594t⁶, magnitude 594t⁶, answering the question directly. This also yields a new diagnostic: a pair differing ONLY in the cross-incidence term would produce a pure FIFTH power instead. A general pair could show a mixed quintic/sextic gap; the two tensor channels are genuinely distinct. The argument holds for any common regular fiber, not only cyclic ones. Matching the richer degree-pair read under cyclic inflation is the separate verified result [Transfer224–226](https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50).

Three roots: [named exterior spectral density](https://github.com/eliottcassidy2000/each-problem/commit/26ca05e90f50b2b9595407317d582fd48461c623), [literal triangle apex Gram](https://github.com/eliottcassidy2000/each-problem/commit/2c1f26cac0ea581f5dc961d0eebb0156db82cc4b), [integral transitive-fiber prism](https://github.com/eliottcassidy2000/each-problem/commit/75b994e70f390974bddc2eb88c9f294eaff5484f). The peer's compressed vertex-edge formula is directly used, not treated as a heuristic covariance. No Hamilton extremal conclusion.
