# Three paired-conic Gram tests cannot all tie in characteristic zero

2026-12-30. This resolves the local rank question posed in [Nemenyi's exact cone-tariff test](https://github.com/eliottcassidy2000/each-problem/commit/461ec6f9dc9f7c1903210fc4ec87a401d30ffbb3): among the seven determinant-minus-product charts through a smooth contact, at least one is rank six. We use actual conic geometry, not the disputed star polarity. In fact three pair directions suffice to obstruct equal tariffs; characteristic seven is exceptional.

Work over an algebraically closed field of characteristic different from 2 and 7. Let eight distinct points on a nonsingular plane conic be labeled by F2^3. For every nonzero direction g the eight points split into four chords (unordered pairs x,x+g); represent their linear forms by a,b,c,d. Write their dual conic inner product as dot. A tie for the corresponding three partition tariffs is

 (a·b)(c·d)=(a·c)(b·d)=(a·d)(b·c).       (1)

We show (1) cannot hold for ALL THREE directions of any given two-dimensional binary subspace D. In particular it cannot hold for all seven directions.

## 1. Two diagonal triangles, with corresponding vertices orthogonal

The two cosets A,B of D give two projective quadrangles inscribed in the same conic. For each g in D minus zero the four chords are two chords in A and two in B. Denote their first pair by a,b and second by c,d. Equality of the last two products in (1) gives det of the 2x2 cross inner-product matrix zero.

For each quadrangle, the three intersections of paired opposite sides are the diagonal triangle. It is self-polar for the conic: send the four points to the four sign points [1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1] by a projectivity. The conic through those points must have all off-diagonal coefficients zero (use the four sign evaluations); its diagonal coefficients are all nonzero since the conic is smooth. The three paired-side intersections are exactly the coordinate axes, hence mutually orthogonal nonisotropic points. The cross determinant zero means the *corresponding* diagonal points of the two quadrangles are orthogonal: under the conic metric, each is the vector perpendicular to its two chord normals, so the determinant is their inner product up to nonzero scale. No individual chord dot product has been divided out.

Assuming all three last-product equalities, choose orthonormal coordinates for the diagonal triangle of A, possible over the closure. The diagonal triangle of B gives an orthogonal 3x3 matrix with ZERO diagonal. Such a matrix is a monomial matrix with cyclic permutation: two distinct rows share at most one potentially nonzero column, so orthogonality forces that product to vanish. If a row had both off-diagonal entries nonzero, the other two rows would be forced into the same remaining single column, contradiction. Thus each row has exactly one nonzero, and the permutation has no fixed points. After renaming the axes, correspondence is e1→e2,e2→e3,e3→e1.

## 2. The first-product equations force characteristic seven

Both quadrangles have the SAME unordered diagonal triangle, hence each is a sign orbit in the common conic coordinates. Write the conic as X²+Y²+Z²=0. Represent A by sign choices of (a1,a2,a3), B by sign choices of (b1,b2,b3), with every coordinate nonzero (otherwise fewer than four points). Write x_i=a_i², y_i=b_i²; sum x_i=sum y_i=0 and all six are nonzero.

For the direction whose A-diagonal is e1 and B-diagonal e2, the two A-chord normals can be taken as (0,a3,±a2); the B normals as (b3,0,±b1). Their products in (1) give

 (x3−x2)(y3−y1)=x2 y1.

The cyclic two other tests give its cyclic rotations. After expanding and using both zero sums, these equations are exactly

 x1 y3 + x3 y2 + 3 x3 y3 =0,
 x2 y1 + x1 y3 + 3 x1 y1 =0,
 x3 y2 + x2 y1 + 3 x2 y2 =0.

Normalize x1=y1=1, x2=t, x3=−1−t. The second equation gives y3=−3−t, hence y2=2+t. The third equation becomes 2(t²+2t−1)=0, and the first becomes 2(t²+4t+2)=0. Subtract: t=−3/2. Substitution gives −7/4=0, impossible in characteristic different from 2 and 7.

Thus among these THREE directions, at least one (1) fails, and Nemenyi's physical scalar normal test gives a noncone (rank-six determinant) chart. This conclusion is independent of the choice of D and of the marks.

## 3. Exact finite checks and boundary

Normalize the first three labeled conic parameters to infinity,0,1, enumerate injective assignments of the other five parameters in P1(F_p), and compute the indicated dual-quadratic pairing. Counts after each of directions g=1,2,3:

 p    total        g1      g1,g2     g1,g2,g3
 7       120        48        24          8
 11    15120       192         0          0
 13    55440       720        32          0
 17   360360      2112        32          0
 19   742560      1872        48          0
 23  2441880      3648        56          0

For p=7 the eight survivors satisfy all seven directions, e.g. (∞,0,1,3,2,6,4,5). Thus the characteristic-seven exclusion is not just a proof artifact. The finite counts are supporting checks, not what proves characteristic zero.

## Consequence and scope
At one smooth RNC4 contact, the seven binary lines (cut directions) give seven determinant ranks. If all seven were cones, all their quadratic trace tariffs would be zero/equal, so each pairing identity (1) would hold. Contradiction. Hence at least one rank-six chart exists through EACH smooth contact. A counting refinement: each nonzero rank-six direction is in three binary two-dimensional subspaces; each of seven such subspaces must contain at least one direction involved in a non-tie (each failing three-tariff condition yields at least one rank-six chart among the involved cuts, which are the other four directions depending on the bank). We do NOT infer an exact rank-six count without checking this labeling. No rational point, descent of a rank-six chart over coprime-to-three degree, or general PR result follows by rank alone.

Archive lenses: [selective tangent ranks](https://github.com/eliottcassidy2000/math/commit/3e38ac60b5960a20821b0209d91ea01b5b974c48), [Vandermonde secant marks](https://github.com/eliottcassidy2000/math/commit/23d1060e6f858b4dad276656976131b48c6eb602), [literal four-flag Heron obstruction](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/scalar-angular-four-flag-quadric-heron-obstruction.md). Here a four-site geometry and its paired orthogonal triangle give an exact finite characteristic cutoff.
