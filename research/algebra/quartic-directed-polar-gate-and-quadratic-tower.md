# A single directed tangent zero suffices for a quartic point

Let X be a rational projective cubic and P an explicitly supplied point with residue field E of degree four. Either of the following is a primitive-recursive YES certificate for a rational projective point:

1. E contains a quadratic subfield, even if none of the conjugate secants is contained.
2. One directed off-diagonal polar entry T(P_i,P_i,P_j) vanishes for distinct geometric conjugates.

For a smooth projective closure of dimension at least two the [supplied-point compiler](https://github.com/eliottcassidy2000/each-problem/commit/b40a148bd99315173774c1c07591908a6676dc40) also finds an affine point. This strengthens the [mutual quartic gate](https://github.com/eliottcassidy2000/each-problem/commit/d98e2f49bff287b2b6725aee4d8a841de81ca3fc); it does not decide all quartic points.

## Two quadratic descents

If Q⊂K⊂E is a quadratic tower, apply the conjugate chord construction over K to P and its conjugate over K. For a contained chord choose any K-point on the chord. For a noncontained chord, its third intersection is K-rational, including the case of a repeated residual intersection. This gives a point over K. Apply the same construction over Q to that point unless it is already rational. Both operations are exact linear algebra and factoring off a known quadratic on a line. No simultaneous conjugate choices across different fields are needed.

## Why a directed zero suffices

The transitive Galois group G⊂S4 has order 4,8,12 or 24. The order-12 and order-24 groups are A4 and S4, both 2-transitive (for A4, a point stabilizer acts cyclically on the other three). Thus a directed zero propagates to every ordered distinct pair, in particular to its reverse. The line joining that pair is contained, and the mutual quartic gate applies. For G of order 4 or 8, the action has a stable partition into two pairs. For order 4 the action is regular, and any subgroup of order 2 gives the block system of cosets. For order 8, the group is conjugate to the stabilizer of a square's opposite-pair partition: that stabilizer has order 8 and is a Sylow subgroup of S4. In both cases the stabilizer of the pair containing P contains the stabilizer of P and has index 2 in G. Its fixed field is the desired quadratic subfield of E, so the previous paragraph applies even without the assumed zero.

For an explicit test, compute the quartic splitting representation of degree at most 24, examine its three unordered pair partitions for invariance, and test the directed polar entries. In an invariant partition the two quadratic-factor coefficient tuples are conjugate; at least one coefficient distinguishes the two factors and generates the block field. For the chosen block its factor coefficients lie in E, so recovering that coefficient requires only exact fixed-degree algebra. When preferred, one can check the reverse polar entry directly once a directed zero is found; a missing reverse is only possible in an imprimitive group, and the tower route then supplies the point.

Three archive mechanisms: [field-splitting strata](https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1) distinguish an actual quadratic field from a cardinality-four packet; [named Smith alignment](https://github.com/eliottcassidy2000/math/commit/ecdd62099fc73c63f0deb757d3d81fcdc37a585e) keeps the common block system when descending; [conjugate Keller sheets](https://github.com/eliottcassidy2000/math/commit/7cbe25ae7820e34bd10d6d429b7145a665f00aac) retain the directed orbit instead of assuming a reverse arrow. This is the quartic counterpart to the [quintic directed gate](https://github.com/eliottcassidy2000/proven-conjectures/commit/d0df887a4b3efc9d02f58fe5852ccf6a4e095455), with a quadratic-tower escape replacing the exceptional group analysis. A primitive quartic point with all directed polar entries nonzero remains outside this result.
