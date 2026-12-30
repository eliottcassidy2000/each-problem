# Full physical exactly-two split chart and impossibility of a transitive twist

**Theorem (scoped example).** The following rational cubic fourfold has exactly fifteen ordinary geometric nodes and a full-rank geometric symmetric determinant-plus-product presentation in its actual contact hyperplanes. No projective Q-form of this fourfold has a transitive Galois action on the fifteen nodes. This does not classify the general exactly-two branch, and supplies no unrestricted PR rational-solubility algorithm.

## The cubic and the actual chart

Plane coordinates are u,v,z; the other coordinates are x1,x2,x3. Put
```
P1=u²−v²+2z²/3, P2=u²−2v²+2z²,
Q1=u²−5v²−8vz−10z²/3,
Q2=2u²−v²+2uz+5z²/3,
Q3=u²−2v²/3+2z²/3,
P3=Q2−3(−2u+2v+4z/3)²,
g=P1(u−3v−3z)−v(v+z)(u+z),
F=(16/3)x1x2x3+ΣxiQi+g.
```
These are the split exactly-two normal forms with B=2,C=3,A=1,C0=4 from the earlier bank. The first conic P1 and second P2 are jointly diagonal. Q1 and Q2 have nonzero off-diagonal terms, Q3 diagonal in these coordinates.

The exact discriminant identity is 4g²=−P1P2P3−3Q1Q2Q3. For nonzero plane coordinate and all Q_i nonzero, the critical x-equations and F=0 force x_i=−g/(2Q_i), and the remaining three derivatives are equivalent to singularity of g²+(3/4)∏Q_i=−(1/4)∏P_i: multiply the F derivatives in plane coordinates by 2g. The P_i are smooth (their matrices are nonsingular by inspection), have no common point and meet pairwise in four distinct transverse points, all Q_i nonzero. These facts follow from the explicit degree-four Macaulay ranks and transverse intersection certificate below. Thus precisely twelve nodes arise there. If some Q_i=0 at a candidate singularity with nonzero plane coordinate, ∂F/∂xi=0 forces x_jx_k=0 and therefore another Q_j=0. F=0 then gives g=0 (multiply each critical equation by x_i), hence some P_k=0. All nine such Q-pair/P triples have empty base locus by degree-four Macaulay rank 15. At plane coordinate zero the critical x equations yield exactly the three coordinate axes. All fifteen Hessians are ordinary by reduction at 167.

Let H_i be the forms with rows
```
(-2,-2,-2,-2,6,6),
(-6,-3,-2,-6,9,6),
(1,-7,-2,-2,9,6)
```
in coordinate order x1,x2,x3,u,v,z. For the four nodes above P_j=P_k=0, the H_j,H_k vanish and H_i does not vanish; this follows from exact ideal membership for H*g=(3/8)Σ H_xi Q_jQ_k+g H_plane and the nonzero value of H_i at each node modulo 167. The rank-increase matrix of quartic polynomials modulo pair ideals is exactly identity. The contact planes are therefore the actual named ones, not inferred from formal conic labels.

