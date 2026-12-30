# Two F5-defined splitting conics complete the Artin-one lattice at every odd prime

2026-12-30. Finite reduction theorem extending [the full F25 degree-two census](https://github.com/eliottcassidy2000/each-problem/commit/253da34c28e0c21ff799702fdaafe7d27801375d) and [the independently computed A4(-2) splitting-line lattice](https://github.com/eliottcassidy2000/each-problem/commit/860eb7be3653a69d458338c0f72f25e03b4d2e8a). On the native six-line quotient over F25, use the same encoding u²=2 and W²=XYZ prod G_i.

**Theorem.** H, the fifteen exceptional curves, four splitting-line differences spanning A4(-2), and the two named conic differences below generate a full rank-22 sublattice with determinant −2^24·25. Its orthogonal decomposition is

    <2> ⊕ <-2>^15 ⊕ A4(-2) ⊕ [[-16,4],[4,-6]].

Using the independently established Artin invariant 1 (disc NS=−25), the index is 2^12. Thus these 22 explicit classes generate the entire NS after inverting 2, in particular at 3 and at 5. This identifies the two missing rational directions of the splitting-line bank, and is NOT a claim any of these new classes lift to characteristic zero.

## Actual conics and sheet polynomials

Use F5 coefficients:
    C0: X²+Y²+Z²+3XY+3XZ+3YZ=0;
    C1: X²+Z²+3XY+3XZ+3YZ=0.

Both have nonzero conic determinant. In affine t on their parametrizing P1, choose
    Z0(t)=(1+4t+4t², 4t², 1);
    Z1(t)=(1+4t+3t², 4t², 1+4t²).
For each, take W(t)=u(t−t^5) (homogenized to degree6), with either overall sign. Direct multiplication of the six native branch factors on each Z_i equals W(t)^2. This checks the actual physical square root rather than an arbitrary twist.

C0 is the unique node-free, all-six-tangent smooth conic among the 148. C1 meets five branch nodes, transversely to both incident branch lines; in the a+5b encoding they are
    (0,1,0) [0,2],
    (0,1,2) [0,4],
    (1,3,0) [2,5],
    (1,3,3) [3,4],
    (1,1,2) [3,5],
with branch labels 0,1,2=X,Y,Z, 3,4,5=G0,G1,G2.

Let A_i=C_i^+−C_i^- be the difference of strict transforms. The two lifts are smooth rational curves and have square −2. Their sum is 2H−sum of their h_i crossed exceptional classes, with h0=0,h1=5. Hence A_i²=2h_i−16, giving −16 and −6. These differences are orthogonal to H and every exceptional divisor.

## Orthogonality to the line bank

The four independently shown line-difference generators are the two marked Q0,Q1 plus Y−2Z and X+Y+Z (overall signs are immaterial to zero pairings). For both C_i^+, the signed sheet intersection vector with these actual lines is exactly

    (0,0,0,0).

This was checked by the finite exact routine in the preceding output: use the displayed Z_i,W; restrict each line to Z_i (degree≤2), find roots in F625 including infinity, compare the literal chosen square root of the line cover against W_i at those roots. At a common branch node, simple meetings contribute zero after resolution; if tangent, the first derivatives select the coincident sheet and the residual intersection multiplicity is one. For Q lifts the line square root is ±3XYZ; for the two new lines, generate the cubic root polynomial as the product of the three node linear factors with the leading coefficient square-root scale. Use any two basis points on the line and the dual linear coordinates to evaluate this polynomial in ambient coordinates. Since the computed signed vectors are zero, changing the signs of any individual line generators does not affect the assertion.

Symmetry of the deck interchange gives A_i·(L^+−L^-)=2 C_i^+·(L^+−L^-)=0. Consequently both conic differences are orthogonal to the entire line A4 rational space. The check covers literal sheet signs, not merely the mod3 congruence.

## Mutual pairing without quartic elimination

Subtracting the two conic equations gives Y². On Y=0 the common polynomial is X²+3XZ+Z²=(X−Z)² mod5. Thus their plane intersection is concentrated at P=(1,0,1), with length four. It is a smooth branch point (only the line Y vanishes). Both parametrizations map t=0 to P, and at t=0 the normalized affine X coordinate has derivative 4 and W has derivative u≠0, for the same sheet signs. Hence C0^+ and C1^- have different tangent directions in smooth cover coordinates (X,W) and meet with multiplicity one. On the other hand C0^+·(C1^++C1^-)=C0^+·(2H−sum five E)=4 because C0 avoids all nodes. Therefore C0^+·C1^+=3 and C0^+·C1^-=1.
Deck symmetry yields A0·A1=2(3−1)=4.

The rank-two Gram determinant is 96−16=80>0, proving independence in the negative definite complement. H and the fifteen mutually disjoint exceptional classes contribute determinant −2^16; A4(-2) contributes 80. Hence the full independent 22-class lattice has determinant −2^16·80²=−2^24·25. Comparison with [the Artin-one reduction proof](https://github.com/eliottcassidy2000/each-problem/commit/eff7019e2755e338530dba233cba593389d8286a) gives the exact power-of-two index. In particular there is no hidden odd-prime index left in this explicit lattice model.

Three distinct precedents: [relative lattice transport](https://github.com/eliottcassidy2000/math/commit/f0a6c1ce0a0305f827f04925242c1c53ed90497a) suggests removing the previously known projection; [marked Newton precision](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) motivates first derivative matching on a shared tangent; [even-node code](https://github.com/eliottcassidy2000/math/commit/8eec897260a294bcaed1b545298ce1e42f9f5465) keeps the actual exceptional marks. The peer A4 result was essential to reach rank22 with only two additional conics. The 61 Frobenius lifting obstruction still operates on the reduction's old A2 sector; this purely finite-field saturation does not determine which new classes lift or solve a specialized cubic.
