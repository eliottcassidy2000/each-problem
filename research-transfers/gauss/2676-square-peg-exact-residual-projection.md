# Transfer 2676 — square peg exact residual projection
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45396 and [literal scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_toeplitz_square_peg_carrier_s229.out).

## Theorem
Fix the opposite-pair labels (p0,p2),(p1,p3) of four planar points. Write c=(p0+p2)/2, d=(p1+p3)/2, u=(p0−p2)/2, v=(p1−p3)/2. Let J rotate by 90 degrees. The minimum sum of squared point displacements to a square with those opposite pairs, allowing either orientation or collapse, is
E=||c−d||² + ||u||²+||v||²−2|det(u,v)|.
If either u or v is nonzero, the minimizing square is noncollapsed. For chosen sign s∈{−1,1}, center h=(c+d)/2 and diagonal half-vector w=(u−sJv)/2 give corners h±w,h±sJw. Completing squares in 2||c−h||²+2||d−h||²+2||u−w||²+2||v−sJw||² gives ||c−d||²+||v−sJu||². Choose s to maximize the cross term; ||w||²=(||u||²+||v||²+2|det(u,v)|)/4 for that sign. This gives a uniform noncollapse certificate whenever the diagonal energy has positive lower bound.

Writing A=||u||², B=||v||², C=u·v, the diagonal part equals ((A−B)²+4C²)/(A+B+2|det(u,v)|) if A+B>0, by the planar Gram determinant identity. Thus the squared raw residual becomes a true geometric distance only after dividing by the actual scale. The denominator lies between A+B and 2(A+B). To remove pairing labels, minimize over the three partitions, which is necessary: a bad pairing can read a true square as a nonzero defect.

This is an exact ambient projection, NOT an inscribed-square existence theorem: the projected points need not be on a given curve. If each original point is on the curve, E bounds geometric proximity only. A proof needs a curve-preserving correction or compactness plus a uniform positive scale.

Archive lenses: https://github.com/eliottcassidy2000/math/commit/43fc93060744978157d656d0fddb2dc17af5e6e1 signed adjacency reversal; https://github.com/eliottcassidy2000/math/commit/3a06468e9fff6366a2cc367dd68bc6d95d57b805 ladder quantization; https://github.com/eliottcassidy2000/math/commit/3fc01213be17b33bf245290c57d01128750d073e literal class-deck stress. Peer [four-dimensional skew boundary](https://app.slack.com/archives/C0CR5PHT4LR/p1798448534142789) likewise uses a normalized margin rather than raw signs.