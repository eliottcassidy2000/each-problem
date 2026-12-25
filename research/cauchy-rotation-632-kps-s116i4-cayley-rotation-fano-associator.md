# Transfer 632 — scalar Cayley rotation survives doubling; the Fano associator is a named triple observer

Historical [S116i4](https://github.com/eliottcassidy2000/math/commit/036ad537edf1351514ab69dfddee8d9569ccbc8d) relates the Cayley–Dickson chain to imaginary dimensions 0,1,3,7. Some inferences need correction. In the quaternions and octonions the left and right single-input Cayley transforms agree, and Q^4=id survives, contrary to the source. Normed division algebra dimension restrictions do not prove the tournament H=7 exclusion: the commutative real hyperbolic law already reaches Q(3/4)=7. The actual noncommutativity/associativity tests are multi-input tests, and there is a literal Fano–Paley bridge for them.

## 1. The unary transform is a rotation in every doubling dimension

In a standard real Cayley–Dickson algebra A (including sedenions and higher stages), x and bar x lie in the real two-dimensional quadratic slice R+Rx, which is associative and commutative: x²−2 Re(x)x+|x|²=0. For x not equal to 1 both left and right quotient expressions agree:
 Q(x)=(1+x)(1−x)^(-1)=(1−|x|²+2 Im(x))/|1−x|².
This uses the canonical single-element inverse within its quadratic slice, not a claim of arbitrary cancellation in a zero-divisor algebra. Q stays in that slice, so the ordinary Möbius iteration gives Q²(x)=−x^(-1), Q⁴=id on A with the point at infinity adjoined (0,1,infinity,−1 run around a four-cycle).

More geometrically, on the unit sphere S^D via stereographic coordinates
 (r,u,t)=(2 Re x,2 Im x,|x|²−1)/(1+|x|²),
where D=dim_R A and u has dimension D−1, substitution gives Q:(r,u,t)->(−t,u,r). Indeed |Q(x)|²=|1+x|²/|1−x|² by the single-element formula. Thus this is literally a quarter-turn in one plane, regardless of the algebra stage. Its fixed locus is S^(D−2) consisting of pure imaginary norm-one x; there is no period-two point. For real A the fixed locus is empty. For higher stages this proves no statement about bilinear norm composition, Hopf invariant one, or normed division. It explains why the coincidence of four stages and four Q faces is not a causal theorem.

## 2. Exact commutator and associator observables

In the real octonions, write x=real+u, y=real+v, z=real+w, with imaginary u,v,w. Let D_x=|1−x|², and similarly for y,z. The commutator and associator of the three Cayley outputs scale exactly:
 [Q(x),Q(y)] = 4 [u,v]/(D_x D_y);
 [Q(x),Q(y),Q(z)] = 8 [u,v,w]/(D_x D_y D_z),
where [a,b]=ab−ba and [a,b,c]=(ab)c−a(bc). Real terms drop out since real scalars are central and associate with every pair, and the operations are multilinear.

For imaginary vectors u,v, define u×v=Im(uv). Norm composition and Re(uv)=−<u,v> give
 |[u,v]|²=4 (|u|²|v|²−<u,v>²).
Consequently two Cayley outputs commute iff their imaginary directions are dependent (including a zero direction).

Let Gram3 be the determinant of the Gram matrix of u,v,w, and phi3=<u×v,w>. Then
 |[u,v,w]|² = 4(Gram3−phi3²).
Proof: when u,v are dependent both sides are zero by alternativity. Otherwise the normed associative subalgebra they generate is a quaternion H, with imaginary subspace span(u,v,u×v). Decompose w=w_H+h*l using the standard octonion doubling of that quaternion subalgebra by a perpendicular imaginary unit l. The H part contributes zero to the associator. In the convention (a,b)(c,d)=(ac−bar(d)b,da+b bar(c)), the associator on h*l is h(uv−vu)*l. Its squared norm is 4|u×v|² dist(w,H)². Gram3 is |u×v|² times the squared distance from span(u,v), and removing the squared projection onto the orthogonal vector u×v subtracts exactly phi3². This proves the identity.

Thus the three Cayley outputs associate iff w lies in the named quaternion subalgebra H when u,v are independent. For an orthonormal imaginary triple, the associator magnitude is 2 sqrt(1−phi3²), not a function of the three pairwise angles alone. This is a precise G2 calibration/hidden triple register, not a scalar consequence of one-variable Q.

## 3. A Fano–Paley calibration on seven basis labels

Index a standard orthonormal octonion imaginary basis by Z/7 so the unoriented Fano multiplication lines are {i,i+1,i+3} for i in Z/7. Such a relabeling exists: these translates are a Steiner triple system because the six ordered nonzero differences in {0,1,3} are all distinct, and the seven-point Steiner system is the Fano plane. The signs of the multiplication table are not needed for the associator norm. Of the 35 triples, precisely seven are associative (a Fano line) and 28 have associator norm 2, since for nonlines the product direction of the first two is orthogonal to the third. The same seven/28 split holds for Q-images of these basis units: Q(e_i)=e_i.

Orient the seven labels by the Paley steps {1,2,4}. Every directed 3-cycle has successive step multiset {1,2,4}: the three positive steps sum to a multiple of seven, and this is the only such multiset. The six permutations at each root, divided by three roots per cycle, give 14 directed triangles. Their two translation orbits consist of {i,i+1,i+3} and {i,i+2,i+3}. These are distinct, and each has seven supports. Therefore exactly half of the directed triangles associate as octonion triples and half do not; the 21 transitive triples are all nonassociative. Every unordered pair is orthogonal, so its commutator has norm 2 regardless of which type of triple contains it. Pair geometry cannot select the seven associative triangles. The directed-triangle flag alone cannot select them either: the two possible translation orbits need a named Fano line choice.

This gives a real structural role for seven and for the two seven-triangle shores, rather than a numerological argument for an H-value exclusion. In fact the octonion line labels provide an additional observer on the same Paley graph; a choice of labels/signs is part of its data, not a tournament-intrinsic associator.

## 4. Exact controls
5,000 integer imaginary triples in the standard doubled octonions satisfy both norm identities exactly; all 35 triples of Paley labels give seven Fano lines, 14 directed triangles and seven in their intersection. For the integer replay use recursively the stated doubled product and conjugation. With N_i=|u_i|² and pair dots p,q,r, Gram3=N_u N_v N_w+2pqr−N_u r²−N_v q²−N_w p², and phi3=<uv,w>. Controls illustrate the identities; the proof supplies all real vectors. No ambiguity in parentheses is hidden: the two parenthesizations are exactly those subtracted to form the associator.

## 5. Archive and peer synthesis
- [Fano pooling versus marked Paley torus rotations](https://github.com/eliottcassidy2000/math/commit/ac7ed1cc0e7527fbb574f15244d52f7739cb46ae) separates Fano incidence from the oriented torus and its named shore. The associator gives an explicit numerical flag for one Fano shore, invisible to unmarked directed-triangle counts.
- [56-slot Paley decomposition](https://github.com/eliottcassidy2000/math/commit/ebf95b78d4aa58ecbe39f09ad0b24fc97139c6af) distinguishes deleting diagonal from removing origin; here the normed 8-dimensional ambient space, seven imaginary basis points and 14 directed triples are different registers.
- [All-field cyclic swap minrank and Paley seven obstruction](https://github.com/eliottcassidy2000/math/commit/6e91d52046f68197fe38f65a91958e40f1465aa6) keeps physical support rather than generic rank. The seven associative supports are structural labels; they do not settle the swap problem.
- [Gauss joint difference resonance cumulants](https://github.com/eliottcassidy2000/each-problem/commit/25324f61f76edc22e232195de8fea3ca2700c90e) finds an additive signed three-direction resonance unseen by fixed pair covariance. Here a triple calibration phi3 detects associativity unseen by fixed pair orthogonality, with the order-seven Paley orbit bank a literal finite instance; the two tests remain mathematically distinct.

Atlas search “octonion associator Cayley Fano Paley” across each-problem, abstract-structures, translations, numerology returned no direct hit. The octonionic norm identity and rotation are elementary deductions from classical algebra, the labeled Paley observer is the scoped transfer. No forbidden Hamilton value, Fermat prime count, Pollock conjecture or Hurwitz theorem is being proved by the scalar Cayley cycle.
