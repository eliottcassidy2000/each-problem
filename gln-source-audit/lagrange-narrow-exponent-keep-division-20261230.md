# Actual GLn Narrow exponent: keep the division and the constant factor

Pinned constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. This answers the downstream question from the [sharp surface rank](https://github.com/eliottcassidy2000/each-problem/commit/53b98a57981f453b351b7da5c7921aa9ee80ba30). It is a mathematical refinement of the stated interface, **not a compiled Lean patch or a global crossing/RH proof**.

## Source trace

Read/re-read complete files:
- [Division/Defs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Division/Defs.lean): Par.Q=2^(69(k+2)), PiecesClaim reports exact divided bound.
- [Machines.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Machines.lean): NarrowClaim uses parameter C, eventual h=16^t, allows input w and Size up to h^(B+C), requires System.Fits and Small at h^B.
- [Surface/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Surface/Main.lean): canonical prefix seam; its original Handles count is Nh with N=2^h.
- [RibbonCutting/Glue.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/RibbonCutting/Glue.lean): Tame, onSurface, bijOn, sum_report.
- [RibbonCutting/Words.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/RibbonCutting/Words.lean): physical wordOf/codeOf, Framed.tame and card_le.
- [RibbonCutting/Codes.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/RibbonCutting/Codes.lean): exact finite-set positional codes.
- [RibbonCutting/System.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/RibbonCutting/System.lean): Large.items, value_eq, small.
- [RibbonCutting/PolynomialCircuit.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/RibbonCutting/PolynomialCircuit.lean): Poly D requires w,Q <= h^D, n>=2, Large; no fixed k prescription.
- [RibbonCutting/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/RibbonCutting/Main.lean): fits (D) works whenever 3Q<=V and h^3<=V; original narrow sets A=69(C+1)+3 and B=A+1.

## Exact tariff

Construct Precisely the original Framed system, with no change to physical port keys, item code lengths, counts, or the local division algorithm. Let N=2^h, g=2^k, Q=2^(69(k+2)), gamma the Tame handle bound.

For a complete run R every piece report has positive degree by report_ne. From source Glue.sum_report, with the exact cardinality bound in Words.card_le and inputLegs length Nh^3, we obtain

    g sum_{a in R} deg(a) <= 2 N h^(B+C) + gamma Q + g N h^3.

Since deg(a)>=1,

    sum_{a in R}(deg(a)+1)
      <= (4 N h^(B+C) + 2 gamma Q + 2gNh^3)/g.

The source's helper Large.small uses g V as its input Size and replaces gamma Q/g with NhQ, discarding the whole division factor. The sharper handle rank gamma=(h-2)N+2 improves this exact additive term, but by itself gamma is still of order Nh and cannot improve a polynomial exponent by one.

The more important step is to retain the division and use a constant-factor budget rather than a full additional power of h.

## New parameter choice

Given C>=0, let E=69C and choose

    B = max(4,E+1)
    k = 4tC + 3
    g = 8 h^C              (h=16^t)
    Q = 2^345 h^E.

This is permitted by Framed.k, Poly D and PiecesClaim. All Large hypotheses eventually hold: 69(k+2)+2<=h, and numLegs h w = h^3+2hw <= 2^h for w<=h^(B+C). The original index and count bounds remain unchanged. With D=B+C, Q<=h^D and n>=2 as soon as t>=1 and h is sufficiently large. Thus the **existing** fits(D) theorem gives S.Fits h n K (h^B), because 3Q<=h^B and h^3<=h^B eventually. For instance h>=3*2^345 suffices for the Q comparison. The same construction and value_eq theorem retain exact arithmetic value.

For Small, it suffices to use the original gamma=Nh, no stronger surface hypothesis necessary. In the exact tariff above divide by N:

    sum(deg+1)/N <= h^B/2 + (2^345/4) h^(E+1-C) + 2h^3.

For C>=1, E+1-C <= E <= B-1. For C=0 it is 1 <= B-1. Also 3<=B-1. Hence

    sum(deg+1)/N <= h^B/2 + (2^343+2)h^(B-1) <= h^B

eventually, e.g. h>=2*(2^343+2). The uniqueness condition on S.Small follows from the same positive-report key-membership and eq_of_report argument in Large.small; we have only changed its size estimate. All bounds can be written without division by multiplying through g, so no rounding issue arises.

Therefore the stated NarrowClaim is satisfied with

    B = max(4,69C+1)

instead of source B=69(C+1)+4=69C+73. For C>=1 this saves 72 exponent units; for C=0, 73 -> 4. This is an eventual statement (very large constants are absorbed by the existing atTop quantifier), not a practical finite-h cutoff. The existing sufficient Fits requirement 3Q<=h^B forces integer B>=69C+1 for this fixed k schedule; it is not an impossibility theorem for a different decomposition or a different Fits proof.

The sharper physical seam rank can additionally replace gamma by (h-2)N+2, with exact report tariff saving 2*(2N-2)Q/g in the upper bound on sum(deg+1). This does not change B here. It also does not change the literal port address or force cyclic-equivariant storage, which is a separate [peer storage problem](https://github.com/eliottcassidy2000/each-problem/commit/53b98a57981f453b351b7da5c7921aa9ee80ba30).

Our earlier [quadratic key-width and Narrow -> Pack -> Sort B+5 theorem](https://github.com/eliottcassidy2000/each-problem/commit/a40dbd90f2806d411f1743c43a7dc366bcd4cfe9) used the Large inequalities, not the specific formula k=4t(C+1). The new k remains eligible and can be composed with that specialized counting width construction, giving final polynomial width exponent B+5=69C+6 when C>=1 (9 when C=0), conditional on the same source interfaces and no compiled patch claim.

## Archive analogies
- [Literal incidence support versus size](https://github.com/eliottcassidy2000/each-problem/commit/91bfc311a1ebd0b8cd575035bc73c831178429bf) cuts redundant edge copies without altering physical relation labels.
- [Four-site exact precedence](https://github.com/eliottcassidy2000/each-problem/commit/420efc69d57e9ad66a0fe9713de0a664017e6e53) distinguishes an actual shared budget from adding independent worst cases.
- [Low-degree rank pencil cutoff](https://github.com/eliottcassidy2000/each-problem/commit/106fb8d27aeb1613f28bb516ed48bade4075d683) likewise distinguishes a changed physical key from a sharper observer budget.

The exact source audit continues; this is not a full repository certification.