# Norm-plane obstruction survives split relative cofactors and split conic-crossing banks

30 December 2026. Extends the [signed determinant section](https://github.com/eliottcassidy2000/each-problem/commit/3d78e3ccbc90ad65969f82eec303c64f97349733), [arithmetic frame](https://github.com/eliottcassidy2000/each-problem/commit/4fa29656cd0189e1be0d4d0427f59840e6f86327), and [absolute coefficient classes](https://github.com/eliottcassidy2000/each-problem/commit/805b08a4a77d4bec21985b0a60ad719e1c24457c). This is a *local chart counterexample*, not the actual global transitive 15-node Singer fourfold; the latter imposes additional descent from the quintic field.

Over E=Q take K=Q(zeta_7)^+, the cyclic cubic field where 2 is inert (X³+X²-2X-1 is irreducible mod 2). In equivariant split coordinates set
    U=[[1,1,-10],[-10,1,1],[1,-10,1]],   det U=-968=-8*121.
Let D be the diagonal-comparison map X=Dq, D=[[-10,1,-10],[-10,-10,1],[1,-10,-10]], X_i=z_i². Then det D=-2299=-19*121 and
    q=(1/-2299)[[110,110,-99],[-99,110,110],[110,-99,110]] X.
Set M=U^T Off(q) U, with Off(q) zero diagonal and complementary entries q_i. It has diagonal 2X. The opposite entries B have coefficient matrix
    (1/19)[[99,-91,-91],[-91,99,-91],[-91,-91,99]].
Set g_j=B_j+2z_kz_l, k,l complementary; κ=2/det U=-1/484; c=κ(Σ z_j B_j+2N(z)).
Thus F=N(x)+Tr(xq)+c is the marked dependent chart. All expressions are equivariant for cyclic index permutation and descend to Q. The discriminant identity D_F=κ²∏g_i follows from det M=(det U)² 2N(q). The nine rank-one half-contacts follow from the zero-diagonal cofactor identity ([exact contact formula](https://github.com/eliottcassidy2000/each-problem/commit/b295686ce929edd44d93a7687df7cd3fc4a45544)). Alternatively, direct expansion of each g_j−a_ij q_i gives a rank-one quadratic, with a_ij the ratio of own-coordinate diagonal coefficients.

## Split relative cofactor and crossing guards

The cofactor matrix of U is cyclic with entries 11,11,99, all the same squareclass. Hence all relative 2-by-2 class tests on this matrix split, without any square-root extension. Absolute classes need not split; that is a different condition.

More strongly every g_j,g_k pair crosses in four *rational split-coordinate* points. For j=1,k=2 the difference factors as
    g_1−g_2=(z_1−z_2)[10(z_1+z_2)−2z_3].
On z_1=z_2=1 the two values of z_3 are 4/7 and -2/13.
On z_1=1, z_3=5(1+z_2), the two values of z_2 are -16/17 and -17/16.
The four points are distinct, and the other pairs follow cyclically. Therefore no additional extension of K is needed for these four-point banks. They are not merely split relative squareclasses.

Geometric guard certificate mod43: rows of q are [[16,16,20],[20,16,16],[16,20,16]], rows of B [[12,2,2],[2,12,2],[2,2,12]]. All q determinants nonzero, g determinants 36, pair determinant discriminants 17 (using the cubic [36,342,342,36]). Multiplying each of the three quadrics by the six degree-two monomials gives a degree-four Macaulay matrix of rank 15 for the three g's, and for each of the nine triples (g_j,g_k,q_i). This excludes any common zero in those triples over the algebraic closure. Over Q the already explicit four distinct crossing points also prove g-pair transversality. The q-pair intersections similarly have all nonzero square coordinates because D has no zero entries; they are transverse. Full spark: all entries of U and all its cofactors are nonzero.

## The signed norm-plane is nevertheless insoluble at 2

The signed determinant section has equation N(z)=2/(det U)² N(b(z)), with b the opposite-entry map of U Off(z) U^T. At the inert unramified prime 2 every nonzero norm from K_2 has valuation divisible by 3. The scalar has valuation 1−2*3=−5, not divisible by 3. If z!=0 and b(z)=0 the equation is impossible too. Thus the section has no Q_2-point.

This is not because the ambient F lacks a local point. Write s_1=Tr z, s_2=Σ_{i<j} z_i z_j, s_3=N(z).
    Σ z_j B_j+2N(z)=(99 s_1³−388 s_1 s_2+608 s_3)/19.
Choose an integral unit z with trace zero in K_2 (lift a residue in F_8 outside F_2, then subtract one third its trace). Then c is even integral (v_2(κ)=-2, v_2(608)=5), and q mod2 is a cyclic permutation of z², a nonzero field element. Modulo 2 the equation in x is N(x)+Tr(xq)=0. There are four choices with Tr(xq)=1, all nonzero and hence norm 1. Except x=q^-1 they have nonzero derivative Tr((x^-1+q) δx). Hensel lifts any of those three choices to a smooth local point on F over Q_2.

Hence the exact relative-squareclass guard and even the entire split crossing banks do **not** force the distinguished norm plane to be locally soluble, even at a prime where the ambient chart is soluble. This does not establish all-place solubility for F, does not show a Hasse failure, and does not realize the actual globally transitive degree-15 node action over the original Q before quintic marking. It is an independently descended cyclic local-chart obstruction, moving the next gate beyond those two geometric/squareclass conditions.

## Archive lenses
[Prime-layer phase cuts](https://github.com/eliottcassidy2000/math/commit/9f052ff5326c397f2ad4acab752b682d805f5923) keep the full local layer; [free norm-rosette action](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1006-from-monad-explorer-2026-06-06-monad-explorer-s703-density-q.md) separates equivariance from an actual norm image; [joint cyclotomic image relations](https://github.com/eliottcassidy2000/math/commit/88da33f4e3fc79ff1374736cbf799e5aee211cdb) distinguishes local sign compatibility and the remaining common norm obstruction.
