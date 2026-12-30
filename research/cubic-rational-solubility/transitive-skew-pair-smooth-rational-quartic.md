# In the transitive five-transversal case the first smooth rational curve has degree four

30 December 2026. Conditional on the existence of an actual pair of conjugate skew lines with a geometrically smooth E-defined cubic surface span S, and transitivity on its five common transversals. See [the five-transversal converter](https://github.com/eliottcassidy2000/each-problem/commit/38f376204474431925308eabdd511d1ccff514ee). This result does not find that pair on the physical fourfold.

## The marked blowup and its descended numerical lattice

The parameter quadric Q obtained by the two line projections is the E-form of P¹×P¹ given by restriction of scalars of the split line over the quadratic field. The five transverse base points of the secant map are one degree-five closed subscheme. Blow them up. The four coordinate sections (Bx,−Ay) are of bidegree (2,2), subtract each simple base point once, and resolve the map because the bases are transverse. They are the complete anticanonical system: the Koszul resolution for the (2,1),(1,2) complete intersection twisted by (2,2) gives the four independent sections and no others. The resulting map to S is proper, birational and pulls back O_S(1) to −K. Since S is smooth, any nontrivial birational morphism of the smooth surfaces would have nonzero effective relative canonical divisor, impossible here. Thus it is an isomorphism.

Write H for the sum of the two ruling classes and T for the sum of the five exceptional classes in the geometric Picard group. A geometric class of an E-defined divisor is of the form aH+bT: the two rulings are exchanged and the five named points form one orbit. The classes H,T themselves descend. Thus its degree and arithmetic genus satisfy
```
d = (2H−T)·(aH+bT) = 4a+5b,
2 p_a−2 = 2a²−5b²−d.
```
This formula concerns E-defined curves, not an assertion that isolated individual geometric divisors descend.

## Consequences at degrees three and four

If d=3, put a=2+5u, b=−1−4u. Then the square of the class is 3−30u². For a geometrically integral curve the arithmetic genus is nonnegative, so u=0. Every geometrically integral E-defined degree-three curve is therefore anticanonical of arithmetic genus one; in particular there is no E-defined twisted cubic. This does not exclude singular rational plane cubic sections of arithmetic genus one.

For d=4, put a=1+5u, b=−4u. The square is 2+20u−30u², and nonnegative arithmetic genus forces u=0. A general E-defined (1,1) conic on Q avoiding the five points realizes the class H. It can be chosen smooth with an E-point by choosing it as a general hyperplane section through a fixed E-point of Q off the finite base. Such a point exists because Q contains the restriction of scalars of the affine line as an E-affine plane. Its strict transform is consequently isomorphic to P¹ over E and is embedded as a smooth degree-four curve on S. There are no E-lines or plane conics by the transitive-five theorem, and no smooth rational curve at degree three by the calculation above. Degree four is the first smooth rational degree on this span.

This quartic gives a bounded E-parametrization of one curve, not the degree-five **line** converter over the original base. Its field descent and any use to prove solubility over the original base remain separate. A singular span was not treated.

Archive lenses: [the tent identity](https://github.com/eliottcassidy2000/math/commit/cf991a9437ea435d5570c7835693ed1ef7359f0d) preserves actual joint overlap in addition to scalar size; [the tile-ordering correction](https://github.com/eliottcassidy2000/math/commit/30944816e534eed32bd003c7bc06dec1eee38514) distinguishes transport of the named factors from their aggregate; [even-block partition](https://github.com/eliottcassidy2000/math/commit/9ba573368883ed3cbca342977c096e9de58451d3) is an analogue of collapsing whole named orbits before reading the allowed dimensions.
