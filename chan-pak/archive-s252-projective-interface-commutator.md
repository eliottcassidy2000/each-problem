# The marked ordinal-interface algebra has a central order defect

Source: [math Session 252, polynomial gluing and the reassociation pentagon](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session252_fivefold_bridges_20261111/golden/PROOF.md). Rebracketing preserves the interface exactly; exchanging adjacent blocks is a different operation. There is an exact three-coordinate test for when it is invisible.

Divide each transfer by its scalar d=H(C)>0, writing
    U_C = [[1,o_C,j_C],[0,b_C,i_C],[0,0,1]],
where b_C=1+K_C/d. Work over Q(z). For a pair C,D, the only potentially nonzero entries of U_C U_D−U_D U_C are

    (1,2): o_C(b_D−1)−o_D(b_C−1),
    (2,3): (b_C−1)i_D−(b_D−1)i_C,
    (1,3): o_C i_D−o_D i_C.

This follows by multiplying the triangular matrices; the individual j terms cancel. If at least one block has b≠1, the first two zero conditions imply the third (eliminate b−1), so the full matrices commute precisely when the triples (b−1,o,i) are proportional. Every actual nonempty block has b≠1 in Q(z) because its singleton paths give K a positive coefficient. After evaluation at a special z, e.g. 0, b−1 can vanish; then the (1,3) test must be retained independently. This is exactly what a scalar graph or associativity check cannot see.

For a context with preceding matrix P and following matrix Q, an isolated (1,3) difference δE_13 stays δE_13 after composition, since normalized P and Q have first-column and last-row unit diagonals. Thus if a specialized chart kills the first two differences but not the third, no common ordinal flank repairs that mismatch. In the unnormalized transfer the context multiplies the defect by its Hamilton-count product. This identifies a carried central difference without claiming that every algebraic example is realized by a colored tournament or that switching adjacent blocks is a physical symmetry.
