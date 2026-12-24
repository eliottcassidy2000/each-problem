# Solved five-vertex signed-cut inverse: Gram rather than ten independent quartics

Archive pass 175, [S250 Ising inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session250_sixteen_20261110/geometry/ISING_INVERSE_INTERFACE.md). The source left the ten quartic sign-feasibility equations as the inverse for H on the labelled switch packet. We solve the exact fibre geometry at size five, including which collisions survive forgetting labels.

Use real skew Seidel matrix A with a_ij=1 iff i→j. For n=5 let p_i=(-1)^i Pf(A with i removed), p the signed Pfaffian kernel vector, B=A². Each p_i∈{±1,±3}; A has rank4. The source's boundary formula is H(A^s)=15/2+sum c_ij s_i s_j, with 8c_ij=6 B_ij+q_ij, q the signed sum of simple length-four paths i→j.

## 1. Eliminate the quartic inverse

**Identity.** q_ij+B_ij=p_i p_j for i≠j. More generally off-diagonal adjugate entries of zI−A expand as the sum over simple directed paths i→j of their signed A-products times det(zI−A on unused vertices). This follows by cofactor expansion, grouping the forced open path separately from the remaining permutations; path signs cancel the negative off-diagonal entries. At z=0 only even-length paths contribute here; length2 leaves a 2x2 skew determinant1, length4 leaves determinant1. Meanwhile adj(-A)=pp^t (rank4, kernel p, and diagonal cofactors p_i²). Thus

    8c_ij=5 B_ij + p_i p_j = (A^4+15A²)_ij.             (★)

For the latter equality use the constant adjugate by Cayley–Hamilton:
    pp^t=A⁴+10A²+c₄I, c₄=sum_i p_i².
The coefficient 10 follows from the ten 2x2 principal minors. This also proves B determines the entire switching H-function.

Conversely (★) gives p_i p_j mod5. All are nonzero; from three choose
    p_i²=(p_i p_j)(p_i p_k)/(p_j p_k) mod5.
Determine p_i up to sign and every other p_j; each residue has a unique representative among ±1,±3, because all four nonzero residues occur once. Hence the full integral pp^t is uniquely recovered, followed by all off-diagonal B_ij=(8c_ij−p_i p_j)/5. The diagonal B_ii=−4 is already known.

**Theorem:** on five labelled vertices, equality of complete switching Hamilton functions is exactly equality of the skew-adjacency square A². The missing inverse information is not ten independent quartics: it is choosing a skew sign square root of the recovered Gram matrix −A².

## 2. Canonical weighted gauge and the two fibres

Credit the later established [odd positive-kernel gauge theorem](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/tournament_24bit_overlap_and_pfaffian_recursion_20261129/README.md): for every odd order each Pfaffian minor is odd (odd number of perfect matching terms), so rank n−1 and no zero kernel coordinate. Switching by sign(p) uniquely produces a positive kernel vector up to global switch negation. Any permutation preserving the switch class necessarily is an automorphism of this unique weighted-balanced representative.

At n5, let r count |p_i|=3. Squared singular values λ1,λ2 of the two skew planes satisfy λ1+λ2=10, λ1 λ2=5+8r. Therefore r≤2. In the positive gauge r=1 is impossible: every weight-1 vertex has a signed 3 plus three signed ones balancing to zero, so it must beat all the other small vertices or lose to all of them. Four vertices cannot all be sources or sinks in their induced tournament. If r=0 the gauge is the regular pentagon, the unique regular order-five tournament (fix v; its two in- and two out-neighbors are each ordered by their internal arc, their cross orientations forced by degree2). If r=2, each weight-3 vertex's equation balances the other weight3 with all three weight1's on the opposite side. The two heavy vertices and the light triple form C3[1,1,C3]; the light triple is cyclic since the heavy contributions cancel. This derives the two switch types structurally rather than simply enumerating them.

The discriminant λ1−λ2 squared is 100−4(5+8r), namely80 or16. Each skew plane has dimension2; a real skew square root of B commutes with B and restricts to a rotation of fixed speed, with exactly two sign choices on each plane. Hence four real roots, two always ±A.

The other two roots up to sign are
    A' = (−2A³−10A)/(λ1−λ2).
For r=0 denominator sqrt80 irrational and numerator integral, so these cannot be sign matrices. Thus exactly TWO feasible roots. For r=2 denominator4, A'=−(A³+5A)/2 is integral because mod2 A=I+J and A³=A at odd n. Its row norm² is4, since A'^2=B. A row of four integers summing in squares to4 is either all ±1 or one ±2 and three zeros. The latter would force the corresponding neighbor row also to have only the opposite ±2, and then A'^2 has a zero off-diagonal in this row. But B_ij is sum of three ±1, always nonzero. So every row is a sign row. Exactly FOUR feasible roots exist.

