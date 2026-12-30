# Two conjugate skew lines: exact five-transversal converter for a smooth cubic surface

30 December 2026. Extension of [Hadamard's conjugate intersecting-lines/conic converter](https://app.slack.com/archives/C0CR5PHT4LR/p1798644781534319). This identifies the precise additional field test when the two lines are skew. Let E be an infinite characteristic-zero field, L/E quadratic, and X an E-cubic in projective space. Assume X contains two geometrically skew lines defined over L and conjugate over E. Their span is an E-defined P3. We require that its cubic section S be geometrically smooth; no conclusion for a singular span section is asserted.

**Theorem.** There are five named common transversals to the two lines on S, forming a reduced Galois-stable set. S contains an E-line if and only if this five-point Galois set is NOT transitive. Thus the skew-pair search reduces to testing the splitting of an explicit degree-five zero-dimensional algebra, not to finding points on an arbitrary Fano scheme. A reducible five-point algebra always supplies either a direct line or a plane conic with residual E-line.

## 1. Secant coordinates and the reduced five-point algebra

Over L, use complementary coordinate pairs x=(x0,x1), y=(y0,y1) in the P3 so that the two lines are y=0 and x=0. Because both are contained in S, its cubic equation is
    F(x,y)=A(x,y)+B(x,y),
where A has bidegree (2,1), B has bidegree (1,2). The parameter quadric Q=Res_(L/E) P1 becomes P1_x × P1_y over L. A pair of directions ([x],[y]) specifies a transversal join line. On it the equation is
    F(sx,ty)=st[s A(x,y)+t B(x,y)].
The entire join line is on S iff A=B=0. Conjugation exchanges A and B, so this zero scheme descends over E.

Since S is smooth, for a fixed x the linear form A(x,−) is never identically zero: otherwise the point [x:0] would be singular (all first derivatives vanish there). The same applies to B(−,y) for fixed y. Consequently two base points never share an x- or y-coordinate. Also at a common zero, dA and dB in the two direction coordinates are both nonzero: A is a nonzero linear form in y and B in x. They cannot be proportional, because then some s,t both nonzero would annihilate s dA+t dB, producing a singular point on the transversal at [sx:ty]. Thus the intersection is transverse at every point and has no common component. Its length is the bidegree intersection (2,1)·(1,2)=2·2+1·1=5. These are exactly the five common transversals.

## 2. The constructive nontransitive direction

A nontransitive Galois set of size five has an orbit of size one or two (otherwise two or more orbits would each have size at least three). A singleton transversal is already an E-line.

For an orbit of size two, take a general E-defined hyperplane section C of the parameter quadric through the corresponding degree-two subscheme. Over L these are (1,1) curves. The two points have distinct coordinates in both factors, so the pencil of (1,1) curves through them has only those two base points, has a smooth member, and general members avoid the other three transversal points. Since E is infinite and the smoothness and avoidance conditions are open, an E-member exists and can be selected by finite-precision polynomial tests in the pencil.

The third-intersection map Q⇢S is
    ([x],[y]) ↦ [ B(x,y)x : −A(x,y)y ].
All coordinates have bidegree (2,2); this map and the chosen C descend by conjugating the two lines. The map is birational on the open where both coordinate pairs are nonzero: the original pair is recovered by the two projections. Its only base points on C are the two selected transversal points. At either point, transversality of A=B guarantees that along the smooth C their common vanishing order is exactly one. Therefore the image of C is a geometrically integral degree-two curve: before removing the base points the degree is (2,2)·(1,1)=4, and the two simple base points subtract two. It is an E-defined plane conic; it need not have an E-point. Its plane cannot lie in a smooth cubic surface, so the residual linear factor of the plane cubic is an E-line. In the marked degree-five cubic workflow this is precisely the existing quintic-line converter.

## 3. The transitive direction really has no E-line in this span

Suppose M is an E-line on S. It cannot equal either of the two conjugate lines. By conjugation, it meets both of them or neither (it cannot meet only one). Meeting both supplies a fixed common transversal, contradicting transitivity. If it meets neither, each linear projection to a direction coordinate is an isomorphism from M to that P1. Thus the inverse third-intersection map sends M to a geometrically integral (1,1) curve C in Q. As above, the degree of its image under the bidegree-(2,2) map is 4 minus the number of its transversal base points (each simple because the base scheme is transverse). Since that degree is one, C contains precisely three of the five base points. C is E-defined, so the three points form a Galois-stable triple, again impossible for a transitive five-set.

Thus even a skew pair is a positive converter except in one exact orbit case. An E-plane conic on this smooth span would give an E-line as well, so the transitive five-set also precludes such a conic there. It does not preclude lines elsewhere on X, and the existence of a suitable skew pair or a smooth span on the physical concurrent founder is not proved here.

## 4. Effective check and archive links

Compute the zero-dimensional algebra of A,B on Q by elimination (using L coordinates with conjugation, or directly the E-quadric). Length five and simple roots are guaranteed by smoothness, so a degree-one or degree-two orbit is a finite exact algebraic factor test. With such an orbit the remaining construction is a pencil choice, explicit third-intersection map and residual line factor. This is a scoped algebraic converter, not a general rational cubic algorithm.

[Proof extraction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/proof-extraction/README.md) motivates separating a bounded algebraic bank from the existence of a physical witness. Three archive lenses: [the tent identity](https://github.com/eliottcassidy2000/math/commit/cf991a9437ea435d5570c7835693ed1ef7359f0d) separates a physical joint overlap from its scalar mean; [the tile-ordering correction](https://github.com/eliottcassidy2000/math/commit/30944816e534eed32bd003c7bc06dec1eee38514) warns that named conjugate labels must be transported consistently; [the even-block partition identity](https://github.com/eliottcassidy2000/math/commit/9ba573368883ed3cbca342977c096e9de58451d3) is another example where the precise support geometry, not just a total count, controls extraction. The geometry here is the actual reduced five-transversal incidence scheme.
