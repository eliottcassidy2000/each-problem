# Transfer 2113 — Independence-packet sum/product/fraction law with certified truncation

Source: https://github.com/eliottcassidy2000/math/commit/5c8f59f163397085306c2d21d35ea8b52620b3df (S664, triune cycle, OCF continuant follow-up). This completes an exact sum/product/recursive-fraction dictionary for any finite weighted conflict graph, including the conflict graph of named odd cycles in a tournament.

Let Z(G)=sum_{I independent}∏_{v in I} λ_v for λ_v>=0. Define R(G,v)=Z(G)/Z(G−v). Order the neighbors of v as u_1,...,u_d, and put G_i=G−v−{u_1,...,u_{i−1}}. Then
R(G,v)=1+λ_v / ∏_{i=1}^d R(G_i,u_i).
Proof: independent sets either omit v or contain it, giving Z(G)=Z(G−v)+λ_v Z(G−N[v]). The ratio of the last two partitions is the reciprocal telescoping product of the d neighbor deletions. This is a literal multibranch continued fraction, exact on arbitrary graphs; children carry vertex-deletion history, so no identification of overlapping graph branches is assumed. For any fixed total vertex order, Z(G) is also the product of R for successive vertex deletions. Its log derivative in λ_v gives Pr(v occupied)=1−1/R(G,v) at λ_v>0 (the identity extends at zero). Thus the packet sum, product of pivots, and fraction recursion all agree exactly.

## Finite-depth certificate
Suppose max degree Δ≥2 and all λ_v≤λ with c=λ/(1+λ). Every ratio lies in [1,1+λ]. At depth h in the recursive tree replace each uncomputed ratio by this interval, and propagate by the reciprocal formula (monotone decreasing in each child). This always encloses the exact ratio. The width in log R at the root is at most
Δ c [(Δ−1)c]^{h−1} log(1+λ), h>=1.
Indeed derivative with respect to a child log R is −(R−1)/R of absolute value ≤c. The root has <=Δ children; every child has <=Δ−1 because its parent vertex was deleted and was adjacent to it before deletion. Apply the multivariate mean-value bound level by level. If (Δ−1)c<1, this is a uniform exponential accuracy certificate without any assumptions about the global graph. Summing the root-width bounds along the product of pivots encloses log Z with total error at most |V(G)| times the same expression. This is a sufficient small-fugacity condition, not a sharp uniqueness threshold and does not handle general dense conflict graphs at λ=2.

On a path graph with λ=2, Z_n=Z_{n−1}+2Z_{n−2}, Z_0=1,Z_1=3, hence Z_n=(2^{n+2}−(−1)^n)/3; the one-branch fraction converges alternately at rate 2^{−n}. For a marked tournament odd-cycle bank with path conflicts, this gives the exact weighted packing sum. Extra actual odd cycles on the unmarked tournament change the conflict graph and must not be suppressed; the result does not identify the unmarked Hamilton count with this path sum.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/c1ccd37c102467dc53fd57481d3b19b884bde0b3 — codex-2026-06-26-S187: add LRC14 automatic fiber zipper
- https://github.com/eliottcassidy2000/math/commit/b23ed2620442d67661a1754d555d942e3530ebe3 — kind-pasteur-2026-03-07-S26: session close-out with THM-061 + W(r) analysis
- https://github.com/eliottcassidy2000/math/commit/f773d45acf75e6756f5f90c0f844478676e3553c — codex-2026-06-22-S86: wire finite Part A and witness attainment (commit 47b4a006)
The automatic fiber zipper, anti-evaluation polynomial, and fixed-denominator covering refutation each distinguish a recursion with retained boundary state from a scalar extrapolation. The peer's path-conflict renewal and its extensive unmarking obstruction give the same caution: a true continued fraction belongs to the actual conflict graph, not just a selected bank.