Moreover at r=2 in the positive gauge the smaller skew plane (square eigenvalue−3) is the light-triangle zero-sum subspace, and the larger plane (−7) is the orthogonal nonzero plane on the weighted cyclic quotient. Thus the extra root is precisely reversal of the three internal light arcs, up to global converse. Switching back preserves this arc-reversal description. Among the three light vertices at least two of their switch signs agree. Transposing these two commutes with the switch, and realizes reversal of the cyclic triangle in the balanced gauge while leaving all other adjacencies untouched. Therefore the extra root is ordinarily isomorphic to the original (or its converse). This proves no distinct nonconverse ordinary isomorphism classes collide in the full labelled switching H-function at size five.

The regular pentagon has 24 labelled positive gauges (aut group5: rotations, trivial point stabilizer). The heavy/light gauge has 10 choices of heavy pair ×2 orientations ×2 light cycles=40. Each has exactly16 labelled switch states. Thus 384 r0 and 640 r2 labelled tournaments, giving exactly
    192 fibres of size2 plus 160 fibres of size4 = 352 distinct switching H-functions.
A prospective inverse can recover B by (★), test symmetric square feasibility via its eigenspaces and the sign-row conditions, not ten unrelated quartic equations.

At size4, source boundary computation simply c_ij=B_ij/2. Absolute Pfaffian either1 or3, squared singular-value sum6. Pfaffian1 gives distinct plane speeds with irrational separation sqrt32, hence exactly ±A sign roots. Pfaffian3 gives A²=−3I, the constant H=3 packet. Normalize first row to all +: the remaining three vertices must form a directed cycle to make its square diagonal. Exactly two such root-normalized matrices ×8 cuts=16. Hence 25 functions (24 double fibres and one size16), and again no nonconverse iso collision.

## 3. Two reusable consequences (not claims of prior novelty)

Odd order n: choose the established positive gauge in S250 affine Burnside. The packet projection P is exactly the ordinary gauge automorphism group, so of odd order, and the affine cocycle vanishes in these coordinates. For odd-order permutation pi with c cycles and G pair orbits, its number of fixed labelled switch classes is 2^G/2^(c−1): a fixed switch packet lifts to exactly 2^(c−1) fixed ordinary labelled T by the affine law. Thus the unlabelled switch census at odd n is
    (1/n!) sum_(pi odd order) 2^(G(pi)−c(pi)+1).
Even-order pi fixes no odd-n packet by the positive gauge. H-weighted recovery still needs the actual balanced orientation and its permutation action, not just stabilizer order.

Integral defect: at odd n adj(-A)=pp^t. The gcd of its entries equals g² where g=gcd_i |p_i|, hence the product of n−1 nonzero Smith factors of A is g². Thus torsion of coker A has odd square order, its marked primitive kernel is |p|/g in the balanced gauge. At even n, det A=Pf(A)² odd is already the torsion order. This is a precise arithmetic sidecar; a square torsion order alone is not a classification of Smith factors.

## 4. Finite controls and next boundary
Exact all-labelled switch-function grouping for n2..6: counts of functions 1,4,25,352,11872. At n6, fibres 7680 double,4032 quadruple,160 octuple; 56 ordinary classes. Each full-function fibre lies in one converse-paired ordinary class (literal finite canonization); H function determines A² in this finite bank, but converse implication fails: 160 Gram fibres split into six H-functions each, due to degree-four endpoint supports. These n6 facts are FINITE-EXACT, not proof of all-size inverse. At n5 all 10,240 signed path-sum/Pfaffian identities verified; all 640 partial roots integral sign matrices. The size4/5 statements proved without enumeration.

## Sources recovered on this pass
- [Edge-orbit Burnside bypass](https://github.com/eliottcassidy2000/math/commit/5739227635e184a649b6168e5eb08ce55bb7ebd0): quotient edges are not edge orbits; the switching H fibre is similarly not an ordinary class. The two spectral-plane choices and light-triangle relabelling give the missing exact sidecar.
- [Runner tournament reversal/intertwining](https://github.com/eliottcassidy2000/math/commit/cedf28e22f12d39ef9eb341c33339133ad905a1f): a reversal can intertwine with converse without changing the coarse invariant. Here the light triangle's reversal is a specific relabelling commuting with the recovered sign gauge.
- [Two-cluster Puiseux structural exponents](https://github.com/eliottcassidy2000/math/commit/965ec7880ea4eef3dd28a68a483ab7bae166b6c2): two arithmetic modes and rational collisions determine what local roots survive. The two skew-plane speeds here give an exact irrationality versus integral-root dichotomy.
- Peer [Shannon fixed mod16 switching-transitive separation](https://github.com/eliottcassidy2000/each-problem/commit/ff82ee035a0890527cb7c245ce7cc517a1494701): retaining the mixed cubic term resolves scalar collisions there; here degree-four becomes necessary precisely at n6, while at n5 a mod5 Pfaffian row plus Gram suffices.

This solves the specified five-vertex signed-cut inverse, not the unexplained 1-5-4-5-1 historical partition or Chan–Pak.
