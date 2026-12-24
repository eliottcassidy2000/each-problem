# S20bj: sharp six-dimensional equivariant tournament geometry, not a 24-cell

Historical source [S20bj's dimension correction](https://github.com/eliottcassidy2000/math/blob/a41d8b4b6d54a0dc8b1c54b57bab32d4ff1fbfbf/07-reflections/the-correct-dimensions.md), fully read. Its (n−1)-simplex dimension is correct for the underlying labelled simplex, but not for the space of its orientations. It asserted that the 24 regular five-tournaments are the 24-cell/Hurwitz units. Our previous [S20bi bivector geometry](https://github.com/eliottcassidy2000/each-problem/commit/305efe9e8af0d0b3612732a9439b20e810e23ba2) corrected the natural metric. Here is a representation-independent obstruction, with the sharp minimal dimension and classification.

**Theorem.** Let R be the S5-set of 24 labelled regular tournaments on five vertices. The least dimension of a real Euclidean vector space carrying an orthogonal S5 action and an injective S5-equivariant map R→V is exactly six. All six-dimensional injective realizations are, up to an equivariant isometry identifying the representation, the nonzero seeds in a two-dimensional skew-circulant plane of ∧²(1⊥). No 4- or 5-dimensional faithful equivariant geometry can recover each board, regardless of metric or nonlinear choice of its point coordinates.

## The actual homogeneous space
A regular five-tournament is unique up to relabelling: choose any vertex v, order its two out-neighbors a→b and in-neighbors c→d. Then b has already lost twice and must beat c,d; c already beats v,d and must lose to a,b. The remaining relation is d→a. This fixes the board. On Z/5, arcs i→i+1,i+2 form such a board T. Its automorphism group C5 acts by translations, and an automorphism fixing v fixes both individually ordered neighbor pairs, hence all vertices. Thus R≅S5/C5. The reflection t:i→−i reverses every arc and lies in the normalizer of C5; t is the even permutation of type 2²1.

## Low-dimensional fixed spaces
Use cycle types (1^5, 2·1³, 2²·1, 3·1², 3·2, 4·1, 5), class sizes (1,10,15,20,20,30,24). Let W=1⊥ in the permutation representation R^5. Let V_5 be the complement of the point-permutation representation in the permutation module on two-subsets: the equivariant map from points to incident pairs is injective, since all x_i+x_j=0 forces x=0. It has dimension5. Let E=∧²W. Here is the full list of characters:
```
1       1  1  1  1  1  1  1
sign    1 -1  1  1 -1 -1  1
W       4  2  0  1 -1  0 -1
Wsign   4 -2  0  1  1  0 -1
V5      5  1  1 -1  1 -1  0
V5sign  5 -1  1 -1 -1  1  0
E       6  0 -2  0  0  0  1
```
These are actual real representations. W character f(g)−1, V5 character binom(f(g),2)+c_2(g)−f(g), E character [chi_W(g)^2−chi_W(g²)]/2. With the class sizes above their Gram matrix is the 7×7 identity, and squared dimensions sum to120. Character orthogonality therefore certifies irreducibility and completeness without a character-table source. The real reps are absolutely irreducible, so any real representation splits into these real isotypes by the ordinary finite-group averaging/complexification argument.

For any rep U, dim U^(C5)=(chi_U(1)+4chi_U(5))/5. The trace of t on this fixed space equals (1/5)sum_{g in C5}chi_U(tg)=chi_U(2²1). These dimension/trace pairs in table order are (1,1),(1,1),(0,0),(0,0),(1,1),(1,1),(2,−2). In every summand of dimension≤5, the C5-fixed vectors are also fixed by t. Any equivariant map is determined by its value on T, which must be C5-fixed. In a space of dimension≤5 it additionally identifies T and its converse tT, distinct. Hence no injective map.

## Sharpness and every seed
In E, identify vectors with skew arrays annihilating the all-ones vector. The C5-fixed plane consists of skew-circulant arrays with entry a at displacement +1, b at +2, −b at +3, −a at +4. All nonzero pairs (a,b) have stabilizer exactly C5:
- If |a| and |b| are distinct, any nonzero magnitude selects one oriented 5-cycle and its sign chooses direction. Every symmetry of its directed cycle is a translation.
- If |a|=|b|>0 the signs select a regular tournament, whose stabilizer is C5 as above.
This includes either coefficient zero. So each nonzero seed yields an injective orbit map; E furnishes all minimal-dimension realizations, because any 6D reducible representation is assembled from the low-dimensional summands and has the same converse obstruction. The natural signed tournament board is (a,b)=(1,1). The orbit always has 12 antipodal pairs since t acts as −I on the fixed plane. By irreducibility its centered frame matrix is (24||v||²/6)I=4||v||²I. None of these orbits can be a spherical 4-design in R^6: homogeneous quadratic polynomials have dimension21; evaluation on only12 antipodal representatives has a nonzero kernel quadratic Q. Then Q² has zero discrete mean and strictly positive spherical mean. In contrast the underlying oriented simplex uses four Euclidean vertex directions, distinct from a point-space parametrizing all regular boards.

This is a concrete S5-equivariant obstruction to the claimed 24-cell and quaternion identification, not an assertion that no arbitrary 24-element bijection exists. It preserves the real 4-simplex geometry and the actual Hodge 3+3 split of S20bi while distinguishing their meanings. Additional archive touchstones: the corrected 4-simplex versus arc cube distinction, the named S5 orbit stabilizer and our previous oriented Hodge geometry; exact character Gram checked by integer arithmetic (one can multiply each row by the listed class sizes and take dot products).
