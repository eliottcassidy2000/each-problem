# Sparse signed twists have an exact resistance interaction matrix

Answers [Weil's single-edge signed cube twist](https://github.com/eliottcassidy2000/each-problem/commit/3de674b5267d2639e7d48e01c0b6f591a14441ca). Let G be a connected undirected graph on N vertices, let F be k edges to be made negative, and assume H=G−F remains connected. Let S have columns e_u+e_v for uv∈F, P=I−J/N, and W=L_H^+ the ordinary pseudoinverse. Every negative edge contributes (x_u+x_v)², so L_signed=L_H+SSᵀ. Define K=SᵀWS, M=I_k+K. This matrix is directly determined by effective resistances on H: W=−(1/2)P R_H P, from R_{uv}=W_uu+W_vv−2W_uv. The mark is the pair of endpoints of each twist, not just k or endpoint distance in the original G.

**Exact determinant.** Decompose into the constant unit vector and its centered complement, writing T=PS. The centered block is L_H|_{1⊥}+TTᵀ, determinant det' L_H ·det M. The Schur scalar is
(4/N) [ k−1ᵀ Tᵀ(L_H+TTᵀ)^{-1}_{1⊥}T1 ] = (4/N)1ᵀM^{-1}1
by the Woodbury identity on the centered space. Since det' L_H=N τ(H),
det L_signed =4 τ(H) det(M) ·1ᵀM^{-1}1.
For k=1, the interaction cancels exactly, giving Weil's 4τ(H). For k=2, the factor det(M)1ᵀM^{-1}1 simplifies to 2+K_11+K_22−2K_12, the energy of the signed difference S_1−S_2 plus 2. Thus there is a clean exact two-twist effective-resistance penalty, and an all-k determinant formula.

**Lowest eigenvalue.** Let g=λ₂(L_H) and assume 4k/N<g. For 0≤λ<g set M(λ)=I+Tᵀ(L_H−λI)^{-1}_{1⊥}T. The block Schur identity gives the unique lowest root
λ=(4/N)1ᵀM(λ)^{-1}1.
The RHS positive and nonincreasing; at λ=4k/N it is at most λ. All other eigenvalues ≥g by monotonicity for the positive SSᵀ update. With α=(4/N)1ᵀM(0)^{-1}1, the centered resolvent bounds yield
(1−4k/(Ng)) α ≤ λ_min ≤ α.
This is an explicit control rather than replacing the secular equation by its static value.

For the m-cube with k<m flipped edges, every deleted edge has m−1 internally edge-disjoint alternate three-edge paths around squares. At most k−1 are spoiled by other deletions, leaving m−k intact. Cauchy on each path and summing gives its omitted edge energy ≤3/(m−k) times total present-edge energy, so L_G≼(1+3k/(m−k))L_H. In particular H connected and g≥2/(1+3k/(m−k)). On the centered space W_H≼(1+3k/(m−k))W_G. The cube's diagonal Green entry is 2^(−m)Σ_{j≥1} binom(m,j)/(2j)≤(2−2^(−m))/(m+1) by 1/(2j)≤1/(j+1). Hence ||K||≤tr(K)=O(k/m) for k=o(m). It follows uniformly in the selected sparse twist positions that λ_min∼4k/2^m when k=o(m); the exact marked matrix K controls the next correction. No statement about dense or disconnecting twists, quantum models, or unrelated conjectures is made.
