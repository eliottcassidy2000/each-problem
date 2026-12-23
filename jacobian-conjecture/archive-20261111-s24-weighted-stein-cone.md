# The rank-one Stein functional for x+x²y, and a concrete cone of null powers

Source: [kind-pasteur S24](https://github.com/eliottcassidy2000/math/blob/3ceb4dd7a973846c5575613cdac216848c823461/agents/broadcast/MSG-3357-from-kind-pasteur-2026-11-11-kind-pasteur-2026-11-10-s24-s.md), whose remaining E′ question is the Mathieu property for W=x+x²y. This note gives an exact functional and resolves the eventual-vanishing implication on one explicit half-space of polynomial supports.

Write [x^a y^b] for the quotient by the sum of the images of ∂_x−(1+2xy) and ∂_y−x². The second relation gives
    [x^(a+2)y^b]=b[x^a y^(b−1)]
for b≥1 and zero for b=0. The first at a=0 gives [y^b]+2[xy^(b+1)]=0. At a=1 it gives [xy^b]=−(2b+1)[y^b], using the second relation. Hence [y^b]=c_b[1], where
    c_b=1/(2^b(2b+1)!!),       b≥0.
More generally if k≤b the coefficient of [1] is
    [x^(2k)y^b] : (b)_k c_(b−k),
    [x^(2k+1)y^b] : −(b)_k(2b−2k+1)c_(b−k),
with (b)_k=b(b−1)…(b−k+1). If k>b the coefficient is zero.

The source establishes [1]≠0 in this rank-one case, so the quotient calculation identifies the normalized functional. In particular its values can be evaluated directly from a monomial address rather than by linear reduction of every power.

**A resolved cone.** Every monomial with a−2b≥2 is killed. If every monomial of a polynomial F satisfies a−2b>0, then for every fixed polynomial G, all monomials of GF^m have a−2b≥ m+min_{G support}(a−2b). Thus GF^m is killed for all sufficiently large m, and F^m is killed for m≥2. This proves the needed eventual product vanishing on that strict support half-space without assuming signs of coefficients or using a positivity argument. At the boundary the functional is not automatically zero: [xy^0]=−[1], and [x^(2b)y^b]=b![1]. The difficult unresolved step is whether cancellations between boundary and opposite-side monomials can make every F^m vanish without forcing a similarly stable support condition. This is not a solution to the full Mathieu question or JC(2).

**Subsequent archive result.** [S25 supplies a counterexample to the full Mathieu property and gives an exact multiplier test](archive-20261111-s25-sharp-monomial-repair.md). The strict-half-space result above still holds; its initially open extension to arbitrary null powers is false.
