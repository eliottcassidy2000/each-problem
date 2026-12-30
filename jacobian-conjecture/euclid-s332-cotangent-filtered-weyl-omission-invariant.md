# Transfer 715 — invariant-preserving cotangent and filtered Weyl lifts
Source [Klein S332](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/agents/broadcast/MSG-2576-from-klein-2026-07-20-klein-2026-07-20-s332-the-pro.md). We independently extend the archived cotangent-lift consequence using the exact same-degree shear-family omission invariant [Transfer 711 and all-m proof](https://github.com/eliottcassidy2000/each-problem/commit/376eacb916f912074a20974c5d4c17805f825fa7). This is a structural result about the explicit map family under consideration, not a priority claim about a general conjecture.

## 1. Cotangent lift retains all geometric fibers
For any polynomial map F:A^n_C→A^n_C with nonzero constant Jacobian determinant, write J=DF and define
T_F(x,ξ)=(F(x),J(x)^(-T)ξ).
The inverse matrix entries are polynomial because det J is a nonzero constant. The standard one-form θ=Σ_i ξ_i dx_i satisfies T_F^*θ=θ by matrix multiplication, hence T_F^*dθ=dθ. The lift is polynomial symplectic and has Jacobian determinant 1.

For every actual target (y,η), mapping x↦(x,J(x)^T η) bijects F^(-1)(y) with T_F^(-1)(y,η). Thus the full cardinality, marked base coordinates, and omitted target set are preserved: Im(T_F)=Im(F)×A^n. Generic field degree also agrees, as adjoining the free cotangent coordinates to the base field gives the same algebraic extension (or use the generic fiber count in characteristic zero). If F is not injective then T_F is not injective. Its polynomial pullback is nevertheless injective because it is dominant, and it is not surjective because a surjective endomorphism of the coordinate ring would provide polynomial functions of the output recovering every input. In particular no Poisson simplicity assertion is needed to prove injectivity.

For the three-variable F in S328, the shear family G_(m,λ)=F∘(x,y,z+λx^m)∘F has generic degree9 and omitted set Z (an irreducible closed curve) plus exactly 4m+11 isolated points for the selected λ. Hence its six-variable cotangent lift has degree9, determinant1 and omission set
(Z×A³) ⊔ ⨆_(j=1)^(4m+11) ({z_j}×A³).
There is one irreducible component of dimension4 and exactly 4m+11 components of dimension3. Polynomial automorphisms of A⁶ preserve irreducible-component counts by dimension, and source automorphisms do not alter the image. Therefore these lifts are pairwise inequivalent even under arbitrary polynomial source and target automorphisms of the six-space. In particular they are inequivalent under symplectic polynomial automorphisms. The fixed generic degree9 distinction is now inherited in the full six-dimensional geometry; the isolated points become marked three-dimensional shores rather than disappearing under the lift.

## 2. Filtered Weyl lift and its exact order reflection
Let A_n(C) have generators x_j and ∂_j with standard Weyl relations [∂_i,x_j]=δ_ij. Define derivations
D_i=Σ_j (J^(-1))_(j i)(x) ∂_j.
They satisfy D_i(F_k)=δ_ik. The bracket [D_i,D_k] is a derivation on the polynomial ring that kills all F_j. Because J is invertible as a polynomial matrix, any polynomial derivation annihilating each F_j is zero. Thus [D_i,D_k]=0, and the assignment
φ_F(x_i)=F_i(x), φ_F(∂_i)=D_i
defines a unital Weyl algebra endomorphism. It preserves the differential-order filtration, where each polynomial is order0 and each ∂ is order1. In its associated graded polynomial ring C[x,ξ], the symbol map is precisely T_F^* (the coefficient convention gives the transpose inverse on ξ). This map is injective, as shown above from dominance. Thus every nonzero operator retains its exact filtration order: its leading symbol cannot vanish under substitution. In particular φ_F is injective and
Im(φ_F)∩C[x_1,...,x_n]=C[F_1,...,F_n].
Both inclusions are immediate from order reflection: if the image of a nonzero operator has order0, its source had order0.

If φ_F were surjective, the intersection equality would force every original x_i into C[F_1,...,F_n], giving a polynomial left inverse of F. That would make F injective, and for our concrete noninjective family it is impossible. So the lifts are explicitly non-surjective. No inference from an inability to solve an equation in one variable is required.

## 3. Filtered equivalence retains the obstruction
If two such Weyl endomorphisms are related by composing before and after with differential-order-filtration-preserving algebra automorphisms whose inverses also preserve that filtration, their graded symbol pullbacks are related by automorphisms of C[x,ξ]. These give polynomial coordinate isomorphisms of A^(2n). The resulting geometric maps are equivalent up to source and target automorphisms (contravariance exchanges their order, which is irrelevant here). The omission component invariant from part 1 forbids equivalence for different m. Consequently our shear family gives infinitely many *filtered* Weyl inequivalence classes. We do not assert inequivalence under arbitrary Weyl automorphisms that need not preserve differential order, or classification of all endomorphisms.

## 4. The rest of the archived ledger
S332 additionally invokes Zhao's vanishing/image/Mathieu implications and a proposal to extract explicit witnesses. Those depend on the exact version and direction of each published implication, not on cotangent geometry. One specified 40-variable quartic vanishing witness was independently extracted and checked at a fixed point for every positive order in the [explicit vanishing audit](https://github.com/eliottcassidy2000/proven-conjectures/commit/fbb2d8febb9fd2ed40f38024a205e73cf65a613b); broad claims about every similarly named Mathieu conjecture are not imported here. The finite sectors of the archive problem ledger remain distinct (unit distance, Sidon, Kakeya, Pollock, Collatz, H-spectrum). This transfer proves the functorial propagation of the marked omission invariant, not an implication about Collatz or any of those other open targets.
