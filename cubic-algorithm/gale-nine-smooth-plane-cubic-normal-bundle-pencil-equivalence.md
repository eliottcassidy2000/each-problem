# Nine-site Gale plane: a smooth cubic through the marks forces the pencil

2026-12-30. Strengthens the [rank-54 geometric exclusion](https://github.com/eliottcassidy2000/each-problem/commit/0f446124642957438ed2d42d6a5135332ceae70a) and the [coprime pencil / Veronese reduction](https://github.com/eliottcassidy2000/each-problem/commit/f39b46cd5aa099e36605591360c8de425bb60b62) by a normal-bundle argument. This is an exact closure of the smooth auxiliary plane branch of the rank-defect equivalence, not a positive arithmetic seed.

**Theorem.** Let nine distinct points span P^5 and have simple rank-three Gale dual Z in P^2. Suppose a smooth plane cubic D contains Z. If D is the only plane cubic through Z (up to scalar), every cubic in P^5 singular at the nine primary marks is singular along a whole elliptic normal sextic. In fact the vector space of double cubics has dimension exactly two. In particular an *isolated* nine-node fourfold whose Gale marks lie on any smooth plane cubic must have a second independent plane cubic through them. In this case the two are coprime and the earlier Veronese pencil reduction applies. This result concerns geometric conditions, valid after algebraic closure; the rank test descends.

## 1. Exact Gale dual embedding from residues

Work geometrically in characteristic zero, write H=O_D(1) (degree three) and let Z also denote the sum of the nine distinct points on D. The embedding line bundle of the primary elliptic normal sextic is
    L=O_D(Z) tensor H^{-1},     deg L=6.
For clarity, this is not an inference from a generic configuration. The evaluation space of H0(D,H) in the nine named fibres has dimension three. The six-dimensional space H0(D,K_D(Z) tensor H^{-1}) is paired to it by the actual residue pairing: products are meromorphic differentials with at most simple poles at Z, and the sum of residues is zero. After choosing fibre trivializations the residue weights are nonzero; the six-dimensional evaluation map is injective since the line bundle has degree six < nine. Thus its image is exactly the Gale orthogonal complement (up to column scalars). As K_D is trivial, L is the indicated bundle. A line bundle of degree six on a smooth genus-one curve is very ample and linearly normal. This proves the exact embedding claim directly for every smooth D through the marks. Denote the image by C in P^5 and identify it with D.

## 2. The four specific slope-nine summands, not just semistability

The degree-six L has four distinct square roots M_1,...,M_4 of degree three. Each gives a plane cubic embedding, followed by its quadratic Veronese surface V_j in the primary P^5: multiplication of the degree-three plane sections identifies Sym^2 H0(M_j) with H0(L), since the plane cubic has no degree-two equation. Thus C lies in V_j. As a plane cubic inside V_j its normal line bundle N_(C/V_j) is M_j^3, of degree nine, and injects into N_(C/P^5) by the normal bundle sequence. These four line bundles are distinct: the M_j differ by 2-torsion, and cubing is the identity on 2-torsion.

By [Ein–Lazarsfeld, Theorem 4.1](https://www.math.stonybrook.edu/~roblaz/Reprints/Ein.Laz.Stab.Pic.Bunds.pdf), the normal bundle of a linearly normally embedded genus-one curve in characteristic zero is polystable. Here its rank is four, degree 36 and slope nine. Stable bundles of integral slope on an elliptic curve have rank one (Atiyah classification). So it is a direct sum of four degree-nine lines. A nonzero map between line bundles of equal degree is an isomorphism; the four known distinct subbundles therefore identify all four summands:

    N_(C/P^5) = direct sum_j M_j^3.

See also [Coskun–Larson–Vogt 2026, Example 4.5](https://arxiv.org/pdf/2602.03944#page=15), which explicitly describes the four Veronese surfaces and the four degree-nine normal summands. We derived which summands they are from their inclusions. The distinction between the four square roots is essential, just as in the earlier tetrahedral squareclass register; the scalar slope alone would not suffice.

## 3. Double cubics and the exact degree-zero defect

The condition that D is the only plane cubic through Z is equivalent to O_D(Z) not being H^3: dividing equations by the defining cubic, a second plane cubic restricts to a nonzero section of H^3(-Z), of degree zero. Conversely the restriction H0(P^2,O(3)) onto H0(D,H^3) is surjective by the plane cubic ideal exact sequence, so a trivial degree-zero bundle gives another cubic.

Let F be an arbitrary primary cubic singular at all nine points. Its restricted section on C belongs to L^3(-2Z), a degree-zero line bundle equal to O_D(Z) tensor H^{-3}. If D is unique, this is nontrivial and has no nonzero section. Therefore F vanishes on all of C.

The first normal derivative is now a well-defined section of N_C^* tensor L^3, and vanishes at the nine marked double points. Hence it lies in the sections of

    N_C^* tensor L^3(-Z)
       = direct sum_j [ M_j^3 tensor O_D(-Z) ],

where we used M_j²=L. Each summand has degree zero. If one had a section, then O_D(Z)=M_j³, and squaring both sides would give O_D(2Z)=L³=O_D(3Z) tensor H^{-3}, i.e. O_D(Z)=H³. This contradicts uniqueness of D. All four normal derivative components vanish, so F is singular along the whole smooth sextic.

For the dimension claim, every cubic singular along C vanishes on its secant threefold. The secant threefold of an elliptic normal sextic is the complete intersection of two cubic determinants, whose rank-one matrix loci contain C, hence both defining cubics are singular on C; see [Chiantini–Ottaviani–Vannieuwenhoven, section 2](https://arxiv.org/pdf/1504.00547) for the classical complete-intersection argument. Consequently the double-cubic space equals their two-dimensional span exactly. No semicontinuity across a rank-drop locus is assumed.

## 4. What is now left

A nine-node isolated fourfold with at least one smooth cubic through its rank-three Gale marks is in the coprime pencil regime. The actual open obstruction there is the arithmetic in the ambient det+polar-quadratic register, as the [explicit transitive counterexample](https://github.com/eliottcassidy2000/each-problem/commit/8a9af44eecdcfa6234bd71f890776db579b3adbc) demonstrates; neither selected plane root need be locally soluble. If the Gale plane cubic system contains no smooth member, this proof does not decide the remaining singular/degenerate cases. In particular the unique nodal/cuspidal or unique three-line auxiliary still needs its own normal-sheaf or degeneration analysis. No inference across the boundary is made merely from the generic case.

Three archive lenses: [marked Kummer division chains](https://github.com/eliottcassidy2000/math/commit/26a926a9e03164f87a3816ee9c8a7913624579c9) track the four actual 2-division choices instead of a degree count; [shape-completion across the bounded strata](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a) suggests closing exactly the smooth auxiliary stratum before crossing to its degenerations; [finite value gaps rather than residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) is a parallel to the degree-zero Picard equality: degree alone is blind to the nontrivial line bundle that kills the derivative. The bridge is the actual normal-bundle decomposition, not the analogies.

No universal cubic algorithm, Tate/Hodge theorem or weak-arithmetic correctness claim follows.
