# Four-card endpoint parity characterizes complete support and reconstructs the symmetric offsets
2026-12-28 · chronological transfer339 from [kind-pasteur S24](https://github.com/eliottcassidy2000/math/commit/6928755c7af86695f08f476e50063dbba2f12de9)

The archived session observed nonzero odd-centered coefficients after removing an edge or breaking the complementary constant. Already-established [S23 skew-component cancellation](https://github.com/eliottcassidy2000/each-problem/commit/0cc72ab22b8cf6271cae467b77861f8b4aade6f6) proves the complete constant-complement case. Here we strengthen the necessity statement precisely for hereditary marked four-card tests, including a degenerate exception to blanket completeness claims, and reconstruct all relative symmetric weights from the failure coefficients.

## 1. The four-card local coefficient

For distinct a,b,u,v define M[a,b] on this four-vertex card by the signed two-path cover as in the archive. Write each arc weight t_ij=ρ b_ij+s_ij with b_ij=b_ji and s_ij=−s_ji. First suppose independent formal skew variables on every unordered pair. Direct enumeration of the six rooted path covers gives
M = t_bu t_uv+t_bv t_vu−t_ua t_bv−t_va t_bu+t_uv t_va+t_vu t_ua.
In particular the coefficient of ρ s_bu is
b_uv−b_av.
This is a **named difference of symmetric offsets incident at v**, not a scalar global failure. The other four rooted skew coefficients similarly read b_uv−b_au, b_bv−b_uv, b_bu−b_uv and the combination b_bu−b_bv+b_av−b_au for s_uv.

Thus vanishing of every odd-centered coefficient on every four-card and every ordered root choice implies b_uv=b_av whenever u,a,v distinct (choose b a fourth vertex). All edges meeting any vertex have equal symmetric coefficients, and the complete line graph is connected, so every b_ij has one common value β. Conversely if they are all β, arc weights have common complement t_ij+t_ji=2ρβ, and the full all-order parity theorem applies with centered variable ρβ. This is an exact *local-to-all-order* certification for the complete formal edge-weight family on n≥4.

## 2. Minimal linear reconstruction

The full vector of these marked coefficients determines all relative symmetric offsets up to one common shift, with rank binom(n,2)−1. It is possible to read precisely that many coefficients, no repeated queries needed: choose reference edge 12. For i≥3, read b_(1i)−b_(12) at a four-card with v=1,u=i,a=2. Then for every i,j≥2 distinct, except the reference where already known, read b_(ij)−b_(1j) at a card with v=j,u=i,a=1 (choose a fourth b arbitrarily). Each read is the coefficient of ρ s_bu, and gives one new relative edge value. The resulting triangular system requires exactly the rank number of scalar observations. Adding the absolute reference value reconstructs all b. The failure bank therefore has a precise information geometry, rather than only detecting a violation.

## 3. Sparse support classification (hereditary four-card condition)

Now start from a simple undirected support graph G on n≥4; on present edges put t_ij=ρ+s_ij with independent skew variables, on absent edges t_ij=0. Suppose every induced four-card and ordered root pair has a signed transfer even in ρ.

Take any present edge ij of an induced four-card with other sites k,l. In the coefficient formula choose b=i,u=j,a=k,v=l. Since s_ij is still independent, its ρ coefficient forces E_jl=E_kl, where E is support adjacency. Interchanging k,l forces E_jk=E_kl. Swapping i,j yields E_il=E_kl and E_ik=E_kl as well. Thus all five other edges of that four-card have identical presence bits. A four-card containing a present edge must therefore be either complete or contain exactly that one edge. No exhaustive graph enumeration is needed.

If the full graph has at least two edges, they occur in some induced four-card (extend their union if it has fewer than four sites), which must be complete. Fix this K4. Each other vertex together with any three of its sites forms a four-card with at least three edges, thus is complete, giving adjacency to the entire K4. Any two exterior vertices together with two original K4 vertices then also give a complete four-card; hence the whole graph is complete.

Conversely the complete graph satisfies the known theorem and a graph with at most one edge satisfies the hereditary four-card condition trivially: a two-root cover of four vertices needs exactly two distinct edges, hence its polynomial is zero. So the exact graph classification is **complete or at most one edge**.

This does not assert that parity on just one full-order pair detects every missing arc: a sparse graph may have all full-order path covers vanish. The result answers the natural hereditary marked condition and explains why the raw blanket "both conditions necessary" needs a nondegeneracy or four-card qualification.

The adjacent concepts are the [paired CRT address read](https://github.com/eliottcassidy2000/each-problem/commit/0c5284aba8c60707ee92ceec67a3cf129c267541), [named skew path-component observer](https://github.com/eliottcassidy2000/each-problem/commit/0cc72ab22b8cf6271cae467b77861f8b4aade6f6), and the archive's four-card local computations in S24. The added theorem is linear tomography of the precise defects plus an all-order hereditary classification, not unrestricted Hamilton count realizability.
