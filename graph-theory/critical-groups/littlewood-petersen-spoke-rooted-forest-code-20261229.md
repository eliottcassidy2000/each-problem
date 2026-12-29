# Marked complete-graph forest code for the Petersen surgery ladder

Extends the [marked tree law](https://github.com/eliottcassidy2000/each-problem/commit/463a1c6f038273c282b219cbb9a5bbef37a089f9). For m≥2 use that graph G_m with parent o, endpoint shores A,B, midpoints c_i and m root spokes. Put h=m−1,k=3m+1,ℓ=2m−1.

Let z_i weight the named root spokes; the other edge weights are one. Ground o. The endpoint block [[mI,I−J],[I−J,mI]] has determinant ℓ[h(m+1)]^(m−1): constant eigenvalues1,ℓ and sum-zero eigenvalues h,m+1 each of multiplicity m−1. Its coupling to C is −I on each shore. The symmetric endpoint inverse acts by 1 on constants, 1/(m+1) on sum-zero modes. The Schur complement on C is therefore diag(z_i)+(2/(m+1))(mI−J), the grounded weighted complete graph on m midpoint vertices with internal edge weight 2/(m+1). Thus
`τ(z)=ℓ[h(m+1)]^(m−1) det(diag(z)+(2/(m+1))(mI−J)).`

For a specified nonempty spoke set S, j=|S|, the coefficient of ∏_{i∈S}z_i is the endpoint determinant times the complementary principal minor of the scaled complete-graph Laplacian. The latter is (2/(m+1))^(m−j) F_m(S), where F_m(S) is the number of forests of K_m with precisely one specified root of S in each component. By the all-minors matrix-tree theorem, or direct determinant of mI−J on the m−j remaining indices, F_m(S)=j m^(m−j−1) for j<m and 1 when j=m. Consequently the exact number of original trees with spoke set S is
`N(S)=ℓ h^(m−1)(m+1)^(j−1)2^(m−j) F_m(S).`
This gives a literal finite code: an S-rooted complete-graph forest, one label in [ℓ], m−1 labels in [h], j−1 labels in [m+1], and m−j bits. The cardinalities match for every named S. Order original spanning trees lexicographically by sorted edge lists within S and order codes lexicographically by forest lists and registers; matching equal ranks gives an actual spoke-preserving set bijection. It is an enumerative, nonlocal bijection, not a local physical correspondence between tree edges and register symbols. The latter remains open.

For Petersen m=3 this gives N(S)=240,320,320 for j=1,2,3 respectively, reproducing degree totals 720,960,320.

Dividing by τ(1)=ℓ(hk)^(m−1), with q=(m+1)/k, gives exact mask probability
`P(spokes=S)=(j/m) q^(j−1)(1−q)^(m−j).`
Equivalently its entire multivariate PGF is (1/m)Σ_i z_i∏_{j≠i}(1−q+qz_j). Choose one mandatory index uniformly and include every other index independently with probability q. This is a marked latent sampling law, not independence of actual physical tree edges or a canonical choice of mandatory spoke for a given tree. A uniform code conditional on the sampled subset, followed by the finite rank bijection, samples the original uniform trees without claiming efficiency.

Independent reviewer confirmed the Schur elimination, all exact mask coefficients and scope. The factorization preserves the actual spoke set, whereas a scalar determinant and critical-group cardinality alone cannot provide a local bijection.