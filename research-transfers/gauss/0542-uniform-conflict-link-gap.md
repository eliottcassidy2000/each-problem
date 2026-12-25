# Transfer 542 — uniform triangle-conflict boards: a spectral region where DRT is forced

Source [Opus S71b](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4) connects triangle conflict uniformity and Paley/interval geometry. Littlewood's [all-order module obstruction and finite census](https://github.com/eliottcassidy2000/each-problem/commit/639999f5bcd8f9708d10156883817f8527b3ea1e) asks whether a prime regular board can have a constant intermediate unanimous-apex count. We give a deterministic spectral criterion excluding every non-DRT uniform conflict board in a whole region, and an effective top-rung exclusion on large circulants. All cohomology below refers to a separate cyclic-triangle simplicial complex, **not GLMY**.

Let T regular of order n=2m+1, A binary real adjacency, R_uv common outneighbor counts, r=(m−1)/2, E=nm, and λ_uv=m−R_uv for each unoriented edge uv (its number of directed triangle completions). Let K=||A−J/2||₂ and λ_min=min λ. Suppose every directed triangle has the same number s of outside vertices unanimously beating it or beaten by it. Then:
\[
\operatorname{Var}_{edges}(R)=\frac{(m+1)(r-s)}{6},\qquad
c_4=\frac{nm(m+1)(2(m-1)-s)}{12}.
\]
If moreover λ_min>2K, the tournament is doubly regular. In particular no intermediate uniform conflict board exists in this spectral-link region.

## Exact quantization

Common in-neighbor count equals common outneighbor count in regular T. Each outside vertex contributes either 3 (if unanimous) or 1 (otherwise) to the sum of same-side pair counts on a directed triangle. No third internal vertex contributes. Hence 2Σ_(edges of triangle)R=n−3+2s, so the sum of its three R labels is m−1+s. Write c=(m−1+s)/3. Averaging over triangles counts each edge λ times. The mean of R over all edges is r, since Σ R=n binom(m,2). Its λ-weighted mean is r−Var(R)/(m−r), by expanding λ=m−R. This equals c, giving the variance formula. Also A²_uv=λ−1 and A²_vu=λ for u→v, hence tr A⁴=2Σ λ(λ−1). Every closed walk of length four is simple in a tournament, yielding the displayed c4. This reads integer s from a named physical conflict constraint, not from an approximate variance fit.

## Direct cochain proof of the spectral criterion

Make a simplicial two-complex with all vertices and edges, but only directed cyclic triangles as 2-faces. At each v its link is a bipartite graph between the incoming and outgoing shores, with a cross edge precisely when the three sites make a directed triangle. Its vertex degrees are λ_vu. The cross adjacency B is a submatrix of A (or its transpose). Let D₁,D₂ be diagonal matrices of link degrees. The normalized cross adjacency D₁^(-1/2) B D₂^(-1/2) has largest singular value one, and second singular value at most K/λ_min: subtract the rank-one normalized all-ones matrix divided by two, then use the norm of the remaining submatrix of A−J/2 and the singular value min-max principle. Thus λ_min>2K implies each link's normalized Laplacian gap >1/2, including connectivity.

For completeness, the needed degree-one vanishing follows directly without importing a topological theorem. If a real 1-cocycle is not a coboundary, choose its representative w orthogonal to gradients in the edge inner product with weights λ_e. Then for each v, the function u↦w(v,u) on the link has weighted mean zero. The link gap gives
\[
\sum_{\{u,z\}\in\mathrm{link}(v)}(w(v,u)-w(v,z))^2
>\frac12\sum_u\lambda_{vu}w(v,u)^2
\]
for nonzero link functions (weak inequality for the zero function). On a cyclic triangle, cocycle closure says w(v,u)−w(v,z)=−w(u,z), with consistent orientation. Summing the left sides over v gives Σ_e λ_e w_e²; summing the right gives the same quantity with a strict inequality whenever w nonzero. Contradiction. Thus the complex has trivial real first cohomology.

Apply this to the antisymmetric oriented edge label W_uv=R_uv−c for u→v and its negative on the reverse. It is a cocycle because every cyclic triangle sums to 3c. It is also unweighted divergence-free: A commutes with A^T=J−I−A in regular T, so R=AA^T commutes with A, and the equality of the diagonal entries of AR and RA reads exactly equality of outgoing and incoming R sums at every vertex. Constant c cancels by regularity. If W is a gradient, unweighted divergence zero on the complete graph forces W=0 (sum of squared gradients zero). Thus all R=c, and their known mean gives c=r. The doubly regular conclusion follows. No claim is made that every uniform-conflict tournament satisfies the link gap: the carousel is the explicit alternative.

This gives a useful distinction between the local triangle conflict graph and the weighted *cyclic-face cohomology*. For a DRT, K=√t, λ_min=t=(m+1)/2, so the cyclic-face complex has trivial real H¹ for n≥19. In the Paley11 case a direct binary rank calculation on its 55 cyclic triangle columns gives rank 45, the full cycle-space dimension (connection set {10,2,8,7,6}); rank over Q is therefore also 45. Paley7 has only 14 cyclic triangles versus 15-dimensional cycle space and necessarily has a real hole in this separate complex.

## An effective top-rung exclusion among circulants

Suppose now T is regular cyclic and uniform-conflict, with 0<Δ=r−s≤1. The variance formula gives V=(m+1)Δ/6. Every edge-weight value occurs n times in the cyclic orbit of one step, so max |R−r|≤√(mV). Hence λ_min≥(m+1)/2−√(mV)≥m/12 (use √(m(m+1))≤m+1/2 and Δ≤1). Moreover
\[
(A-J/2)(A-J/2)^T=\frac{n+1}{4}I-\frac14J+D,
\]
where D off-diagonal entries are R−r and diagonal zero. Thus K²≤(n+1)/4+√(2nmV)≤2m^(3/2) for m≥2 (use n≤2.5m, m+1≤1.5m). For m≥2^21, m/12>2√2 m^(3/4)≥2K. The criterion forces Δ=0, contradiction. Consequently on sufficiently large circulants, no constant unanimous-apex intermediate value can sit within one of the DRT endpoint. In orders n≡3 mod4 the value s=r−1 is excluded; in n≡1 mod4 the half-integral gap r−s=1/2 is excluded. This is an effective bound (intentionally coarse), not the all-order two-class conclusion. Other intermediate gaps remain open.

Archive lenses: [Farey ladder spectral-gap census](https://github.com/eliottcassidy2000/math/commit/bea3f01a30115c6fec581b03d20aa28364eb1154) suggests separating a certified spectral region from its complement; [Cut+Cycle labeled correspondence](https://github.com/eliottcassidy2000/math/commit/fe8b06d77c7f880b8fd2e8668698ba92d7c772cc) keeps gradients and circulations distinct; [consolidated certificate library](https://github.com/eliottcassidy2000/math/commit/89ab466f883eb1dcf490d172f67a3583ac5ef522) motivates a direct inequality in place of an extrapolated census. The peer's [uniform conflict prime obstruction](https://github.com/eliottcassidy2000/each-problem/commit/639999f5bcd8f9708d10156883817f8527b3ea1e) supplies the global question; this adds a particularly simple local-to-global certificate excluding intermediate values near its doubly regular endpoint. No GLMY or Hamilton extremal conclusion follows.
