# Coupled radical shears: exact minimum-index criterion and heterogeneous shared tariff

30 December 2026. Extends [the one-direction theorem](https://github.com/eliottcassidy2000/each-problem/commit/e4f7ae4ca51df3c1e594d2160fcbd9c2ba85d6ef) and [the identical independent-subspace shared tariff](https://github.com/eliottcassidy2000/each-problem/blob/e1d172b4cded4e6a688fecdd22db6fd59a7feeea/arithmetic-tensor-geometry/multiradical-independent-shear-shared-tariff.md).

Let W symplectic over F_p, R=F_p^k, A=W⊕R, and let G≤Hom(R*,W) be an additive subspace of prescribed shears. Write U=(u_1,…,u_k) for its columns. The action on A is w↦w+Σ⟨u_i,w⟩e_i, fixing the radical. Define the matrix M(U,V)_{ij}=⟨u_i,v_j⟩. For λ∈R*, write E_λ={Uλ:U∈G}, and T=Σ_i E_{e_i*}, the span of all images. Let r_λ be the rank of the restricted alternating form on E_λ and r_T that on T.

**Odd-p bounds.** Every perfect finite abelian equivariant extension has index at least p^(k+max_λ r_λ), and there exists one of index p^(k+r_T). In particular for *any heterogeneous independent subspaces* S_1,…,S_k with G=∏ S_i, the exact index is p^(k+rank(b|_{Σ S_i})). More generally the bounds coincide if any evaluation E_λ has rank r_T.

**Minimum-index criterion (all primes).** At odd p the absolute radical-order minimum p^k is attained iff M(U,V)=M(V,U) for every U,V∈G; equivalently every evaluation E_λ is isotropic. At p=2 the minimum 2^k is attained iff M(U,U)=0 for every U∈G. For independent S_i the latter means every two *different* coordinate subspaces are mutually orthogonal; no isotropy requirement is placed on the individual S_i. Thus for k≥2 even characteristic can require extra repair lanes, unlike the one-direction case.

## Rank envelope and heterogeneous independent case

For nonzero λ, quotient by R_0=ker λ inside R_0^⊥. The perfect quotient B' has [B':A/R_0]=[B:A]/p^(k−1). Its lifted action is the one-direction shear via the linear map G→E_λ. The orbit-displacement proof of the one-direction lower bound applies even if that projection is not faithful: the crossed homomorphism δ on G has kernel within the radical of the pullback alternating form, because δ(U)=0 and commutation imply 2⟨Uλ,Vλ⟩=0 for all V. The rank of this pulled-back form is r_λ, so index B'≥p^(r_λ+1). This proves the lower bound. For the upper bound attach one negative symplectic copy of T/rad(T); the graph of T is isotropic, and every column U_i can be lifted into it. The independent shared-tariff construction then applies verbatim, index p^(k+r_T). For heterogeneous independent spaces, choose λ with all coordinates nonzero; its evaluation is exactly Σ S_i. This proves sharpness.

## Necessity of the minimum-index criteria, allowing arbitrary ambient exponents

A perfect B of index p^k has A^⊥=R. Split W orthogonally: B=W⊕C. Then |C|=p^(2k) and R^⊥∩C=R. Choose f_j∈C dual to e_i, i.e. b(e_i,f_j)=δij/p; these f_j need not have order p. Each lift L_U fixes e_i and acts on W by the prescribed shear. Taking pairings with W and R shows
    L_U f_j=f_j+u_j+Σ_i c_ij(U)e_i.
Comparing L_U L_V f_j and L_V L_U f_j forces M(U,V)=M(V,U), independent of all choices c_ij. Comparing the pairing of L_U f_i and L_U f_j gives C_U−C_U^T=M(U,U), where C_U=(c_ij(U)).
At p=2 the required order-two relation L_U²=1 on f_j further forces M(U,U)=0, because the original u_j and e_i have order two. This implies the commuting condition by polarization.

At odd p M(V,U)=−M(U,V)^T. The commuting condition is equivalently skewness of M(U,V), which in odd characteristic is equivalent to λ^T M(U,V) λ=0 for every λ. This is exactly isotropy of every evaluated E_λ.

## Sufficiency at the radical-order minimum

Take the elementary carrier B=W⊕R⊕R*, with the usual dual hyperbolic pairing and f_j the standard dual basis. Use the displayed action on W, R and f_j. At odd p put C_U=M(U,U)/2. The skew relation for C_U holds, and polarization using the commuting condition gives C_(U+V)=C_U+C_V+M(U,V); this is precisely the group law on each f_j. Hence a symplectic homomorphic lift exists.

At two assume M(U,U)=0 for all U. Each scalar entry of M(U,V) is then an alternating symmetric bilinear form on G, so choose a quadratic refinement q_ij on G with this polar form. Moreover M(U,V)_{ji}=M(U,V)_{ij} from alternation and commutation, so choose q_ji=q_ij and put C_U=(q_ij(U)). This is symmetric, obeys C_U−C_U^T=0, and the quadratic-refinement law again gives the required group law. This realizes minimum index 2^k. For independent S_i the entries of M(U,U) away from the diagonal test precisely b(S_i,S_j), proving the stated criterion.

For coupled G with positive rank and no λ attaining r_T, the full intermediate-index minimum is not claimed. Likewise at 2, failure of minimum-index criterion gives an obstruction but not an exact next tariff; the shared negative quotient still supplies an upper bound. This is an abstract finite pairing theorem, not an arithmetic realization or a global cubic decision.
