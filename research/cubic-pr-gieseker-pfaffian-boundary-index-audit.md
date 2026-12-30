# The full Gieseker compactification preserves the 3-index target on persistent rank-one X

This audits the peer's improvement to [the Pfaffian moduli-index reduction](https://github.com/eliottcassidy2000/each-problem/commit/66f332d3c3ea502010e510dc38c0962a20566904). Let X/K be a smooth cubic surface whose invariant Picard lattice remains ZH over every extension of degree prime to3. Consider the projective coarse Gieseker moduli of semistable torsion-free rank-two sheaves with geometric Chern classes c₁=2H, deg c₂=5 (fixed determinant). We assume standard Gieseker theory and a supplied bounded moduli presentation with actual geometric representative and comparison charts when making a computational claim.

Let m be a closed moduli point of residue field L/K of degree prime to3.

## Stable case

A geometrically stable representative is absolutely simple. Its rational geometric isomorphism class over L has scalar Brauer obstruction killed by its determinant rank two. The [bounded corestriction gerbe compiler](https://github.com/eliottcassidy2000/each-problem/commit/d165d20dcc1a700684600f782a035ba79fc6bf6f) splits it over an extension of degree prime to3. The determinant argument remains valid for torsion-free sheaves: determinant is that of a locally free resolution (or the reflexive determinant), and evaluation of the projective comparison uses a point away from the finite nonsingular-locus complement, possible by a bounded transverse line grid. Thus the actual sheaf may be descended after that extension.

On the smooth surface the reflexive hull E** is locally free and E**/E is a zero-dimensional sheaf of finite length ℓ. Its degree-ℓ cycle is literal; compute support and multiplicities by finite local algebra. If ℓ is nonzero mod3 it alone gives the needed effective zero-cycle. If ℓ≡0 mod3, c₂(E**)=5−ℓ is nonzero mod3. Take a sufficiently generated twist E**(mH); its c₂-degree is
    5−ℓ+6m+3m²,
still nonzero mod3, and positive for a large enough generated twist. The universal-section incidence gives a bounded effective cycle in the desired open as in the earlier compiler. If the initial finite support cycle is on a forbidden boundary, subsequent CSD produces a rational point and the bounded smooth-surface marked parametrization avoids it; one must not assume that a zero-dimensional support itself can be moved without an actual moving lemma.

## Strictly semistable case

The geometric Jordan–Hölder factors are two rank-one torsion-free sheaves because the total rank is two and the moduli is torsion-free. Write them I_{Z_i}(D_i). Equality of reduced Hilbert polynomials gives H·D_i=3 and χ(I_{Z_i}(D_i))=3 (the total χ of the rank-two sheaf is 6). The unique unordered pair of stable factor classes is Galois invariant. A field extension of degree at most two fixes each class (not necessarily each representative sheaf). This extension still has total degree prime to3, so persistent rank one implies that the invariant determinant class D_i is exactly H: the Picard group is ZH and H²=3.

Now χ(O_X(H))=4, hence each Z_i has length one. Importantly no scalar gerbe needs splitting to descend the **point** Z_i: its ideal sheaf's geometric isomorphism class determines its zero-dimensional support by taking the quotient of its reflexive hull, and that support is Galois invariant. A geometric length-one support over the factor-class field is a rational point there. Trace over L and K yields a coprime-degree cycle. If the two factors coincide, no extension is needed to distinguish their support; if not, a degree-two extension suffices.

This is why arbitrary line-sum boundary points are not an obstruction in this specific persistent rank-one compactification. The boundary numerical class forces a *marked point* in each rank-one factor rather than a naked line bundle. In other Picard strata D_i need not equal H, and that conclusion can fail.

## Quantitative status

Given a bounded actual stable representative and comparison charts, or a bounded geometric polystable representative of the coarse point, all the above operations are bounded geometric algebra and degree≤8 gerbe splitting, plus supplied-cycle descent. Finding a useful geometric representative from an arbitrary coarse moduli scheme coordinate still needs its own uniformly bounded Quot/GIT chart compiler. The statement thus establishes the exact index transfer for the full compactification in ordinary mathematics, conditional only on standard supplied-cycle descent. It does not prove a bounded moduli zero-cycle exists or that a polarization top intersection is coprime to three.

Conversely a rational X-point yields five general-position rational points and a Pfaffian bundle, so it yields a rational moduli point. Therefore the compactification has index prime to3 iff X does (and hence iff X has a rational point using CSD). This reduces the arithmetic target to a **proper** moduli variety, rather than an open whose boundary must always be avoided.
