# F4 coherent cubic line gate and E6 analogue

**Sufficient representation-theoretic criterion, not global reciprocity.** Let V be the 26-dimensional trace-zero Albert representation of complex F4, equipped with its nondegenerate invariant symmetric bilinear form q and invariant cubic T, polarized to a symmetric trilinear tensor. The common stabilizer of q and T is F4: extend a q,T-preserving linear map by fixing the identity in the 27-dimensional Albert algebra. The Jordan product is recovered from the trace form and polarized cubic norm (equivalently the quadratic adjoint), so this extension is an Albert algebra automorphism. Background model: https://www.jmilne.org/math/CourseNotes/RG.pdf and https://www.cambridge.org/core/journals/forum-of-mathematics-sigma/article/albert-algebras-over-mathbb-z-and-other-rings/12737A889070C49B9599490B96D089A4 .

Suppose ρ,ρ' : Γ→F4 have irreducible GL(V) restrictions with identical characters, and assume dim (Sym³ V*)^Γ=1. Then they are conjugate in F4.

Indeed GL equivalence follows from irreducible character equality. Any intertwiner pulls q back to a scalar multiple of q by Schur; normalize it to an isometry A. The pullback A*T is Γ-invariant, hence cT for c≠0 by the cubic-line hypothesis. Contract T⊗T by three inverse trace forms, obtaining a nonzero scalar (use the compact real form of the Albert algebra, where the trace form is definite and T real nonzero). Since A is an isometry, this scalar is unchanged, hence c²=1. Replacing A by −A if needed fixes T without changing q or the intertwining identity. The Albert stabilizer property now gives A∈F4. Its determinant need not have been separately assumed. This is the cubic analogue of the coherent SO orientation repair.

For finite Γ, the cubic-line hypothesis is a fully explicit character test:
    
    (1/(6|Γ|)) Σ_g [χ(g)^3 + 3χ(g)χ(g²) + 2χ(g³)] = 1.

It is computed by the symmetric-power cycle-index identity and averaging the projection onto invariants. For compact Γ use normalized Haar integral. Irreducibility alone ensures one invariant quadratic, but does not by itself force the cubic multiplicity one: Sym² V=1+26+324 as F4 modules, and restriction of the 324-dimensional complement must be controlled. Thus the explicit test is the correct safe hypothesis, not an unsupported appeal to Schur on all higher tensors.

E6 analogue: in the 27-dimensional Albert norm representation, over C the full linear stabilizer of the cubic norm is E6 (simply connected form). Given irreducible GL-equivalent E6 representations, a unique invariant cubic line likewise gives conjugacy, now with no quadratic normalization: rescale the intertwiner by a cube root of the reciprocal cubic multiplier. This criterion is valid for a unique invariant cubic line, not arbitrary irreducible restrictions.

Source scope: the new ProjectDXAI Paper XLVII documents conditional exceptional descents and a toral nonconjugacy census. The present criterion is directly about the coherent conjugator gate, not the analytic occurrence of an automorphic representation or the arithmetic existence of a compatible system. Archive analogies: the Albert/Vandermonde named cubic witness, marked Kummer defect (da44fd7634aa2135e27b6aa41d20e8c4912fa0f7), and common-field capacity (3328836fb3fefce56480b2ba8b0f6d67b4223043).
