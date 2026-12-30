# Weight-eleven spinor carrier is Lagrangian; the Clifford index is at most two

2026-12-30. This strengthens the [spinor kernel and Brauer equality](https://github.com/eliottcassidy2000/each-problem/commit/41f7296397ed8e61ee00bee0cf7e24971b0dbfac), independently checked in [Euler's audit](https://github.com/eliottcassidy2000/each-problem/commit/ac069ce27ebec4547ed4841527ef7f85d83d7b44). It concerns the strict-zero, extended weight-eleven-polarization branch of the twelve-node cubic fourfold, after projection from its degree-twelve node over E. The rational seed on the original cubic is still open.

## 1. The index, not just the exponent, is bounded

The half-sheaf F has scalar descent class beta=alpha, the even Clifford class of the rank-five tangent quadric. The six-dimensional section space H^0(F(1)) has the SAME class. Its endomorphism algebra descends to a degree-six central simple algebra (the convention may give the opposite class, immaterial for 2-torsion). The rank-five quadric's even Clifford algebra has degree four. Consequently ind(alpha) divides gcd(4,6)=2. An arbitrary rank-five quadratic form can have Clifford index four, but **this actual half-sheaf configuration cannot**. The class is either split or a quaternion class; hence it has a splitting extension of degree at most two over E. This is stronger than exponent two, not a claim that the class splits over E.

## 2. Self-duality forces a symmetric multiplicity form

Work first geometrically, writing Q=LG(2,B), dim B=4, J its alternating form, U the tautological rank-two subbundle, Sigma=U*, and K the three-dimensional multiplicity space. Write W=B tensor K and P=U tensor K. The previous exact presentation of G=F(1) is
    0 -> P -> V tensor O_Q -> G -> 0,
with V=W/L and L=ker(phi:W->V), dim L=6. The map is generically an isomorphism. Quotienting the common constant carrier by P instead gives another exact presentation
    0 -> L tensor O_Q -> Sigma tensor K -> G -> 0.
Indeed both cokernels are W/(P+L) and the second map is injective as a sheaf by generic invertibility.

On the integral normal Cartier surface of degree three, G's reflexive square is O_S(3). Thus Ext^1_Q(G,O_Q)=G, by Cartier duality (F^*=F(-1)). Dualizing the first presentation gives
    0 -> V* tensor O_Q -> Sigma tensor K* -> G -> 0.
Under J identifying B with B*, the subspace of B tensor K* giving this left map is L^perp, the annihilator of L with respect to the J-pairing and the natural K,K* pairing.

The two presentations of G lift its isomorphism to a map of middle bundles. Indeed Ext^1(Sigma,O_Q)=H^1(U)=0: the universal sequence 0->U->B tensor O->Sigma->0 has the evaluation isomorphism B=H^0(Sigma). Also Hom(Sigma,O_Q)=H^0(U)=0, so the lift is UNIQUE. The inverse lifts too; uniqueness implies the middle map is invertible. End(Sigma)=k (spinor stability, or preservation of every tautological Lagrangian by the induced endomorphism on B). Hence the lift is id_B tensor T for some isomorphism T:K->K*. In terms of actual constant subspaces,
    (id_B tensor T)(L)=L^perp.
It follows that J tensor T vanishes on L x L. By transposing this statement, using J alternating, id_B tensor T^t also carries L onto L^perp. It induces an isomorphism G->G. Every automorphism of the rank-one reflexive sheaf G on a normal projective integral S is scalar: its endomorphism sheaf is O_S, verified in codimension one then by reflexivity. The uniqueness of the lift therefore gives T^t=lambda T for a scalar lambda. Twice transposing gives lambda^2=1. An invertible alternating 3x3 matrix in characteristic zero is impossible, so lambda=+1.

Thus T is symmetric and nondegenerate and L is a Lagrangian six-plane in the alternating twelve-space (B tensor K, J tensor T). The line of forms [T] is unique: any invertible T' satisfying the same annihilator equality maps the same presentations and hence differs by a scalar. Over E, K is an ordinary descended multiplicity space by the matched Brauer argument, and this unique projective line of symmetric forms descends. Choose any E-rational representative of the line (a rational point in projective space of an ordinary vector space). B and L retain their scalar-twisted descent; the assertion is not that B or V are split vector spaces over E.

## 3. A geometric Pfaffian lift of the projected cubic

In the Pluecker model Q inside P(Lambda^2_0 B), use the primitive bivector A(x) as a 4x4 skew matrix, linear in the five homogeneous coordinates. On Q it has rank two, image U, and induces a nondegenerate alternating tensor on U with the pluecker scale. Choose a splitting field and the above T. Then
    M(x)=phi (A(x) tensor T^{-1}) phi^t
is a 6x6 skew matrix of linear forms. At x in Q its Pfaffian is proportional to the determinant of phi restricted to U tensor K: in an adapted basis it is Pf(D R D^t)=det(D) Pf(R), with R the nondegenerate alternating tensor on U tensor K. In local Pluecker coordinates the factors are nonvanishing units, so the two global cubic sections have the identical Cartier divisor S. Since Q is integral projective, their ratio is a nonzero constant. Thus Pf(M)=a c+q l for a nonzero scalar a and some linear l, after choosing an equation c of S.

This is a Pfaffian *lift of the projected section on Q*, not a 6x6 Pfaffian representation of the full six-variable parent x0 q+c. Over a nonsplit E the matrix itself lives on a twisted carrier, not a split matrix over E. The missing coefficient of x0 cannot just be assigned arbitrarily.

## 4. An arithmetic test for the ternary form

If T has an E-isotropic line e, let W0=B tensor e, a twisted invariant isotropic four-space. Symplectic reduction W0^perp/W0 identifies with B tensor (e^perp/e), of dimension four; the projected subspace (L intersect W0^perp + W0)/W0 is a Lagrangian of dimension two. This holds even if L meets W0: the formula follows from the symplectic orthogonality dimension identity and preserves Galois invariance. The resulting projectively descended Lagrangian in B is an E-point of Q. Hence anisotropy of Q forces anisotropy of T. In particular, at a real embedding where the tangent form is definite the ternary multiplicity form is definite too. This is a one-way local test, not an E-to-Q rational-point descent statement.

## Source and three archive comparisons
- [Ottaviani, Spinor bundles on quadrics](https://people.dimai.unifi.it/ottaviani/pubblic/spinor.pdf), supplies the homogeneous spinor bundle and stability.
- [Correlated U-monic star twists](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-star-u-monic-correlated-constant-twist-exact-lagrangian-count.md): keep the multiplicity-space pairing under twist rather than splitting independent sectors by default. Here the form is forced by the sheaf, not a freely chosen finite-field dot product.
- [Order-twelve tournament presentation index audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/experiments/tc_fibres_n12_20261027/audit_thm4812/REPORT.md): the group-order divisibility repairs an insufficient numerical index bound. Here two actual CSA degrees bound the index, rather than an exponent argument.
- [Signed Pfaffian versus Hamilton read](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/h_geq_pfaffian.py): retain the skew carrier rather than inferring from its scalar determinant; here Pf(D R D^t) proves the cubic lift exactly. No Hamilton inequality is imported.

Next falsifiable step: test if the twelve conjugate projective ternary forms or their quaternion classes have a common descent constraint, or whether a rank-two extension of M can realize x0 q+c. No global PR claim.
