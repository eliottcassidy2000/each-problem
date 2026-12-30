# The number of noncommuting conics is exactly the common-normal rank read on every contact block

2026-12-30. Generalizes [the constant pairing-map rank gate](https://github.com/eliottcassidy2000/each-problem/commit/cf337d67071d68466518e31040bc13ab4f47979b) to the all-nine bijective contact situation. Uses [the actual transitive three-conic classification](https://github.com/eliottcassidy2000/each-problem/commit/1022a48f6b964e8b2166349e606efeaede968ca5), [physical rank-one grid](https://github.com/eliottcassidy2000/each-problem/commit/00b18b43710b57e2c44ce9d50851bd0f4ee7741b), and the actual rank-six symmetric determinant-contact guards. This is a new rank distinction between the exactly-two and exactly-three patterns and the parity-line branch. It is not a rational-point theorem.

## 1. Exact four-site character rank

Keep one pair of distinct transverse smooth discriminant conics P_i,P_k. By the simple-pencil and bijective mixed-contact hypotheses, the three Q_j select the three distinct rank-two pencil members. Jointly diagonalize P_i,P_k over the geometric splitting field. Their four intersection points can be normalized as
    z(ε)=(ε1 r1, ε2 r2, ε3 r3),   ε_i∈{±1}, ε1 ε2 ε3=1,
with each r_i nonzero (distinct simple relative spectrum gives a one-dimensional solution in the squares with all entries nonzero). This is a literal normalization of the four projective frame points; not an unlabeled multiset.

Each Q_j admits rank-one differences with the two P's. Those differences each annihilate the missing axis of their rank-two pencil member. Therefore Q_j itself is block diagonal along that axis, and the unique possible offdiagonal entry is on the complementary pair. Since the three missing axes are distinct, after naming them in order, the normalized evaluation table has columns
    Q_j(z(ε))=A_j+B_j χ_j(ε),
where χ_j is the unique nontrivial sign character corresponding to that missing axis (product of the signs on its two complementary axes). Here B_j=0 if and only if Q_j is simultaneously diagonal in the common P-pair eigenframe, hence if and only if it is commuting for that pair. All four evaluations in each column are nonzero by invertible projection, hence A_j²−B_j²≠0. No assumption that A_j is nonzero is needed.

The reciprocal table then consists of
    1/Q_j(z(ε)) = (A_j−B_j χ_j(ε))/(A_j²−B_j²).
The four characters 1,χ1,χ2,χ3 form a basis of the four-dimensional row-function space (Walsh matrix invertible in characteristic zero). Each noncommuting column has an exclusive nonzero χ_j coordinate, and each commuting column is a nonzero constant vector. Therefore if d is the number of noncommuting Q labels for this P-pair, the 4×3 reciprocal table has rank
    d + 1_{d<3} = min(3,d+1).
This is an equality, not a lower bound from generic values.

The actual invertible parent singular points have X_j=−c/(2Q_j) in the norm-trace chart. Choose their representative scales to have exactly the four above base representatives. All four c-values are nonzero. Multiplying a row by −c/2 gives precisely the parent X evaluation table and preserves rank. Hence the marked X-coordinate map of the span of those four nodes has rank min(3,d+1).

## 2. Convert to physical common-normal intersections

The other required physical guard is the actual rank-six determinant chart for the SAME marked triple, with three independent contact covectors h1,h2,h3. Its twelve rank-one nodes partition into three four-site contact blocks h_i=h_j=0, with the third factor nonzero there. Each block consists of the four transverse intersection points of two distinct smooth contact conics on the Veronese parameter plane. Their four rank-one symmetric matrices are linearly independent: no three parameter points are collinear, so move three to the coordinate basis; the fourth has all coordinates nonzero and its rank-one matrix has nonzero offdiagonal entries. Their lifted span is therefore exactly the four-dimensional vector subspace ker h_i∩ker h_j.

In the actual degree-five spread action the P-pair partition and the contact-pair partition coincide: both are invariant four-block partitions of the twelve outside nodes, unique by the [A4/V4 and S4/D8 block-system argument](https://github.com/eliottcassidy2000/each-problem/commit/cf337d67071d68466518e31040bc13ab4f47979b). This uses the verified actual node action and actual contact factor incidence, not a comparison by block size alone.

Let U=span(X1,X2,X3) and H=span(h1,h2,h3) in the parent covector space (their split spans descend to E). The restriction map U→(ker h_i∩ker h_j)^* has kernel U∩span(h_i,h_j). By §1 its rank is min(3,d+1). Thus
    dim[U∩span(h_i,h_j)] = 3−min(3,d+1).
Under transitivity on P-pairs the number d is constant. This gives the complete local normal-rank table:

    d     X rank on four-site block     intersection with contact pair plane
    0                 1                              2
    1                 2                              1
    2                 3                              0
    3                 3                              0

Consequently:
- d=0 forces U=H because each entire contact pair plane lies in U.
- d=1 forces dim(U∩H)=2. It cannot be one (a common line would have to lie in all three coordinate pair planes, whose triple intersection is zero), and cannot be three (those pair intersections have dimension only one).
- d=2 or 3 forces dim(U∩H)≤1, since any two-dimensional subspace of the three-dimensional H intersects any contact pair plane. If the intersection is a line, its nonzero common covector has every one of its three contact coefficients nonzero in the h basis (otherwise it belongs to a forbidden pair plane).

This identifies the remaining normal-plane geometry by an exact physical rank condition. In particular the one-exceptional parity-line branch and the exactly-two/three patterns cannot be silently interchanged. The previous constant-map result is a different sufficient case when the full bijective guard is not used; here the simple Walsh reciprocal calculation gives stronger exact ranks.

## Scope

For d=2,3, the actual E-defined x=0 and h=0 planes have either vector-kernel intersection zero or one (the latter supplies a distinguished E-base point of their intersection), but that point is not automatically on the cubic: its matrix determinant may be nonzero. For d=0 the planes coincide; for d=1 the common-normal rank is exactly two, compatible with [the unique common eigenline parity proof producing an actual E-line](https://github.com/eliottcassidy2000/each-problem/commit/d5b0b00498a06e49f6c28b79879c19c3d1ea58d0). The d=2 arithmetic normal form and determinant norm-square condition are recorded [here](https://github.com/eliottcassidy2000/each-problem/commit/d2d3861a41ad32d07b543b4293f7fcb6c3e3e616) and [here](https://github.com/eliottcassidy2000/each-problem/commit/24c3e194d13a1f88e773eee2cb261eec5020f89b). No point or line is inferred just from the remaining rank bound, and no unrestricted cubic decision theorem follows.
