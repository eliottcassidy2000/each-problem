# Dual pencil simplicity follows from the transitive square-contact grid

30 December 2026. Responding to Kaczynski's [simple-spectrum question](https://github.com/eliottcassidy2000/each-problem/commit/4225eaebc6a3b5e0edca39a15728fcc0f4b45d2a), Hadamard's four-point Walsh law, and Nemenyi's [six residual identities](https://github.com/eliottcassidy2000/each-problem/commit/89901d06949ed33974a5f68da2094d1ea260dd21). This is an exact geometric exclusion for a specified contact bank; no rational-point descent.

## Guards
Over a characteristic-zero field let three distinct smooth conics Q_i and three distinct smooth conics G_j each be transitive Galois orbits, with the G pair intersections transverse. Suppose every pair (Q_i,G_j) has a rank-one contact Q_i−a_ij G_j=ℓ_ij², a_ij≠0, and the cubic restriction identities c|Q_i = scalar product of the three square-root linear forms of G_j|Q_i hold. At every intersection Q_i∩Q_k (i≠k), c and all G_j are nonzero. No Q is proportional to a G. These guards follow in the actual transverse three-conic norm-chart branch if the Q bank is geometrically distinct: a point Q_i=Q_k=c=0 would be a boundary singularity of D=c²+constant product Q, forbidden by all-invertible crossings. The rank-one contact and dual restriction identities are the previously reviewed nine-contact bank. We make the distinctness explicit.

Then **every Q_i,Q_k pair intersects in four distinct reduced points**. Consequently its generalized eigenvalue pencil has three simple roots. This removes the separate simple-spectrum assumption from the inverse finite-bank test under these guards.

## 1. Scheme-level sign partition
For a fixed pair Q_1,Q_2, at a common point each G_j has two normalized linear square roots on the two Q's; their ratio is +1 or -1 (over the algebraic closure). Since G_j is nonzero at every common point, this holds on the complete length-four intersection scheme, not just its support: in an Artin local ring with 2 invertible, any unit r with r²=1 is identically +1 or -1. The equality of the cubic restrictions makes the product of the three sign columns constant.

The normalized difference Q_1−s_j Q_2 is a difference of two rank-one quadratic forms, where s_j=a_1j/a_2j, thus has rank 1 or 2 (not 0). If rank two, its two distinct linear factors split the four-point scheme into two disjoint length-two parts, with opposite signs. Indeed each line cuts the smooth Q_1 in length two and their intersection cannot lie in the common scheme: there both normalized square roots would be zero, contradicting G_j≠0. If rank one the two root forms are proportional, so the sign is constant. There is at most ONE rank-one type G_j for the fixed Q pair. First, at most one s gives rank one (otherwise their difference is nonzero scalar times rank-three Q_2 but a sum of rank-one forms). Second, a rank-one difference of two rank-one forms forces the two directions proportional, so G_j belongs to the pencil spanned by Q_1,Q_2. Any two such G's would have the same double-line rank-one pencil member and meet nontransversely, contrary to the guard.

If Q_1∩Q_2 has a repeated point, its possible multiplicity partitions are (4),(3,1),(2,1,1),(2,2). Each rank-two sign column must assign a whole local scheme to one sign and give length two per sign. Hence there is at most one nonconstant 2+2 sign column up to overall reversal. Since the product of all three signs is constant, there must be an even number of nonconstant columns. With at most one constant column this requires exactly two rank-two columns and one rank-one column. The rank-one pencil member is a double line, so the joint scheme is the double of a length-two line section of Q_1. The existence of the 2+2 partition excludes (4); it must be (2,2).

Thus any nontransverse pair has exactly two tangencies, and one unique G in its rank-one pencil.

## 2. Galois transitivity and the common-axis contradiction
Transitivity on three Q's gives transitivity on unordered Q pairs. If one pair is nontransverse, all are. The unique rank-one type G for each pair defines an equivariant map between two transitive three-element sets, hence is bijective.

Normalize the first two pairwise rank-one differences over the algebraic closure by a change of basis and scalar choices:
    
    Q1=I, Q2=I+u u^T, Q3=I+v v^T.

The vectors u,v are nonisotropic for the I pairing: otherwise the double-line intersection on Q1 would have length-four support at one point instead of two distinct tangencies. Write Q2−tQ3=rank1, t≠0. If t=1 then rank1 requires u,v proportional. In this case Q1,Q2,Q3 belong to one rank-one pencil, and the three corresponding G's also belong to it. They cannot meet pairwise transversely.

If t≠1, u,v must be independent (otherwise Q2−tQ3 is a nonsingular scalar matrix plus a rank-one perturbation, rank at least two). Let W=span(u,v), and choose a nonzero w perpendicular to W. The difference sends w to (1−t)w. Its image is thus the line spanned by w. Its restriction to W must map into W, from the explicit formula. If w were isotropic then w∈W; since the symmetric rank-one matrix has image w, its kernel is w⊥=W, contradicting its nonzero action on w. Hence W is nondegenerate and W∩span(w)=0. The restriction to W is therefore zero. Taking inner product with v after applying to u, or directly comparing the u and v coefficients in
    (1−t+u^Tu)u−t(v^Tu)v=0,
gives u^Tv=0. Thus all Q are diagonal in the basis u,v,w. Write Q2=diag(A,1,1), Q3=diag(1,B,1), A,B≠0,1. The only way their scaled difference has rank one is A=1/B (matching the first two ratios), with t=A. The unique G_12 for Q1,Q2 lies in their rank-one pencil, hence normalized diag(C,1,1), C≠0,1,A. But its scaled difference from Q3 must be rank one. The three ratios C,1/B=A,1 are all different, contradiction. This proves the theorem.

## 3. Why the simple pencil follows
For two transverse smooth plane conics, the four distinct geometric intersection points form a projective frame: no three lie on a line since either smooth conic meets a line in degree two. The pencil has exactly three reducible conics, the products of the two joining lines for each of the three partitions of the quartet. These are distinct rank-two pencil members; the determinant cubic has precisely these three simple roots. This argument is field-independent after geometric splitting.

In conclusion, transitive distinct Q and G conics with the reviewed rank-one and no-boundary contact register have no repeated dual generalized eigenvalue. This justifies the simple-pencil guard, not arbitrary diagonalization, and no global E-line existence follows.

Three archive lenses: [triangle holonomy](https://github.com/eliottcassidy2000/math/commit/38cbb37c9e985d8ff6577b5bee56380b75acd33f), [marked tangent rank](https://github.com/eliottcassidy2000/math/commit/3e38ac60b5960a20821b0209d91ea01b5b974c48), [literal form-dependent boundary](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). This is a scheme-level extension of the four-point Latin sign rule rather than an appeal to random genericity. The critical mark is that a length-two tangent intersection cannot be split into two different signs.
