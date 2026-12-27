# Seven-point elliptic curve over F3 gives a literal Fano plane

Source [S82](https://github.com/eliottcassidy2000/math/commit/ce6b03f3b80e1e2b7eb156059ca17f6231fd2e8f). The archived equality of seven elliptic points and seven Fano points can be upgraded to a genuine incidence construction in one curve, with the exact symmetry under doubling.

In characteristic3 (odd characteristic), every elliptic curve admits a Weierstrass equation y²=x³+a2 x²+a4 x+a6 after completing the square, with one point at infinity. Seven points over F3 means two solutions y for each of the three x, hence the monic cubic takes the value1 at each x. Since x³=x as a function on F3, the quadratic polynomial a2 x²+(1+a4)x+a6−1 vanishes at three distinct x and must be zero. Thus the unique equation in this normal form with seven points is

    E : y²=x³−x+1.

It is nonsingular because its cubic derivative is −1, and its point set is O together with (x,±1) for x∈F3. The analogous one-point curve is y²=x³−x−1 (the nonsquare twist). E(F3) is a cyclic group of order7, so every nonzero point generates it.

Put P=(0,1). The tangent slope at P is (−1)/(2y)=1 in F3, giving 2P=(1,1). Translation of the x-coordinate by1 preserves x³−x and is an automorphism fixing infinity; it sends P to2P, so on the cyclic seven-point group it equals multiplication by2. Thus 4P=(2,1) and its orbit D={P,2P,4P} is the horizontal line y=1 as a three-point subset.

The six ordered nonzero differences of D are precisely all six nonzero elements of E(F3) (in Z/7, differences of {1,2,4} are ±1,±2,±3). Its seven translates D+Q therefore form a 2-(7,3,1) incidence design: every ordered distinct pair of points has exactly one corresponding translate, and each point lies on three lines. This is a Fano plane on the *actual elliptic group*. Choosing a generator in the other doubling orbit replaces D by −D; these are distinct line families because D is not centrally symmetric up to translation (none of its three elements is midpoint of the other two). Multiplication by −1 swaps them; translations and the order-three doubling action preserve each. This gives an explicit reason for two oriented Fano presentations, not just the number7.

The construction is finite-field incidence, not a theorem about global elliptic ranks or BSD. Over F3 the curve can equally be read as the cyclic Cayley tournament on E(F3) with arcs u→v iff v−u∈D; D is an antipodal difference set, giving the Paley7 tournament and its out-neighborhood triple design directly. This connects the archive's elliptic-tournament question to a literal common geometry. The [peer's marked incidence query law](https://github.com/eliottcassidy2000/each-problem/commit/4b6ef972564e9c38a1f19d64a84ab07968c89370) likewise needs actual named triples rather than equality of counts.

No exponentiation, global arithmetic or universal forbidden Hamilton value is inferred from this finite incidence model.