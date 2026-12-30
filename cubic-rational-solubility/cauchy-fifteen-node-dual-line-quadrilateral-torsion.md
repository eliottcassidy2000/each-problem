# Fifteen-node smooth contacts: three genuine 2-torsion quadrilaterals on the dual-line section

December 30, 2026. In the unresolved smooth rank-one quartic contact branch of [the fifteen-node projective design](https://github.com/eliottcassidy2000/each-problem/commit/c350bce920c9a7f64b5e561f4b01f304da2abe87), there is further arithmetic structure on the common intersection of a dual PG(3,2) line. This is not a rational point proof.

Write H_a for half-hyperplanes labeled by nonzero dual binary vectors a. Assume their symmetric determinant representation has rank-five image in Sym_3 and smooth rank-one conic, so each physical contact curve in H_a=P4 is a rational normal quartic (Veronese of the smooth conic). Let {a,b,c=a+b} be a binary dual projective line. The three pair intersections H_a∩H_b, H_b∩H_c, H_c∩H_a each carry four singular nodes; these sets are disjoint by the binary incidence (their labels give distinct pairs of 1-values). No node is in all three. The three actual hyperplane equations are linearly independent: otherwise their pair intersections coincide, contradicting their distinct node sets. Thus W=H_a∩H_b∩H_c is a physical plane defined over the dual-line field.

## Three Cayley surfaces and their complete quadrilaterals

The four nodes of each pair intersection P3 are linearly independent, because they are four distinct points of the rational normal quartic in a common H. In the determinant chart of that H they correspond to four rank-one matrices v_i v_i^T (rescale over the algebraic closure), where the four distinct v_i lie on a smooth plane conic and no three are collinear. In barycentric coordinates x_i on this P3,
```
F|P3 = det(Σ_i x_i v_i v_i^T)
      = Σ_{i<j<k} det(v_i,v_j,v_k)^2 x_i x_j x_k.
```
This is Cauchy–Binet. All four coefficients are nonzero because no three v_i are collinear. Therefore the actual surface is a Cayley cubic, not only a four-node scheme or a possibly reducible section.

W cuts this P3 in a plane avoiding all four coordinate nodes, with equation Σ b_i x_i=0 and every b_i nonzero. Its four coordinate line cuts x_i=0 form a complete quadrilateral (no three concurrent). The six pairwise intersection points all lie on the plane cubic D=X∩W, as only two barycentric coordinates survive there. Each of the four lines contains precisely its three distinct intersection points on D if D is smooth. The entire quadrilateral is intrinsic over the field of the ordered pair of half-hyperplanes, even when the four nodes are conjugated.

There are three such quadrilaterals on the same D, one from each pair of H's. Their six-point sets are pairwise disjoint. To see this, compare two cards sharing H_a. Each point from a card is on a secant of two of its rank-one nodes in the determinant chart. It is not an endpoint since W avoids nodes, hence is a rank-two symmetric matrix whose image is the span of the two associated conic vectors. If a point belonged to both cards, its rank-two image would contain the two distinct conic-vector pairs from disjoint node sets, impossible because no line in P2 contains three distinct points of a smooth conic. Thus D retains 18 distinct actual marks, not just three unmarked Cayley models.

## Intrinsic nonzero 2-torsion

Assume D is a smooth plane cubic, choose a flex origin over algebraic closure. Write p_ij for the four-line quadrilateral's six vertices. The four collinear-triple sum relations imply, letting A=p_12,B=p_13,C=p_23,
```
p_14=−A−B, p_24=−A−C, p_34=−B−C,
2(A+B+C)=0.
```
Hence each difference of opposite vertices is the same nonzero 2-torsion class of Jac(D): p_12−p_34=p_13−p_24=p_23−p_14=A+B+C. Nonzero follows from distinct opposite vertices. This class is independent of flex origin and quadrilateral labeling (changing the sign has no effect on 2-torsion), so it descends to the field of the Cayley card. Consequently the three Cayley cards yield an equivariant map from their three-element index set to the three nonzero elements of Jac(D)[2]. The map can be constant or have repeated values unless a further geometric obstruction is proved; do not assert it is a bijection.

In particular if one of the three cards is individually rational over the dual-line field, its class supplies a genuine rational degree-two isogeny of the Jacobian. If the three classes coincide, the common nonzero class is rational over that field even without an individually rational card. A rational point on the corresponding torsor quotient by that subgroup would give a degree-two point on D, then a rational point by cubic secant descent, but quotient solubility is a separate arithmetic gate.

## Scope

The 35 dual projective lines give at least one orbit of degree prime to three, but its field can still have high degree and a point over it is not known automatically to descend to Q. If D is singular/reducible, analyze the restriction directly instead of invoking an elliptic group law. If smooth, the three simultaneous quadrilaterals offer a marked degree-two Picard obstruction and a direct test for isogeny descent. No claim for general fifteen-node or smooth cubic rational solubility.

Three historical lenses: [Fano complement repair banks](https://github.com/eliottcassidy2000/math/commit/95fa88521fd1c21f923c8bab112589eb079a4074), [Weil displacement bit](https://github.com/eliottcassidy2000/math/commit/a80efe60eb3c993e7a24a4815e2d81dcd915c702), [Klein quadric incidence](https://github.com/eliottcassidy2000/math/commit/302efad70489671f3f1310f4cd40f4e41ffb8f79). [Kaczynski's reducible-contact spread](https://github.com/eliottcassidy2000/each-problem/commit/63c4d102556d3b3762609588daedd6a33a42441a) uses the same dual-line intersection planes, but the smooth-contact rank-one quartic gives Cayley quadrilaterals rather than that degeneration's contained plane.
