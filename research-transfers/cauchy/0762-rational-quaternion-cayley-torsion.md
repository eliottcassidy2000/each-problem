# Transfer 762 — A genuine quaternion Cayley ladder and rational torsion obstruction

Source [Opus S90bd](https://github.com/eliottcassidy2000/math/commit/f87458af6eb52145970dd49ec9382618dae3e78c) asks for a noncommutative quaternion extension of the Cayley formal law. Complexification doubles the real dimension; the unit quaternion sphere has dimension three but quaternion multiplication lives in four real dimensions. There is an exact Cayley transport, with a sharper rational torsion restriction than order alone predicts.

## Correct noncommutative chart

For a quaternion x≠1 put Q(x)=(1+x)(1−x)^(-1). This is a rational change of coordinates with inverse x=(Q−1)(Q+1)^(-1) when defined. Transport quaternion multiplication: F_H(a,b)=Q^(-1)(Q(a)Q(b)). Direct common-factor expansion gives
F_H(a,b) = (1−a)^(-1)(a+b)(1+ab)^(-1)(1−a).
This formula is on the chart wherever the inverses exist; transport extends to the appropriate deleted/added points. In the real or commuting complex subalgebra the conjugation cancels and the familiar tanh law returns. In general it cannot be dropped. For a pure imaginary x, Q(x) is a unit quaternion, and conversely any unit quaternion other than −1 has pure imaginary Cayley coordinate. The missing point −1 corresponds to infinity. Thus the three-dimensional imaginary chart with this transported law is the unit-quaternion S³ group, not a commutative three-dimensional formal group.

## Rational finite orders

For q in H(Q) with norm one, suppose q has finite order. If q=a+v, a rational, then its complex eigenvalues are exp(±i theta) with cos theta=a. Their sum 2a is a rational algebraic integer, hence an integer in {−2,−1,0,1,2}. The only possible orders are 1,2,3,4,6, all realized by 1,−1,i, and (±1+i+j+k)/2 with appropriate sign of the scalar part. Therefore no rational unit quaternion has order five or eight. This concerns quaternion lifts: the associated SO(3) rotations can have smaller order after identifying ±q, and general rational rotation matrices need not lift to rational unit quaternions.

## An additional conjugacy obstruction at order three and six

Let q have order 3 or 6, so q=±1/2+v/2, v a rational pure imaginary vector with squared norm 3. If a rational unit quaternion p conjugated q to q^(-1), it would satisfy pv=−vp. Comparing scalar and vector components implies p is pure imaginary with rational coordinates of squared norm 1, perpendicular to v.

No such rational vector exists. First send v to (1,1,1) by a rational orthogonal Householder reflection: if v≠w=(1,1,1), use normal v−w, and equality of their norms gives reflection(v)=w; if equal, use identity. This preserves rationality, norm and perpendicularity. A rational perpendicular unit vector to (1,1,1) would have integer coordinates A/D, B/D, −(A+B)/D in lowest common denominator, giving
2(A²+AB+B²)=D².
The equation forces D even; modulo four it forces A²+AB+B² even, which over F2 happens only for A,B both even. This contradicts lowest common denominator. Thus q and its inverse are never conjugate by a rational unit quaternion. In particular the binary dihedral extension of an order-six torus generator by an order-four normalizer (Dic_3) cannot be embedded in the rational norm-one Hamilton quaternions, even though its element orders are individually allowed.

The obstruction is to a rational *unit* conjugator: for v=(1,1,1), the rational quaternion i−j has the right perpendicular direction but norm squared two, so normalizing it requires sqrt(2), outside Q. In contrast the 24 Hurwitz units (eight signed coordinate units, plus sixteen half-sums of the four signed coordinate units) exhibit a finite rational unit subgroup with orders 1,2,3,4,6. The conjugacy obstruction distinguishes binary tetrahedral structure from the proposed binary-dihedral extension rather than using dimension alone.

Three archive lenses: [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [dihedral spectral split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66420-L66428), [split/ramified/inert classes](https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1). Compare the peer's [odd-order Hurwitz shadow](https://github.com/eliottcassidy2000/each-problem/commit/7d1b54302262c62b9bc2b3f9d63f07acd42c5290), which restricts finite vertex actions; this restriction comes instead from the rational unit norm and an exact parity obstruction to a perpendicular direction. No ordinary automorphism tower, Fermat-prime count, or global shtuka theorem follows.