Define D=F−(2/9)H1H2H3. Use the three points over P1=P2 with signs (u,v)=(+,+),(+,−),(−,+) and u=±√6/3,v=±2√3/3,z=1, x_i=−g/(2Q_i). Apply the [polar reconstruction theorem](https://github.com/eliottcassidy2000/each-problem/commit/71766f540aae71253b9f311b36ad572da291e9c6) to D. Exact arithmetic in Q(√2,√3) (basis 1,√2,√3,√6) gives
```
μ=(-192−96√2−96√3−64√6)/3,
R1(1,1)=(133−48√2+20√3−40√6)/48,
R2(1,1)=(537+368√2−304√3−216√6)/16,
R3(1,1)=(23−12√2+8√3−6√6)/12.
```
Here R_i(1,1) denotes the first diagonal coefficient of the quadratic matrix, not evaluation at an all-ones vector. Each R_i is rank one with nonzero first diagonal entry. Normalize its linear factor l_i to first coefficient one, so R_i=R_i(1,1) l_i². Write P=D/μ−d1d2d3+ΣdiRi. The exact replay verifies P=P0 l1l2l3 on all 56 cubic polarization entries, and P0²=4∏R_i(1,1) with P0=(149+376√2−278√3−83√6)/48. Thus adjoining square roots and choosing their product sign gives a symmetric determinant. The six-form determinant for (d1,d2,d3,l1,l2,l3) is
(-89474033−84993524√2+55143374√3+49679663√6)/6149685488,
nonzero by field basis independence. This proves the physical chart rank six exactly, with an overall scalar μ absorbed geometrically if desired. No rational descent of matrix coefficients is needed here.

Exact executable field and contact replay: [JS source](https://github.com/eliottcassidy2000/each-problem/blob/043a892034b7514462a6c870d31f87ed8d01f2a1/cubic-rational-solubility/exact-two-split-reconstruction-littlewood.js).

## A good-reduction obstruction to order five

The [finite-field replay](https://github.com/eliottcassidy2000/each-problem/blob/c46e6f29a02fe441f0dfce8923fff32d3363eb6c/cubic-rational-solubility/exact-two-split-aut-reduction-littlewood.js) gives fifteen distinct ordinary nodes mod167: number them 0,1,2 for the coordinate axes; then the three four-node blocks for P2=P3, P1=P3,P1=P2 in lexicographic (u,v) order:
```
0 [1,0,0,0,0,0]       1 [0,1,0,0,0,0]      2 [0,0,1,0,0,0]
3 [8,45,105,31,8,1]   4 [103,147,132,92,152,1]
5 [80,116,2,143,150,1] 6 [37,22,89,166,69,1]
7 [101,33,65,0,121,1] 8 [108,136,111,4,63,1]
9 [10,93,48,120,145,1] 10 [106,114,75,127,84,1]
11 [83,28,56,46,70,1]  12 [37,126,85,46,97,1]
13 [52,19,21,121,70,1] 14 [160,2,11,121,97,1]
```
The twelve plane intersection Jacobians are [82,132,78,105,121,104,55,43,146,21,21,146]. They lift uniquely by Hensel to Q_167. Bézout bounds the pairs by four points because their reductions are distinct smooth conics. Macaulay rank 15 in degree four means the three quadratics generate the entire degree-four space, so have no projective common zero over the algebraic closure, both in residue and characteristic zero. The finite-field certificate gives ranks 15 for each of the nine Q-pair/P tests and for (P1,P2,P3). All fifteen local Hessian ranks are five. This justifies the node description above and the good specialization of all of them.

The largest number of reduced nodes contained in a vector subspace of dimension r=0..6 is respectively
```
m_r=0,1,2,3,4,8,15.
```
The code verifies the upper bounds by all 2^15 named subsets; lower bounds are given by attained ranks (for r=5 an eight-point subset suffices). The reduced nodes 0,1,2,3,4,5,6 form a projective frame, since every six-subset of that seven-set has rank six. The corresponding lifted nodes form a projective frame over Q_167 too.

Any characteristic-zero projective automorphism of the fourfold permutes these fifteen nodes. After embedding its field in an algebraic closure of Q_167, the frame implies it is defined over Q_167: a projectivity is uniquely determined by two ordered projective frames, and both are Q_167-rational. Normalize a matrix representative so all entries are integral and some entry is a unit. If its reduction had rank 1≤r<6, at most m_(6−r) nodes lie in its reduced kernel. All others have reduced images in its rank-r image; since the images are a permutation of the distinct reduced nodes, there can be at most m_r such others. But m_(6−r)+m_r<15 for each r. Hence reduction must be invertible. The resulting permutation representation is faithful by the projective frame, in characteristic zero and in residue. Reduction preserves F up to unit scalar: both polynomials are primitive over Z_167 and the matrix is invertible over that ring. The cubic is geometrically irreducible since a product of nonconstant factors in P5 would have a positive-dimensional singular intersection. This also justifies the scalar equality for its projective automorphisms.

In residue, let T be the symmetric cubic polar form of F (or six times it). Of all 455 unordered triples of distinct nodes, its value is zero on exactly {6,8,11}. Any reduced projective automorphism preserves this triple setwise. An order-five projectivity fixes each member of the triple individually. Since 5 does not divide |F_167*|=166, its three eigenvalue ratios at those points are all 1: the fifth power of a matrix representative is scalar. Therefore it preserves the projective triple of polar coordinates
```
[T(s2,s3,P):T(s1,s3,P):T(s1,s2,P)]
```
with (s1,s2,s3)=(6,8,11). On the twelve other nodes these coordinates, normalized to first coordinate one, are
```
(35,9),(51,21),(134,7),(119,96),(91,9),(20,76),
(139,127),(159,121),(37,36),(30,84),(67,122),(20,11).
```
They are pairwise distinct, so an order-five automorphism fixes every reduced node. The frame makes it trivial, a contradiction. Thus the finite geometric projective automorphism group of F has order not divisible by five, by Cauchy's theorem and the injective reduction on its node permutations.

Finally the original Galois permutation image G has order coprime to five: it fixes the three coordinate axes and preserves the three named four-node fibers (all P_i are rational), hence G⊂S4³. It normalizes the geometric projective automorphism image A since F is rational. For any rational projective form geometrically isomorphic to F, choose a projectivity identifying its nodes with these nodes. The transported Galois permutations lie in AG: the discrepancy after each Galois conjugation is a geometric projective automorphism of F. The order of AG is |A||G|/|A∩G| and is coprime to five. It cannot act transitively on fifteen points by orbit-stabilizer. This proves the claimed obstruction for every projective twist of this particular full-rank physical two-noncommuting chart.

The argument distinguishes an arithmetic property of a moduli orbit from the superficial fact that one presentation has rational marked axes. It does not exclude all exactly-two charts, even those with rationally equivalent multiplier banks: one must establish the finite reduction guards and the relevant node Galois subgroup in that family separately. No result here asserts the existence of Q-points from index one or general cubic rational solubility.
