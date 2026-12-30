# Complete symmetric 3×3 determinant-triangle rank classification

2026-12-30. Resolves the dependent-kernel and mixed-rank gaps in [Hadamard's symmetric determinant triangle](https://app.slack.com/archives/C0CR5PHT4LR/p1798641636878269). This is an algebraic matrix theorem, not arithmetic rational-point descent.

Let M(x,y,z)=xM1+yM2+zM3 be a symmetric 3×3 linear matrix pencil over an algebraically closed field of characteristic ≠2, with det M=κ xyz, κ≠0. Then precisely two congruence types occur, up to rescalings of coordinates:
- diagonal, with three rank-one vertex matrices;
- zero-diagonal, with one off-diagonal variable per pair and all three vertex matrices rank two.
There is no mixed vertex-rank pattern and no dependent kernel triple in the rank-two case.

Each vertex matrix is singular and nonzero (otherwise determinant would be independent of its variable), so its rank is 1 or 2.

**Rank-one case.** Suppose M1 has rank one. By congruence write M1=diag(1,0,0). Expanding in x, the determinant of the lower 2×2 block yB2+zB3 is κ yz. Thus B2,B3 each have rank at most one; neither is zero because the mixed coefficient is nonzero. Their rank-one directions are independent, so a lower-block congruence puts B2=diag(1,0), B3=diag(0,1). The other entries are
    M2=[[a,p,q],[p,1,0],[q,0,0]],
    M3=[[b,r,s],[r,0,0],[s,0,1]].
The singularity of M2 and M3 gives q=r=0. The polynomial det(yM2+zM3) is identically zero since x=0. Its Schur complement gives yz[(a−p²)y+(b−s²)z]=0. Thus a=p²,b=s² and both M2,M3 have rank one. Their three rank-one directions are independent by nonzero generic determinant. Taking these directions as coordinates makes the pencil diagonal.

**Rank-two case.** Let vi span ker Mi. At each determinant triangle vertex, all first derivatives of det vanish. Since adj(Mi) is a nonzero scalar multiple of vi viᵀ, differentiation gives viᵀ Mj vi=0 for every i,j. The kernel lines must be distinct: if v1=v2, choose it as first basis vector. First rows and columns of M1,M2 vanish; M3 has first diagonal entry zero by the derivative identity. Every nonzero determinant term then uses two z-factors, so z² divides det M, contradiction. If three distinct kernel lines were collinear, their two-dimensional span W would meet every quadratic form Mi in three distinct projective zeros. A binary quadratic with three distinct zeros vanishes identically, hence all Mi vanish on W×W by polarization. In a basis with W first, every M has a zero top-left 2×2 block and rank≤2, another contradiction. Thus the vi form a basis. All Mi have zero diagonal in that basis by the derivative identity. Mi has i-th row/column zero by its kernel, so just the complementary off-diagonal pair can be nonzero. Its rank is two, so that entry is nonzero. This gives the zero-diagonal pencil, whose determinant is twice the product of its three entries. QED.

**Descent content.** Rank type and the set of three vertex kernel lines (rank-two type), or rank-one image directions in the dual space (rank-one type), are intrinsic and commute with field automorphisms preserving the pencil and determinant triangle. In the transitive cubic-field case this gives a Galois-matched frame over the splitting field, not necessarily an E-rational diagonal basis. This closes the purely geometric classification in the squared-coordinate determinant sector; it does not prove that the corresponding physical conic chart produces an E-point or that every remaining chart lies in that sector.
