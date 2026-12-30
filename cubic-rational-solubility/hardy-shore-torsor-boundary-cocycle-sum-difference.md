# Two smooth shore torsors: sum-character and difference-character boundary cocycles

30 December 2026. Builds on [Lagrange's matching-change chord law](https://github.com/eliottcassidy2000/each-problem/commit/3b6292381b1af78fafc1b7328e68fafb076d4934) and [Nemenyi's differential descent](https://github.com/eliottcassidy2000/each-problem/commit/3b0c467c04481d005106a37f1d40bfb810decc12). The setting is the guarded smooth, equal-root common shore-plane curves C and C' of the rank-five chart. No assertion that a chosen partition descends to Q, or that either genus-one torsor has a base-field point.

## 1. The diagonal shift is an actual pair of boundary differences

Over a separable closure take origin B_11 on C. Write
x=B_22−B_11, y=B_33−B_11,
d=B_33−B_12=B_11−B_23=B_22−B_31,
e=B_33−B_21=B_11−B_32=B_22−B_13.

These equalities are the named three-cycle chord relations from the cited proof. Consequently the nine coordinates in the Jacobian are exactly
```
[0,   y−d, x−e]
[y−e, x,   −d ]
[x−d, −e,  y  ].
```
Every row and column sums to x+y−d−e (the hyperplane divisor relative to the origin).

Identify the target Jacobian via the identity-matching isomorphism f0, but keep its points rather than just its differential. For i≠j the boundary rule gives f0^(-1)(B'_ij)=B_ij (target indices first column, then row, identified numerically for this matching). Let D=f0^*H'−H in Pic^0(C). Comparing a row hyperplane divisor on either side shows f0^(-1)(B'_ii)=B_ii+D for each i. Now use matching pi=(123). The off-matching rule at B_11 gives image B'_23, whose pullback is B_23, so f0^(-1)f_pi translates by −d (its linear part is +1). The same rule at B_13 gives B'_22, whose pullback is B_22+D. Comparing translation by −d proves

D=−d−e.

This is a marked point identity. It does not assume d,e are torsion.

## 2. Explicit cocycles over the field fixing both permutation signs

Pass, if necessary, to the finite extension fixing both shore signs (degree at most four); the two Jacobians then have the common descended group identification. In the independent cyclic case the Galois label group is G=C3_R×C3_C, with R cycling row indices and C cycling columns. Other even-action subgroups simply restrict the following formulas. For any automorphism the action on differences is independent of the origin.

On the four named differences its action is:
```
        x       y        d       e
R      −y      x−y      −e      d−e
C      −y      x−y      e−d      −d
```
These follow immediately from the boundary grid; for example R(x)=B_32−B_21=−y, R(d)=B_13−B_22=−e.

Use the convention c(g)=g(P0)−P0 for a chosen geometric origin on a genus-one torsor. For C take P0=B_11. Its cocycle on the generators is

c(R)=y−e,   c(C)=y−d.

For C' take B'_11 and identify its Jacobian via f0. The row action now permutes the second boundary subscript and the column action the first. The shift D computed above gives

c'(R)=B_12−B_11−D=y+e,
c'(C)=B_21−B_11−D=y+d.

Thus *the two torsors differ only in the sign of one explicitly named cocycle*. Define c_+ by (R,C)↦(y,y), and c_- by (R,C)↦(−e,−d). Then in H^1(K,J) over the sign-fixed field,

[C]=[c_+]+[c_-],    [C']=[c_+]−[c_-].

The plus cocycle factors through the sum-character cubic quotient (R and C act the same way); the minus cocycle factors through the relative-matching cubic quotient (R and C act inversely). Both are genuine cocycles: each generator's three-term norm is zero and the commutator condition follows from the displayed action. They are inflated from the corresponding degree-three fields, not two arbitrary independent twists.

## 3. The formal boundary lattice detects an obstruction to a universal integral-combination proof

For the free formal lattice M=Z{x,y,d,e} with the above action there are two invariant rank-two summands. In each, the residual C3 generator acts by the matrix with columns (0,−1),(1,−1); its norm is zero and determinant of (g−1) is 3. The kernel of the character acts trivially, and Hom(C3,M)=0 because M is torsion-free. Inflation–restriction therefore gives

H^1(G,M) = (Z/3)⊕(Z/3).

The two displayed component cocycles are generators (y and −e respectively modulo the image of g−1). Hence the formal classes of C and C' are (1,1) and (1,−1), after fixing these generators. Neither is formally zero. There is no Galois-equivariant universal integral combination of the nine boundary points and their hyperplane class that removes these two free-lattice obstructions.

But the map M→J(overline K) can have relations, divisibility or additional coboundaries in the actual arithmetic Jacobian. Its induced cohomology map need not be injective. Accordingly the preceding result is NOT a nonsolubility criterion, and gives neither actual period-three proof for a specific curve nor a rational seed. It specifies precisely which two cubic cocycle classes would need to vanish or be related by actual arithmetic. For smaller Galois groups one restricts the formulas instead of claiming the full two-dimensional cohomology.

## Exact symbolic controls

A free integer basis x,y,d,e represents all nine boundary differences. Verified the 18 generator actions, all 12 source/target row and column divisor sums, and all 162 cocycle identities for ordered pairs of the nine elements of G for both curves (192 exact vector checks total). The general identities follow by the named boundary image and standard torsor action, not from a finite curve census. In particular, no torsion order of d or e was assumed.

Three archive lenses: [separate Lucas/Mersenne return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [Vandermonde secant margins](https://github.com/eliottcassidy2000/math/commit/23d1060e6f858b4dad276656976131b48c6eb602), [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c). The two independent cubic-character registers are the precise version of the two-shore analogy.

Scope: smooth guarded shore-plane torsors, both parity characters fixed, full independent cyclic case for the formal H^1 claim. Actual arithmetic descent, general ambient cubic solubility, and IΣ1 uniformity remain open.
