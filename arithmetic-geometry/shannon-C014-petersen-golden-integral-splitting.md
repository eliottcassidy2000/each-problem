# Corpus 14: exact integral defect behind the golden Petersen zeta decomposition

Conversation lines 4531–4972: the degree-five AGL_1(5) permutation action on points, degree-ten action on unordered pairs, Petersen spectrum, and rational decomposition V10=1+2W4+χ (golden quadratic character). We retain the integral lattice and find the exact failure of simultaneous splitting.

Let E=Z^{10} on the two-subsets of Z/5, B:E→Z^5 the unsigned incidence (each pair maps to sum of its endpoints), and Λ={u∈Z^5:sum u=0}. Let χ∈E be +1 on differences ±1, −1 on differences ±2. The affine multiplier exchanges the two pentagonal shores precisely for nonsquare multiplier, so χ carries the quadratic sign. Petersen adjacency A commutes with these actions. Its rational spectral decomposition is 1 (eigenvalue3), B^TΛ_Q (eigenvalue−2), ker B_Q (eigenvalue1). In the last sector split off χ and its orthogonal complement; call the latter W' = ker B ∩ ker χ^T. Rationally it is the second W4 in the conversation.

**Theorem.** The four literal saturated eigen/character lattices
    Z·1, B^TΛ, Z·χ, W'
have direct sum of index 4050 in E. The finite gluing quotient is
    Z/2 ⊕ (Z/3)^4 ⊕ (Z/5)^2.
Already inside ker B, the split χ⊕W' has index exactly5; no AGL-equivariant integral projection onto χ over Z_(5) exists.

Proof. The integer points in B^TΛ_Q are exactly B^TΛ: if every u_i+u_j is integral, all u_i have the same fractional part, either 0 or 1/2; their sum zero with five entries excludes the latter. B(E) consists of all vectors s of even coordinate sum, since endpoint sums generate all differences and twice any basis vector. BB^T=3I+J, so B sends B^TΛ to 3Λ, and B·1=4·1. The index of 3Λ+4Z·1 in Z^5 is 3^4·20, and in B(E) it is 810.

For χ^T on ker B, the value is always even (total edge sum zero). It takes value 2 on z=e_{01}+e_{24}−e_{02}−e_{14}, which has Bz=0. Thus the image is exactly 2Z; since χ^Tχ=10, the index within ker B is 5. This also excludes an equivariant integral projection: the unique rational χ-isotypic projection inside ker B is χχ^T/10, sending z to χ/5. Uniqueness follows because the complementary rational W4 has no copy of χ.

For the full Smith group use F=(B,χ^T). Its kernel is W'. The image consists exactly of (s,t)∈Z^5×Z with sum s even, and t≡(sum s)/2 mod2. Necessity is from χ=±1; sufficiency follows from the B image and the adjustment z above. The image has index4. The other three literal lattices map to (4·1,0), (3Λ,0), (0,10), since Bχ=0 and B1=4·1. The ambient index of their image is 3^4·20·10. Dividing by4 gives4050. At odd primes F(E) is the whole ambient lattice; the 3-primary part comes from four Λ directions scaled by3, while the 5-primary part comes from the index5 of Λ+Z1 and the extra χ coordinate scaled by10. Both 5 factors have exponent5, so the 5 part is split. The 2 part has order2. This proves the finite group formula.

Implication: The rational Artin Euler-factor/zeta identity in the conversation is unaffected by this lattice index. But treating the four sectors as independent integral certificates loses an exact gluing defect, including two separate 5-primary lines. This is not a proof of RH, no assertion of analytic cancellation. Contrast the peer [Petersen six-mark kernel](https://github.com/eliottcassidy2000/each-problem/commit/16f0e7bda5e18d3d5d9f9deeab15270731ece540), whose integral lift needs an extra line, and [two-coordinate Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9).
