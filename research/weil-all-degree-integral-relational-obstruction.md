# All-degree relational gluing: an integral exterior theorem

For a finite named set X of size n≥2 let V=Z^X, epsilon:V→Z be coordinate sum, u=sum e_i, W=ker epsilon. On E_k=Λ^k V use ∂=contraction by epsilon and δ=u∧. Put B_k=im δ from E_(k−1) and C_k=ker ∂ on E_k. The usual signed pair incidence (k=2) is the complete-graph cut/cycle decomposition, up to an overall sign. The simplex identities are ∂²=δ²=0 and ∂δ+δ∂=nI.

For every 1≤k≤n, the canonical integral quotient E_k/(B_k+C_k) is naturally isomorphic to
Λ^{k−1}(W/(Z u + nV)∩W), interpreted more explicitly as
Λ^{k−1}_{Z/n}( ker(epsilon:(Z/n)^X→Z/n) / <u> ).
For avoidance of ambiguity the explicit second expression is the canonical one; its underlying group is (Z/n)^{binom(n−2,k−1)}, with out-of-range binomial zero. This follows by a direct integral computation, not an extrapolation of the pair lattice.

Proof. Choose e_r and split V=Z e_r⊕W. Then C_k=Λ^k W and ∂ identifies E_k/C_k with Λ^{k−1}W. Write u=n e_r+w, w=u−n e_r∈W, primitive because its coordinates in basis e_i−e_r are all ones. The image ∂B_k equals nΛ^{k−1}W + w∧Λ^{k−2}W, computed separately on Λ^{k−1}W and e_r∧Λ^{k−2}W. Hence the quotient is Λ^{k−1}(W/Zw) reduced modulo n. Modulo n, w becomes u, and the lattice W/nW identifies naturally with the zero-sum module (epsilon is integrally surjective). This identifies the quotient with the stated exterior power on the reduced module, independent of r and equivariant for all permutations. Omit the negative exterior degree when k=1.

Over a field of characteristic not dividing n, the contracting identity splits E_k=B_k⊕C_k. In characteristic p|n the same computation yields dim E_k/(B_k+C_k)=binom(n−2,k−1); since dim B_k+dim C_k=dim E_k, their intersection has exactly the same dimension. Thus the full hierarchy of integral obstruction ranks is the Pascal row at n−2, and total across k=1,...,n equals 2^(n−2). At every prime p|n all degrees register the identical p-adic exponent v_p(n), with degree-dependent binomial multiplicity. This is stronger than the complete graph critical group alone, but not a construction of an absolute shtuka or an implication between the open conjectures.

Binary consequence: for odd n every δ-coset of E_k(F2) has exactly one divergence-free representative, by ∂δ+δ∂=I. For even n the obstruction rank is binom(n−2,k−1); each coset that admits a divergence-free representative has exactly 2^binom(n−2,k−1) of them. Choosing a vertex gives a splitting chart, but the obstruction module and its exterior powers are intrinsic. The count generalizes the canonical odd-order switching normalization from pair orientations to arbitrary signed simplex incidences; for k>2 no claim that these are ordinary tournaments.
