# A rational 15-node norm-trace cubic with bijective but genuinely noncommuting conic grid

2026-12-30. This is a counterexample to a proposed algebraic shortcut: the full 3×3 rank-one mixed contact grid, bijective pairing maps, the norm-product discriminant identity, invertible projected ordinary nodes, and ordinary fifteen-node parent do **not** force simultaneous diagonalizability of the three discriminant conics. It is a split marked-triple example, not transitive, and does not claim the actual rank-six determinant-contact representation or exclude special Singer/Petersen restrictions.

The starting structural results are [the physical rank-one contact grid](https://github.com/eliottcassidy2000/each-problem/commit/00b18b43710b57e2c44ce9d50851bd0f4ee7741b) and [Euclid's actual diagonal concurrent Petersen normal form](https://github.com/eliottcassidy2000/each-problem/commit/bdb21b25caf168345e6c5f0132e2c68cdab1e6d2). The latter is genuinely simultaneously diagonal, but its diagonalization cannot follow from the grid and norm identity alone.

## 1. Explicit rational example

Use base variables (u,v,z), and abbreviate
    A=u²+v², B=u²+2v², C=(7/9)A−(4/9)uv, w=−2z².
Define three p-conics and three q-conics:
    p1=A+w,    p2=B+3w,    p3=(3/5)C+w,
    q1=A+3w,   q2=B/2+w,   q3=C+w.
All six are geometrically nonsingular. Put
    c=−2z[(u²−2uv+3v²)/3+w].
Then the cubic fourfold in six homogeneous coordinates (X1,X2,X3,u,v,z) is
    F=X1 X2 X3 + X1 q1+X2 q2+X3 q3+c.
The norm algebra is the split étale algebra Q³, so there is a rational point already (any marked coordinate vertex), and no rational-solubility obstruction is asserted.

The exact discriminant identity is
    c²+4 q1 q2 q3=(10/3)p1 p2 p3.
Indeed substituting A,B,C,w gives
    (10/3)p1p2p3−4q1q2q3
     =2[(A+w)(B+3w)(C+(5/3)w)−(A+3w)(B+2w)(C+w)]
     =−2w[(u²−2uv+3v²)/3+w]²
     =c².
All coefficients are rational; using w=Z² instead merely gives a complex-normalized equivalent chart.

## 2. The full rank-one grid and exact bijectivity

For i indexing p and j indexing q, the following are the nine rank-one differences; the multiplier bank is
    b = [[1,1,1],
         [1,1/2,1/3],
         [3,1,5/3]].
Specifically,
    q1−p1         = 2 w,
    q2−p1         = −u²/2,
    q3−p1         = −2(u+v)²/9,

    q1−p2         = −v²,
    q2−p2/2       = −w/2,
    q3−p2/3       = (2u−v)²/9,

    q1−3p3        = −2(u−v)²/5,
    q2−p3         = (u+4v)²/30,
    q3−(5/3)p3    = −2w/3.
Every difference is nonzero rank one over Q. For any pair of p_i,p_k, the three ratios b_kj/b_ij are distinct:
    p1,p2 : 1,1/2,1/3
    p1,p3 : 3,1,5/3
    p2,p3 : 3,2,5.
The resulting rank-at-most-two singular pencil members are distinct. Since the determinant of this ternary matrix pencil has degree three and neither end conic is singular, these are its three simple roots. A rank-one or rank-zero matrix would have vanishing adjugate and give a multiple root; hence each root has rank two. The p-pair is transverse: if there were a tangency at a common projective point, the pencil member with vanishing gradient there would have that point as kernel, and differentiating its determinant in the pencil gives zero because the other conic vanishes at that point, contradicting simplicity. Thus the actual pairing maps of the four distinct intersections are bijective in all three p-pairs, not just formal labels.

Nevertheless simultaneous diagonalization is impossible. In the displayed rational basis the matrix of p1 is diag(1,1,−2), and p1⁻¹p2 is diag(1,2,3). The upper 2×2 block of p1⁻¹p3 is [[7/15,−2/15], [−2/15,7/15]], with genuine nonzero off-diagonal. Hence the endomorphisms p1⁻¹p2 and p1⁻¹p3 do not commute. Under any congruence change these endomorphisms transform by simultaneous similarity. If the three conics were diagonal in one basis they would commute there. Thus simultaneous diagonalization is excluded even over the algebraic closure.

## 3. Exactly fifteen ordinary nodes

The three smooth p-conics are pairwise transverse by §2 and have no triple intersection. Indeed p1=p2=0 implies v²=−2w and u²=w. The third conic equation would then give uv=2w. Squaring yields −2w²=4w², forcing w=0 and consequently u=v=z=0, impossible projectively. Their product is a reduced sextic with exactly twelve ordinary nodes.

At every p_i,p_k intersection, no q_j vanishes. Otherwise the corresponding rank-one forms in the two displayed q_j−b_ij p_i and q_j−b_kj p_k equations both vanish there. Their difference is a rank-two pencil member with that intersection point in its kernel. This contradicts transversality, since the two conic gradients would be proportional there. (The rank-two difference has independent rank-one covectors, so their common zero is precisely its kernel.) The discriminant identity now also forces c≠0 at each intersection.

Consider the norm-trace parent. In the affine chart of each base point the three invertible critical x-coordinates are X_j=−c/(2q_j), uniquely. Identity D=0 gives F=0 and the x-gradients vanish; the base derivative dD=2c d_zF gives all other derivatives vanish at a discriminant singularity. The x-Hessian determinant is 2 X1X2X3, nonzero. Eliminating it gives a reduced two-variable local equation c−2√(−q1q2q3), whose discriminant factor differs by a unit. Since the projected point is ordinary, the full affine Hessian is nonsingular. Thus these twelve projected nodes give twelve distinct ordinary parent nodes.

No further outside singular point is possible. Any such singularity projects to a D-singular point: in the invertible case this is the displayed differential identity; if some X_i=0, the equations X_jX_k=−q_i force at least two q's and c to vanish, which also forces D=dD=0. But every one of the twelve D singularities has every q_i nonzero, so only the unique critical parent point exists. On the marked plane u=v=z=0 the restriction is X1X2X3; its only possible parent singularities are the three coordinate vertices. At each of these, the affine Hessian consists of the rank-two product block and the nondegenerate ternary q_i block (no mixed terms from the norm-trace normalization), hence each is ordinary. These give exactly fifteen geometric ordinary isolated nodes. In particular the parent is geometrically integral: distinct hypersurface components in P⁵ intersect in positive dimension, forcing nonisolated singularities, and a repeated factor would also have positive-dimensional singular locus.

## 4. Consequences and remaining guard

This example realizes the full mixed conic grid and the exact discriminant identity with a nontrivial block-offdiagonal member and all three pairing maps bijective. Thus a proof of simultaneous diagonalization in the *actual transitive marked rank-six chart* must use more than those local rank-one relations, even supplemented by ordinary parent nodes and invertible projections. The actual contact representation, the faithful global A5/S5 action, and the common cubic-field identifications (rather than this split algebra) may still rule out this branch. None of those stronger assumptions is inferred for this example, and no obstruction to rational points themselves follows.

All claims in the example are exact rational identities, determinant pencil and Hessian tests; numerical solving is unnecessary. The earlier [constant map common-normal rank gate](https://github.com/eliottcassidy2000/each-problem/commit/cf337d67071d68466518e31040bc13ab4f47979b) remains a separate branch.
