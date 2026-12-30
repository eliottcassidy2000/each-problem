# Ten-site cubic fourfold: the Petersen pentahedron sector gives a prime-to-three carrier

2026-12-30. Extends the [Gale eight-orbit decoder](https://github.com/eliottcassidy2000/each-problem/commit/7308b7331eed75345cf2a3a0c4061732c12ffffe) and [nine-orbit geometric classification](https://github.com/eliottcassidy2000/each-problem/commit/bcd08ec5c93bd6208ce81b5b6b70cbd56237f766). This proves positive seeds on two new full-span transitive ten-orbit sectors of isolated cubic fourfolds.

Let ten distinct singular points span P^5 and be one Galois orbit over a characteristic-zero field. The dual matroid has rank four, and
    r_M(A)=|A|-4+r_dual(E minus A).
As before, no three actual singular nodes lie on a line, four coplanar nodes force a plane into the cubic, and that plane contains at most four actual singular nodes. These facts require the actual ambient singular scheme to be finite, not isolated singularities of every restriction.

**Theorem.** If the Gale dual is nonsimple, or if its simple dual has a plane with six marked points, there is a rational point on the original cubic. Both are direct fixed-degree PR decoders over Q. In the simple six-plane case the entire dual configuration is forced to be the ten triple intersections of a projective pentahedron in P³. The primary carrier is its A4-root Gale dual in the Klein quadric of lines in P³. A rational alpha-plane through five marked points supplies a degree-one residual. The simple case with all dual planes meeting at most five sites is not settled.

## 1. Nonsimple ten-site dual

Transitivity excludes loops and makes the parallel classes equal size dividing ten. Rank four excludes sizes five and ten. Thus the only nonsimple case is five classes of size two. The same pair decoder as for the eight-site proof applies, now with four independent relations: for each pair B_j choose its intrinsic common image q_j of the projected relation line under the two-column map. It is nonzero because the two original sites are distinct. The five q_j have relation space exactly dimension four, by lifting any relation to the original coefficient space. Their span has vector dimension one, so all five projective directions coincide. This is a rational common point of five singular secants.

## 2. A sharp incidence fence on simple duals

A dual line contains at most four sites: five or more would have complement of at most five sites with primal rank |A|-2, forcing a collinear triple or at least five points in a plane, or a still lower impossible rank. Suppose some dual line contains four. Transitivity gives r lines of this type through every site, with 10r=4b, and 3r<=9 from intersections of distinct lines through one point. Necessarily r=2, b=5. Every such line meets four other distinct lines at its four marked sites. Three of them already meet pairwise at distinct points and determine a plane; each of the two remaining lines intersects those at distinct points and lies in the same plane. This places all ten sites in a plane, contradicting rank four. Therefore every dual line has at most three marked sites.

A dual plane has at most six sites, by the complement rank formula: seven sites would leave three primal points of rank two. Assume some six-site planes exist. Write b for their count and r=6b/10 for their common site incidence. Then b is a positive multiple of five. Distinct dual planes meet along a line so their marked overlap is two or three. Counting pair overlaps gives
    average overlap = 10 r(r-1)/(b(b-1)) <= 3.
Substitute r=3b/5 to obtain b<=5. Hence b=5 and r=3, and every pair of planes shares exactly three marked sites.

Each of the ten sites lies on exactly three of the five planes. In fact every triple occurs exactly once. Let w_ijk be the number of sites on a triple of planes, viewed instead as a weight on its complementary edge of K5. The pairwise three-site equations say that the sum of weights on the triangle disjoint from a given edge is three. Subtract the all-ones solution. For a homogeneous difference f_ij write total S and vertex sums d_i. The same equations give
    S-d_i-d_j+f_ij=0.
Summing over j != i gives d_i=3d_i-2S, hence d_i=S for every i. Since sum d_i=2S, S=0 and every f_ij=0. This is the invertibility of the disjoint-pair matrix (Petersen adjacency) without using eigenvalues. Triple incidence is thus exactly one.

No three of the five dual planes have dependent equations: otherwise they would share the line of three marked pair-intersection sites, contradicting one site per triple. No four have dependent equations either, since a common point of four would coincide with the distinct marked triple intersections. Consequently the five planes form a projective pentahedron; their ten distinct triple intersections are precisely the marked sites. In particular this rigid geometry has been deduced from transitivity and finite singularity, not assumed.

## 3. Rational Klein-quadric reconstruction

The set of five planes is intrinsic and Galois invariant. Let A be its degree-five étale coordinate algebra and W=ker(Tr:A→k), dimension four. Over a splitting field lift the five dual-plane linear forms equivariantly (by choice of bases in their residue fields). There is one linear relation, with every coefficient nonzero since any four independent. Its line descends; scaling the five equations by its coefficients gives sum of the five forms zero. This identifies the dual vector space with W by the five evaluation coordinates. Its ten marked root lines are the lines e_i-e_j, indexed by the complementary pair of plane indices.

For completeness, the Gale reconstruction is rational even if the five names are permuted. The exterior space Lambda² A has as geometric direct summands the ten oriented pair coordinate lines; the contraction by Tr maps
    e_i wedge e_j -> e_j-e_i
to W, and its kernel is Lambda² W. The direct sum of actual root lines with their sum map to W is identified with this signed pair-coordinate space: each line is identified by the contraction isomorphism, so swapping a pair merely reverses its sign. This is equivariant for the Galois action. The original Gale exact linear sequence is this same sum map up to column scalars, so its kernel is the dual of the primary vector space. The trace pairing identifies Lambda² W with its dual; equivalently quotient Lambda² A by the orthogonal complement 1 wedge W. Hence the primary P⁵ has a rational identification with P(Lambda² W) and its ten sites are
    [u_i wedge u_j],     u_i=e_i - (1/5) 1 in W.
A change of geometric orientations in the pair columns merely changes paired scaling and does not affect the k-linear construction. All identifications are via fixed linear algebra on the actual descended coordinate spaces.

The four sites complementary to dual-plane i are exactly the four pair labels involving i. Their span is the plane P_i=P(u_i wedge W), which lies in the cubic by the four-node argument. These are five of the standard alpha-planes of the Klein quadric Gr(2,W). This is not a choice of a split Veronese surface and does not require one.

## 4. A rational sixth alpha-plane and the residual conic

Choose w in W(k) outside the union of the ten projective secant lines of the u_i (a proper closed set; a fixed nonvanishing grid suffices). Its alpha-plane
    Pi_w=P(w wedge W)
is a rational P². It meets each P_i at the actual point [w wedge u_i], and the five points are distinct, since w is on none of the secant lines. Thus the restriction of F to Pi_w either vanishes identically or is a ternary cubic containing a rational reduced degree-five cycle. In fact the five points form one orbit: transitivity on the ten complementary pair labels forces transitivity on the five plane labels (any nontrivial vertex partition would give distinct invariant sorts of pairs).

If the plane cubic is geometrically integral, take a nonzero rational conic through the five points (six variables, at most five conditions). It has no common component with that cubic. Its degree-six intersection minus the five named points leaves an effective rational point, counted even in repeated contact. If the cubic is geometrically reducible and has a rational linear component, take any rational point on the line. The only other possible factorization without a rational linear component is three conjugate lines; then the orbit of five sites cannot be contained in their union without a rational common intersection. Indeed mapping each site to the set of lines containing it equivariantly would yield a nontrivial orbit of size three for any one- or two-element subset, impossible for an orbit of size five. The three-element case is already a common rational point. This covers repeated factors as well (a distinguished repeated line would be rational). Thus every sector returns a rational point of the original cubic.

The point selection, matrix reconstruction, intersection degree-one subtraction and all singular/rank tests are fixed-format field arithmetic, linear algebra and elimination; hence PR over Q. There is no local-field or Hasse assumption.

Three archive connections: [full degree-pair collision](https://github.com/eliottcassidy2000/math/commit/e6c60773d9d813b74b9273ddbb3f5b169cd94029) warns that edge histograms lose the names of overlaps; here the ten labeled triple-incidences determine their weights by the Petersen disjointness matrix. [Complementary paired triangles](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) motivates precisely the complement-edge equations, not merely an abstract group order. [Berggren named Plücker ports](https://github.com/eliottcassidy2000/math/commit/f4ea8c70ff2e62d637aa3d130c6ef7267026e09e) suggests retaining the A4 root vector record; here its exterior square constructs the actual rational alpha-plane. The five new points are an explicit prime-to-three cycle on a plane cubic, not a fictitious rational point inferred just from the Petersen graph.

The rank-six nine-orbit ambient arithmetic and the simple ten-orbit sector with no six-site dual plane remain open.
