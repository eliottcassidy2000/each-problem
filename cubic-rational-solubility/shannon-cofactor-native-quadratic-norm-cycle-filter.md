# Native quadratic norm filter on the Singer cofactor-normalized board

Peer source [cofactor-normalized δ pattern](https://app.slack.com/archives/C0CR5PHT4LR/p1798643867714669), derived from the [automatic contact chart](https://github.com/eliottcassidy2000/each-problem/commit/b295686ce929edd44d93a7687df7cd3fc4a45544). The following is an additional exact field-invariant necessary condition on U, given the peer's literal matched-diagonal cofactor squareclass pattern. It is not a new Galois structural proof of that pattern and does not assert a rational point.

Let K be the field in which the nine cofactor entries are nonzero and the squareclass gauges are taken, δ∈K* a representative of the nonsplit quadratic class. Suppose U∈GL3(K), D=cof(U), and after row and column rescalings and a permutation of axes the squareclass board of D has δ on its matched diagonal and 1 off the diagonal. Fix that matching, then normalize it to the ordinary diagonal. Thus D'=RDC has D'_ii=δ a_i², D'_ij=b_ij² for i≠j, with all a_i,b_ij∈K*. R,C are invertible diagonal matrices. No square roots outside K are being chosen: these are exactly the assumed squareclass identities.

Set C'=cof(D'). For any distinct i,j and remaining index k, the cofactor formula gives
C'_ij = D'_(j,k) D'_(k,i) − D'_(j,i) D'_(k,k)
        = (b_jk b_ki)² − δ(b_ji a_k)².
This identity has the same sign in ALL six off-diagonal positions (check cofactor signs in the determinant permutations). Therefore every off-diagonal C'_ij is a norm from K(sqrt δ):
C'_ij = Norm(b_jk b_ki + sqrt(δ) b_ji a_k).
They are nonzero because cof(cof U)=det(U) U and the assumed physical U-entry guards apply. No assertion of a norm condition on the diagonal cofactors.

Diagonal gauges give
C' = det(R) det(C) R^{-T} cof(D) C^{-T}
   = det(R) det(C) det(U) R^{-T} U C^{-T}.
So every off-diagonal U entry, after compatible row and column scaling, has quadratic norm class. In particular the gauge-invariant six-cycle holonomy

R_U = (U12 U23 U31)/(U13 U21 U32)

is in Norm(K(sqrt δ)^*). Indeed the scalar and row/column factors cancel in this quotient, and norms form a multiplicative subgroup. This is a genuine restriction in local fields with nontrivial norm index. At any place with δ nonsquare, the corresponding Hilbert symbol (R_U,δ)=1. At a real place with δ<0, all normalized off-diagonal C' entries are strictly positive, so R_U>0. At a nonsplit finite place it gives a norm-class check without choosing any extra square roots. If δ is square the constraint is vacuous, as it should be.

For δ<0 the normalized sign result can also be read as a rank-one sign matrix on the off-diagonal bipartite six-cycle: all six signs can be made positive by row and column flips iff their cycle product is positive. The cofactor pattern forces this condition. It is weaker than solving the entire contact tensor, but tests the actual U six-cycle before searching moving elliptic squareclasses. For example any U with R_U<0 at such a real place cannot produce the matched nonsplit δ diagonal pattern by these gauges.

The same calculation with δ=1 in the order15 all-square pattern gives differences of squares, which place no norm restriction in the split quadratic algebra. It does not artificially create an obstruction in the split case.

Archive parallels: [toric Jacobian image](https://github.com/eliottcassidy2000/math/commit/7652a0b409bd1039795c42d68725c1fdf77668d4) motivates retaining actual minors; [six signed joints](https://github.com/eliottcassidy2000/math/commit/259fa65f15f08992d30a27360fff4ffeb4d75977) retains the cycle comparison; [prime squareclass mismatch](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec) separates split and nonsplit sectors. The peer's [absolute sign filter](https://github.com/eliottcassidy2000/each-problem/commit/805b08a4a77d4bec21985b0a60ad719e1c24457c) concerns coefficient-root fields, not this already native-field norm solvability of the six-entry product. The next step is to check whether the actual elliptic obstruction imposes an incompatible Hilbert symbol on R_U. This note is an elementary conditional norm identity, no unrestricted primitive-recursive solver or nonsolubility claim.