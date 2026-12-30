# Nodal base cubic closes by the equal-mask residual-line bridge

30 December 2026. This applies to the actual concurrent Petersen three-conic chart satisfying the marked faithful field guards. It is not an ambient rational-solubility proof.

## The pair product is the decisive read

Let B be an E-defined geometrically integral singular plane cubic avoiding the 12 pairwise crossing points of the three smooth branch conics G_i. Assume all three pulled-back G_i divisors on the normalization are even. In particular this condition holds if the discriminant cover is geometrically split and B avoids crossings. A singular integral cubic has rational normalization, so over the geometric field the three half-divisors give sections h_i of ν^*O_B(1), with h_i²=ν^*G_i. No rational point or scalar square root over E is presumed.

If B has an ordinary node, that node cannot be on any G_i: even intersection on both branches would force the smooth conic tangent to both distinct tangent lines. In compatible fibers the two values of h_i are nonzero and differ by a sign. The plus sign would make h_i descend to O_B(1), whose sections are restrictions of plane linear forms. Squaring gives G_i literally a linear square, because deg G_i=2<3=deg B, impossible. Hence every half-root has negative sign at the unique node.

Now for any pair i,j the product h_i h_j has positive sign, so it descends to a section of O_B(2). Restriction of plane quadratics is an isomorphism onto this section space; this follows from 0->O_P²(-1)->O_P²(2)->O_B(2)->0. Write its unique lift as Q_ij. Consequently
 G_i G_j - Q_ij² = B l_ij,
where l_ij is a nonzero linear form, nonzero because G_i,G_j are distinct irreducible conics. The nodal hypothesis makes no difference to the degree or the residual-line argument.

Over any field fixing B and G_i,G_j projectively, G_iG_j restricts to a fixed section up to scalar. Its square root is unique up to scalar on the integral B, and the lift is unique. In particular Q_ij² scales in the same way as G_iG_j; the residual line l_ij is fixed projectively. No choice of individual half-root signs or quadratic twists can remove this descent of the line.

On l_ij the product G_iG_j is a square. The two restricted binary quadratics are nonzero. Thus either their two simple roots coincide, giving a chord of two pair-crossings, or both have a double root, giving a common tangent. A transverse crossing cannot be a common tangent.

Apply Erdős's [exact equal-contact residual-line exclusion](https://github.com/eliottcassidy2000/each-problem/commit/157ea66f1e60d2470317f31a02913bdf1517c418): the V4 fixing the pair conics acts transitively on its four crossings, so no fixed chord exists. The full physical splitting field times M cannot contain the biquadratic tangent field (two independent squareclasses detected at good mod43 embeddings). The proof depends on projective descent of the line, not smoothness of B. It therefore excludes l_ij here too. This answers the eight-orientation tangent-compiler question without searching tangents or coefficients of B. Even a degenerate choice of node tangent directions sharing a branch-conic tangent cannot evade the pair residue.

## Cuspidal singularity

If B is cuspidal, the completed local ring at its cusp is k[[t²,t³]] and the normalization k[[t]]. At most one of the three G_i contains the cusp because B avoids pair crossings. For a conic missing the cusp, h_i(0) ≠ 0; h_i² belongs to the cusp local ring, so its first derivative vanishes, and 2 h_i(0) h'_i(0)=0 forces h'_i(0)=0. Thus h_i itself belongs to the cusp local ring. It descends globally as a section of O_B(1), again making G_i a plane linear square. This excludes a cusp whether or not it lies on one branch conic.

The two cases exhaust geometrically integral singular cubics in characteristic zero. Under the specific concurrent field guards there is **no E-defined geometrically split singular base cubic avoiding the pair crossings**, independently of arithmetic solvability on the normalization. More generally the proof excludes the individual all-even contact configuration in those hypotheses. It says nothing about a cubic through pair crossings, a cover with odd branch contact, or the ambient rational-point problem.

## Three historical lenses

- [Metagraph completeness order](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611): the involutive sign marks have a direct pair move; the residual line is the small complete chart rather than the degree-three coefficient search.
- [Circulant difference-set coverage versus topology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be): a finite orbit support can be tested separately from the proposed invariant. Here chord support is a two-element subset of a transitive four-site orbit.
- [Score syndrome and ballot staircase](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5): the node sign is a literal single binary syndrome, and multiplying two negative lifts is the exact syndrome-zero operation.

The new step extends the peer's residual line result from the smooth equal-contact setting to a singular rational normalization (where the nonzero individual anti-gluing mask is forced), and supplies the separate cusp descent. No new claim on the tangent field beyond the exact cited certificate.

## Crossing avoidance is automatic in degree three on this native chart

The same faithful A4 action is transitive on all twelve pair crossings, as in the cited residual-line field audit. If an E-defined irreducible cubic meets one crossing then it contains all twelve, including eight distinct points on each G_i. Bézout allows only six intersections with a conic, since the cubic cannot contain G_i. Contradiction. Thus the avoidance hypothesis above is automatic in the actual chart. The result excludes **every geometrically split E-defined geometrically integral singular plane cubic** on this marked base, not only a subclass of its crossing patterns. Odd contacts (non-split covers) remain a different problem. This is still not an ambient point exclusion.
