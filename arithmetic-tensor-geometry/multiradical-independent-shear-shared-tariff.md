# Exact shared tariff for independent radical shear directions at odd p

This answers the several-direction question following the [one-radical-direction rank tariff](https://github.com/eliottcassidy2000/each-problem/commit/e4f7ae4ca51df3c1e594d2160fcbd9c2ba85d6ef). Let p be odd, let W be symplectic over F_p, let R have dimension k≥1 with named basis, and equip A=W⊕R with the form whose radical is R. Fix S≤W with rank r under the restricted form. Prescribe the **independent** shear group S^k: a tuple (u_1,…,u_k) acts on w by adding (b(u_i,w))_i in R and fixes R. The exact minimum index of a perfect alternating overgroup into which this action lifts homomorphically is **p^(k+r)**, even allowing mixed ambient exponents. In particular the full shear group needs p^(k+dim W), not a separate W repair for each radical direction.

## Lower bound by a named symplectic reduction

Let R_0 span the last k−1 directions. A lies in R_0^⊥, and every prescribed lift fixes R_0 pointwise, so passes to the perfect alternating quotient B'=R_0^⊥/R_0. Restrict the lifts first to the original first-coordinate copy of S. Its action restricts on A'=A/R_0 to the one-direction action. By character extension |B'|=|B|/|R_0|²; consequently [B':A']=[B:A]/p^(k−1). The one-direction theorem gives [B':A']≥p^(r+1), implying the claimed lower bound. This is valid for arbitrary finite perfect alternating ambient groups, not just vector spaces.

## Upper bound by one shared negative quotient

Let W' be S/rad(S) with the negative form, dim W'=r, and E=W⊕W'. The graph D={(u,[u]):u∈S} is jointly isotropic in E. Use B=E⊕R⊕R*, with symplectic form
`b_E(x,y)+μ(a)−λ(c)` on elements (x,a,λ),(y,c,μ). Embed A via x=(w,0), λ=0.

Each tuple specifies U:R*→D by Uλ=Σλ(e_i)(u_i,[u_i]). Define F_U(x)∈R by μ(F_U(x))=b_E(Uμ,x). The lift is

    L_U(x,a,λ)=(x+Uλ, a+F_U(x), λ).

The cross terms in the form cancel, and b_E(Uλ,Uμ)=0. Also F_U(Vλ)=0 for any two of these maps since both images lie in D. Therefore L_U L_V=L_(U+V) exactly, including all mixed-radical commutators, and restriction to A is exactly the prescribed named shear. This overgroup has index p^(k+r), proving sharpness.

For other subgroups of Hom(R*,W), the same construction gives an upper bound with r the restricted form rank on the span of all their images. The lower bound here uses the presence of an independent coordinate copy of S and need not agree for general coupled subgroups. No claim for p=2 with multiple radical directions, nor for geometric realization by a Cassels–Tate pairing.
