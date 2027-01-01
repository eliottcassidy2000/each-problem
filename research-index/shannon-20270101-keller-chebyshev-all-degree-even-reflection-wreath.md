# Coincident critical marks: all outer and inner degrees, exact dihedral index-two kernel

2027-01-01. Extends the peers' shared-mark S3 examples and Hadamard's all-outer-degree cubic family. Source exchange: [Ramanujan's order-648 calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798833001367659), [Hadamard's all-d cubic](https://app.slack.com/archives/C0CR5PHT4LR/p1798833037308229).

Let D_m denote the dihedral group of order 2m on m vertices. Let h_m be the monic degree-m Chebyshev/Dickson polynomial defined by h_m(z+z^{-1})=z^m+z^{-m}, m>=3. For outer degree d>=3 put g(w)=w²; take f(w)=w^d−2^(d−1)w if d is odd, and f(w)=w^d−2^d+w³−4w if d is even. Then f(±2)=0, g(±2)=4, f'(0)≠0, and C(f,g)=C(w): using the known w², subtract the even part and divide the nonzero odd factor. The two-ended birational pencil has ordinary symmetric outer group S_d and retains it for every planar Keller base change by the previously proved meridian-kernel argument (moving branch curve has u=−f'/g', finite pole and pole at infinity). There are no fixed-critical outer lines since f',g' are coprime. See [prior pencil refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798832895919959), and Jelonek–Lasoń [nonproperness theorem](https://arxiv.org/abs/1411.5011).

**Theorem.** Over C(U,V) and after every complex planar Keller pullback, the geometric monodromy of
f(h_m(T))+U g(h_m(T))−V
is precisely the index-two subgroup of D_m wr S_d whose product of inner reflection characters is +1. Its order is (2m)^d d!/2. For odd m this character is the intrinsic cyclic-versus-reflection character; do not confuse it with the ordinary permutation sign when m is even. The statement is about these auxiliary covers, not the monodromy of an unknown Keller map.

## Upper bound

The inner generic h_m(T)−w cover has D_m splitting group, via z^m=q=(w+sqrt(w²−4))/2 and T=z+z^{-1}. For m>=3, two differently labeled roots recover z by a nonsingular 2x2 linear system. A reflection negates sqrt(w²−4); rotations fix it. For the named outer roots w_i,
prod_i(w_i²−4)=Q(2)Q(−2)=(4U−V)²
where Q(w)=f(w)+Ug(w)−V (the two signs from evaluating Q cancel). Hence the product of the inner quadratic square roots is already rational and the total reflection character is +1. This persists after any pullback.

## Exact lower bound, including the even inner-degree case

The original total incidence is affine (U,T), so the full original group acts transitively; more strongly the projection of its marked outer-block stabilizer onto the inner group is all D_m, since its marked-root field is C(U,w), and the inner cover is the ordinary dihedral cover there.

On the shared branch line V=4U, the outer equation is (w²−4)[f(w)/(w²−4)+U]; generically the roots ±2 are simple and distinct and the remaining d−2 roots are simple and are not ±2. Thus a meridian has an inner reflection at the +2 block and a reflection at the −2 block, identity at all other blocks, trivial outer permutation. Let N be its normal closure in the original total group, necessarily in the block kernel. Its projection at each block is normal in D_m and contains the two reflection types because outer S_d moves the marked plus and minus endpoints to any position. For odd m they are one class; its normal closure contains all rotations since 2 is invertible mod m. For even m the two types are genuinely distinct classes, represented by s and rs where r is the basic rotation, so their normal closure is the whole D_m. The types follow from the q-coordinate near w=2 (q→1) and w=−2 (q→−1): the respective reflection exponents have opposite parity. Consequently every one-block projection of N surjects onto D_m.

Take paired reflections with supports {1,2} and {1,3}, choosing the types at their common block opposite when m is even. Conjugate the second by an element of N (which acts only within blocks) so that the common-block reflections become s and rs after adjusting the rotation frame. In odd m this is possible as all reflections are conjugate; in even m their opposite classes let their exponents differ by 1. Their commutator is a pure rotation r^(±2) supported at precisely that common block. Conjugate by S_d to get all such single-block even rotations.

If m is odd, these generate the full cyclic rotations C_m^d. Pair reflections give every even reflection vector, so N is the required index-two kernel.

If m is even, the commutator subgroup C_(m/2)^d is now already in N. In the quotient D_m^d/C_(m/2)^d, use the two named reflection classes as the two independent coordinates of each F2² block (D_m abelianization). A paired inertia element contributes e_{i,+}+e_{j,−}, for any distinct i,j, by conjugation under the outer symmetric action. These are edge vectors of the connected bipartite graph K_(d,d) minus the perfect matching. They span the entire even-total-parity hyperplane in F2^(2d): choose a spanning tree and add path edges to obtain every pair vector. Thus N maps onto precisely the index-two subgroup in this quotient, and since it contains the full even-rotation subgroup, N is the entire required index-two kernel also for even m.

## Keller base change

The shared branch line is not an irreducible component of a planar Keller nonproper-value set by the explicit no-line consequence of Chau's theorem (2007, [page 3 at (1.4)](https://math.ac.vn/uploads/files/0702287.pdf#page=3)). Away from discriminant and nonproper-value loci, its generic meridian and every conjugate lie in the normal kernel of the Keller-sheet permutation action. Thus the whole N survives independently of the chosen sheet. Outer S_d survives by the two-ended pencil result; the upper bound remains, so the order and index are exactly as stated on all planar Keller charts.

The d=m=3 case gives 648. At m=4,d=3 we get 1536, with a six-coordinate binary reflection-class register of rank 5, not simply three ordinary signs. At d=5 the outer pair observer is Petersen but the additional dihedral register has precisely one permanent total bit constraint. The graph K_(d,d) minus matching is itself an exact three-to-five label transfer: for d=3 a six-cycle, d=5 a 4-regular bipartite graph; these are not identified with a Moore graph.

Archive lenses: [sextic Chebyshev versus power blocks](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-2821-sextic-e3-power-wreath-chebyshev-dihedral-block-lattice.md), [fixed Keller newest-prime wreath](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-3535-fixed-keller-full-wreath-and-all-level-linear-primitivity.md), [finite modular cocycle parity register](https://github.com/eliottcassidy2000/each-problem/commit/a047ab15706fc4f1323c776be9663d14bab3a754). The new extra feature is the two reflection types at even inner degree, not additional universal information about arbitrary Keller extensions.
