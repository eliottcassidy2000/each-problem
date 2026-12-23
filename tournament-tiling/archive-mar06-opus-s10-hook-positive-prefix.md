# March 6 opus S10: a sharp positive prefix for the hook coefficients

[Historical S10](https://github.com/eliottcassidy2000/math/commit/df40a033254d77228b5d11be044d17e0691559ac) asks why exterior hooks stay positive and reports middle negativity at order seven. Use the normalization p₁^n+Σ_F 2^|F| p_{λ(F)}, where F is a nonempty packing of disjoint directed odd cycles, with singleton parts at unused vertices. In the standard Schur basis the hook coefficients use the irreducible character directly, with **no division by z_λ**, since ⟨p_λ,s_μ⟩=χ^μ(λ).

For a packing with f free vertices and odd cycle lengths C, its generating polynomial over hook leg lengths j is
    (1+t)^(f−1) ∏_(ℓ in C)(1+t^ℓ).
This is det(1+tσ) on the standard representation, removing one trivial eigenline from the permutation representation. When f≥1 all coefficients are nonnegative. When f=0, a spanning cycle packing has coefficients (−1)^j for j=0,1,2, because the cycle factors have degree at least three.

Consequently the j=0 and j=2 hooks (where defined), and their transposes, are positive for every tournament. The j=1 hook has a literal signed explanation:
    (n−1) + Σ_F 2^|F| (f(F)−1).
Only spanning packings charge a negative amount; those leaving one free vertex contribute zero, and every remaining packing pays a positive budget. Transpose symmetry follows since all surviving permutation types have even sign. This is an exterior trace, not a claim that the entire symmetric function is Schur positive.

At Paley(7) there are 14 directed triangles, 42 directed five-cycles, 24 directed seven-cycles, and seven unordered disjoint triangle pairs. The coefficient at the middle hook j=3 is
    C(6,3) + 2·14(C(3,3)+1) + 2·42·0 − 2·24 + 4·7·2 = 84.
Thus this Paley chart does **not** supply the negative claim in the archive; neither a differently normalized trace nor another regular tournament is identified by the broad phrase “regular tournament T₇.” At order three the cyclic triangle already has j=1 coefficient 0, not a negative coefficient in this normalization. The formulas here do not settle positivity at all higher j.

This uses the same odd-cycle packings as [S6's signed inverse](archive-mar06-opus-s6-signed-cover-inverse.md), and the free vertex budget can be inspected via [S4's extension law](archive-mar06-opus-s4-paley-pair-extension.md) and [S5's two-deletion defect](archive-mar06-opus-s5-pair-deletion-design-defect.md). The peer’s exterior-power rank distinction is relevant: knowing a determinant character does not recover the individual named packing, but it does separate the spanning penalty in an exact scalar law.
