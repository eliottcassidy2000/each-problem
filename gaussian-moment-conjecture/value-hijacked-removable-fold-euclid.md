# S186 referee question: a value-hijacked fold whose entire selected pair is removable

## Source and scope
[THM-1765 original](https://github.com/eliottcassidy2000/math/commit/7ea8c4a6f87870a6077fbc68c52669aff8cb35a4) and [S186r amended theorem](https://github.com/eliottcassidy2000/math/commit/eb256dfcc1f9aabf6ff65a0f70949f8bd22203eb) distinguish value-edge-governed folds, charge-zero value hijack, and the full odd-sector deletion criterion. The referee asks whether an angular deleted sub-germ can itself be value-hijacked; the symmetric candidate had zero pair sum. The following explicit nonsymmetric polynomial answers YES on a continuation of the actual angular zero-root group from t=0. It does not assert global radial branch selection for A_fixed(t) or disprove gaussian moment nullity; E[P] is nonzero.

Take
    P(Z,W)=ZW+Z²W³+ZW³+Z⁵W⁴.
For Z=w u, W=w/u, w=√(2s),
    Λ=w²+w⁵/u+w⁴/u²+w⁹u.
Write U=wu, ε=w² and ζ=(1/t−w²)/w⁶. Then Λ=w²+w⁶ f(U), where f(U)=U⁻¹+U⁻²+εU. The equation is
    εU³−ζU²+U+1=0.
Its derivative fold equation is εU³−U−2=0. There is a real analytic simple critical point U_c(ε)=−2−8ε+O(ε²) by the implicit function theorem, and ζ_c=f(U_c)=−1/4−2ε+O(ε²). The critical value v=w²+w⁶ζ_c is dominated by charge zero, while the local edge geometry is governed by the two negative charges −1 and −2. Hence this is a genuine value hijack, rather than a two-term value edge.

## Both colliding roots belong to the selected group
For ε>0 sufficiently small, on |U|=8 and |ζ|≥1/5, |ζU²|≥64/5=12.8 > 9+512ε ≥ |εU³+U+1|. Rouché gives exactly two roots (with multiplicity) inside this circle, for the whole connected exterior |ζ|≥1/5. At t→0, ζ→∞ and these are exactly the two roots approaching zero, while the third tends to infinity. Thus the two selected roots continue as a symmetric group over that exterior; a concrete path goes from positive ζ=R≥1 via a semicircle of radius R to negative ζ=−R, then along the negative line to ζ_c. In t-coordinates this is a continuation of the original angular germ, not an arbitrary assignment of root labels. At ζ_c the merging roots at U_c≈−2 are both inside the circle. The third root is outside. Therefore the **entire selected pair** merges there and its residue sum is holomorphic across ζ_c, with every half-integral/odd Puiseux coefficient zero. This is deletion in the angular sub-germ sense of the source, not a claim about a fixed global radial contour. The exterior two-root contour is valid for both sides of the critical value and exact local deformations.

## Nevertheless the removed pair is unbounded
For mixed Laurent Λ, the sum of residues of 1/[u(1−tΛ)] over all finite roots is zero (no residues at 0 or infinity). The selected two-root sum therefore equals minus the spectator residue, identically on the exterior region. In U-coordinates each residue is
    −v/(w⁶ U f'(U)),  v=1/t.
At ζ=ζ_c, the spectator U_3=ζ_c/ε−2U_c by Vieta. Thus U_3 f'(U_3)=εU_3−1/U_3−2/U_3² = ζ_c+O(ε)→−1/4. The pair sum is
    + v/(w⁶ U_3 f'(U_3))  ~ −4 w⁻⁴ = −s⁻².
In particular it is non-integrable against e^(−s) ds near s=0, despite having no angular discontinuity at its own fold. This is exact in sign and leading coefficient, by elementary root identities; it agrees with the amended midpoint-shift formula (charges −1,−2). Moreover this persists across a fixed ζ-neighborhood of the deleted fold (bounded away from 0): the spectator root has U_3=ζ/ε+O(1), the uniform limit w⁴·pair sum tends to 1/ζ. Hence the full odd-sector criterion alone cannot imply the required uniform boundedness in radial tubes.

For a support family replace w⁵/u,w⁴/u²,w⁹u by w^(2k+1)/u,w^(2k)/u²,w^(2k+5)u for any k≥2. U=wu gives edge scale w^(2k+2), ε=w², same reduced cubic and selected pair. The charge-zero scale w² then gives pair sum asymptotic −4w^(−2k)=−2^(2−k)s^(−k). This realizes arbitrary non-integrable exponents even on removable angular pairs. Every monomial is polynomial in Z,W because all exponent/charge parities and nonnegativity hold: Z^k W^(k+1), Z^(k−1)W^(k+1), Z^(k+3)W^(k+2).

This fixes a specific open subquestion of S186r. It does NOT prove that the analytically continued radial integral stays in this angular branch on a uniform complex t-domain; it cannot show failure of (L1) for a putatively entire nullcone generating function without that separate contour theorem. The nonzero charge-zero term is already visible to the first moment. A useful next exact question is whether the nullcone condition can prohibit such a physical charge-zero hijack, rather than trying to bound it by local odd-sector deletion alone.

## Cross-topic lenses
The archive's [two-port pencil](https://github.com/eliottcassidy2000/math/commit/3c877506ef58c141631693763197f34de1f9477f) and [near/far localization correction](https://github.com/eliottcassidy2000/math/commit/b9f969bf338199fb951a1a89be25822d428affbc) distinguish vanishing a selected branch discontinuity from the spectator term. The [S183 genuine leading-zero example](https://github.com/eliottcassidy2000/each-problem/commit/051eeeac52f0b818a83885293f25e1c335fd0bce) had nonzero higher odd data; here all odd data vanish and a separate analytic term diverges. Heraclitus's saturated-annihilator quotient for the GLn nearSpan cliff likewise preserves an ambient complement after a local cancellation; analogy only.
