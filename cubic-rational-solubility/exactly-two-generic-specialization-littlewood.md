# Specialization of marked node symmetries, and the irreducible exactly-two family

A rigorous generic exclusion following the [split physical determinant and all-twist obstruction](https://github.com/eliottcassidy2000/each-problem/commit/398bcf88045e673ba7932c6d3f0cb62659b88056). The theorem is geometric: a nonempty open of the normalized four-parameter exactly-two family has no projective automorphism of order five. It is **not** a claim that arbitrary Q-forms in this open cannot have transitive arithmetic node actions.

## 1. Specialization lemma

Let S be an integral finite-type scheme over an algebraically closed field of characteristic zero. Let a family of cubic fourfolds in P5 over S have geometrically exactly N distinct ordinary nodes forming a finite étale node scheme over S. Let s be a geometric point of S. Let m_r be the maximal number of specialized nodes in any projective subspace coming from a vector subspace of dimension r, and assume
```
m_r + m_(6-r) < N  (1≤r≤5)
```
and that seven specialized nodes form a projective frame (every six of them independent). Then the geometric generic projective automorphism group injects, compatibly with its node permutations, into the specialized geometric projective automorphism group.

**Proof.** Take a valuation ring R of the algebraic closure of the generic function field dominating the local ring at the image of s; extend a valuation from the function field and then to its algebraic closure. Its residue field is algebraically closed (a monic polynomial over the residue field lifts to a monic polynomial over the valuation ring, whose roots in the algebraically closed fraction field are integral). The residue field may be an extension of the original field of s; this does not change specialized node permutations or the occupancy counts. Since the node scheme is finite étale and R is strictly henselian (valuation ring with algebraically closed fraction field is henselian and its residue field algebraically closed), its pullback is a disjoint union of N sections. Thus each geometric generic node specializes to a distinct node, bijectively. Alternatively proper finite extension of the sections and étale lifting over the strict henselization give the same labeling. The seven chosen specialized frame nodes lift to a generic frame by the nonvanishing determinant.

Each geometric generic projective automorphism permutes the nodes. Normalize a representative matrix by dividing by an entry of least valuation among the 36 entries. Its entries are integral and at least one is a unit. If reduction rank is r<6 it has at most m_(6-r) specialized nodes in its projective kernel; the remaining nodes must reduce to points in its rank-r image. These images are distinct because the automorphism permutes the finite étale sections, so there can be at most m_r others. This contradicts the stated inequality. Reduction is therefore an invertible matrix, and projective reduction is multiplicative. The scalar equality of cubic equations also reduces: choose equations with primitive coefficients over R; invertible matrices preserve primitivity, and the generic cubic is absolutely irreducible because finitely many singular points exclude reducible components. Thus the resulting projectivity preserves the special cubic. If it induces the identity permutation on specialized nodes, the original induces the identity permutation on generic nodes; the generic frame makes that projectivity the identity. This yields the injection. Specialized projectivities over any algebraically closed extension of the residue field do not introduce new permutations: source and target frames determine the projectivity over the specialized coefficient field plus node coordinates. QED.

There is also a nonempty Zariski open of S on which the same prime-to-five conclusion holds whenever the special fiber has automorphism order prime to five. Indeed pass to a finite étale labeling cover and to a chart where a fixed seven-node frame persists (its seven six-by-six determinants are nonzero). For each permutation of the node labels of order five, checking that its target seven nodes are a frame and that the unique corresponding projectivity sends all the remaining nodes correctly and preserves the cubic is a constructible condition: the frame matrix uses only rational formulas with nonzero denominators. The image in S is constructible under a finite morphism, and there are finitely many permutations. The union misses the generic point by the lemma, so its closure is proper in irreducible S (a dense constructible set contains an open). Remove that closure. The same proof works for any finite forbidden group order divisible by a specified prime. This assertion does not require discovering every exact parameter equation of the closed exceptional locus.

## 2. Explicit irreducible parameter family

Use the earlier [necessary four-parameter normalization](https://github.com/eliottcassidy2000/each-problem/commit/d2d3861a41ad32d07b543b4293f7fcb6c3e3e616). Work now geometrically over an algebraically closed characteristic-zero ground field k. Start from independent parameters B,C,a,c and put A=a², C0=c². Adjoin b,d via
```
b²=(C−B)((B−1)/B+A)/(B−1),
d²=(C−1)(1−B+C0)/(1−B),
K=B/[C(1−B)+(C−B)C0].
```
Restrict to the open where the denominators and all nonzero guards hold. This cover is geometrically irreducible. Indeed the polynomials B−1+B a² and 1−B+c² are distinct irreducible prime divisors in k[B,C,a,c] (primitive linear polynomials in B, with constant/unit gcd). Each occurs to valuation one in its own squared radicand and zero in the other. The two squareclasses are independent in k(B,C,a,c), hence adjoining b,d gives degree four. Over the radicand-nonzero open the double covers are finite étale, and their generic field is integral, so the cover itself is irreducible there. No square root of K needs to be adjoined.

Let u=(a,0,b), v=(0,c,d), w=u×v. Put
```
P1=I, P2=diag(1,B,C), P3=I+uu^t−Kww^t,
Q1=I+vv^t, Q2=I+uu^t, Q3=diag(1,B/C,1).
```
Write U=u·u, V=v·v, R=K w·w, A0=1/(1−R), D=1/(1+U). On the open of simple spectra and invertibility, the rank-one multiplier bank is exactly
```
[1,1,1]; [1,1/B,1/C]; [A0,1,D].
```
Here the rows are P1,P2,P3 and columns the Q's. The first two rows follow from direct 2×2 determinants; Q2−P3=Kww^t. For Q1−A0P3, the direction w is annihilated. On its orthogonal complement, relative to u and u×w, the two-by-two determinant multiplied by (1−R)² equals
```
R[(R+U)−(1−R)(V+1/K)]=0.
```
This uses v·u=bd, R=K(UV−b²d²). For Q3−DP3 the direction u is annihilated, and the corresponding determinant multiplied by (1+U)² equals
```
U(U+R)+(1+U)(B/C−1)[(U+R)−K A d²]=0.
```
Both literal rational-function equalities follow from substitution of the four parameters; the [polynomial replay](https://github.com/eliottcassidy2000/each-problem/blob/b89ccefe2cdc227ec3a72456227e50d75119fcdc/cubic-rational-solubility/exactly-two-generic-rank-identities-littlewood.js) multiplies denominators and obtains zero coefficient arrays. Rank is exactly one, not zero, by nonproportionality and the open simple-spectrum conditions. The multiplier ratios for each pair are distinct on a nonempty open, so they give the three distinct roots of the relative pencil determinant; hence the Latin missing-axis law follows.

The pair (P1,P2) has unique commuting Q3; (P1,P3) has unique commuting Q2 by w⊥u,v and e2⊥u, with the other Q update vectors having the two nonzero relevant eigencomponents. For (P2,P3) Q1 commutes: set L=1−B+c², and its special generalized eigenvector is proportional to (0,1/B,cd/(CL)). The first-coordinate condition and equality of the remaining two coordinate ratios are respectively
```
(1+K c²)/C−K L/B=0,
(1−K A d²)/B + K A c²d²/(CL) − K A L/B − (1+b²−K A c²)/C=0.
```
These too are verified as literal zero rational functions in the same replay. The other two noncommutations are open and nonempty: at the explicit sample, mod167 the counts of nonzero entries of the commutator [P_j⁻¹P_k,P_j⁻¹Q_i], for pairs P2/P3, P3/P1, P1/P2 respectively, are [0,6,4], [8,0,9], [2,2,0]. Thus the exactly-two branch holds on a genuine dense open, not just on a formal necessary-equation variety.

## 3. Cubic construction and sample specialization

For each P_j choose rank-one square forms ℓ_ij with Q_i−a_ij P_j=ℓ_ij². The first half-line bank has nonzero determinant: its rows are multiples of v,u,e2 with determinant a d up to sign and nonzero scalars. By the [determinant gluing theorem](https://github.com/eliottcassidy2000/each-problem/commit/6261e216d408a31d01c2acd2dc08363aa04d44e9), the other two determinants have the same square Δ and the sections ∏ℓ_ij/det(ℓ_ij) glue uniquely to a cubic c0. In particular c0 and Δ belong to the original parameter function field: each half-line can be written as a rational linear form times a scalar square root, which cancels between numerator and determinant. We can solve for the coefficients of c0 by finite linear equations in a neighborhood of the sample; uniqueness gives a nonzero pivot minor there, so c0 is regular after restricting that open. Its discriminant identity is
```
c0²−Q1Q2Q3/Δ = α P1P2P3.
F = −4Δ x1x2x3+ΣxiQi+c0.
```
The smooth-conic and transverse-intersection guards, no Q-pair/P common point, no P triple point, α≠0 and ordinary Hessian guards are open conditions; they hold at the specific sample. In such an open the node scheme is precisely the three axis sections and the three transverse four-point P-pair schemes, with x_i=−c0/(2Q_i) over the latter. It is finite étale of degree fifteen. These assertions follow from the node/discriminant proof in the pinned split chart note; no global determinant chart existence is assumed for arbitrary parameters.

Our explicit point of this irreducible parameter family is B=2,C=3,a=1,c=2,b=√(3/2),d=2ib. The plane gauge (old coordinates)=(u,i v,z/b) gives exactly the six rational matrices in the split example. In that gauge Δ=−4/3 and c0=−g: the restriction on P1 is v(v+z)(u+z), and the unique gluing gives the sign. In a plane change S, Δ transforms by det(S)², c0 transforms by inverse det(S) relative to its polynomial pullback, and rescaling every x_i by det(S) gives geometric equivalence of the constructed F. After simultaneous x_i sign change our sample is therefore exactly the split cubic in the pinned note. It has fifteen ordinary nodes, the occupancy bound [0,1,2,3,4,8,15] (already in characteristic zero by the finite-field specialization bound), the projective frame, and no geometric order-five projectivity.

Apply the specialization lemma to this irreducible family. **The geometric generic cubic in the four-parameter exactly-two family constructed here has automorphism group of order coprime to five, and so does a nonempty Zariski open.** The same holds for the generic point of any irreducible subfamily through the sample that retains the finite étale node hypothesis, including a physical-chart subfamily if one is independently specified. The statement excludes order-five projectivities generically, with a proper exceptional subvariety left to analyze. It is stronger than merely observing one asymmetric split chart.

If a member of this open has a presentation over Q in which the axis triple and each of the four-node fibers are individually Galois-stable (in particular all named coefficients in the formula are rational), then the original Galois permutation image has order coprime to five. Since this image normalizes the geometric automorphism image, the all-twist argument of the split example rules out every transitive projective Q-form of that member. For arbitrary algebraic parameters whose moduli point happens to be rational, or presentations descended from a field moving the named marked triple, the Galois permutation image need not satisfy this premise. Therefore the result is not a global exclusion of transitive 15-node forms nor a proof of PR cubic rational solubility.
