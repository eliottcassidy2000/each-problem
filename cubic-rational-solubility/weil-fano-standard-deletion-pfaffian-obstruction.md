# Fano basis cubic: standard deletion Pfaffian cannot extend by one linear site

2026-12-30. A scoped obstruction to the proposed gluing of all seven ordinary symmetric-determinant charts. Uses the exact deletion identity in https://github.com/eliottcassidy2000/each-problem/commit/ec850c6c697e2a7d7014e18f192771904e7acd7b. It is NOT an obstruction to every possible Pfaffian representation or to rational points.

Let G be the seven-variable Fano-matroid basis polynomial (sum of its 28 non-Fano triple monomials), over a characteristic-zero splitting field. Delete a fixed site x. Pair the other six coordinates by the three Fano lines through that site, and write s_i=a_i+b_i,d_i=a_i-b_i for i=1,2,3. Exactly the pairs from different matched pairs belong to bases containing x. Thus

 G = G_0 + x Q,
 Q=s_1s_2+s_1s_3+s_2s_3.

The peer's checked deletion formula gives 4G_0=det M where M is symmetric with diagonals (s_2+s_3,s_1+s_3,s_1+s_2) and off-diagonals (d_3,d_2,d_1), up to one sign change. These are six independent linear coordinates. In particular the standard 6x6 skew representation of 4G_0 is the block form

 A_0 = [0 M; -M^t 0],

with an overall sign convention for its Pfaffian.

Suppose a linear 6x6 skew pencil A=A_0+x A_1 extended that representation to 4G (up to the corresponding constant nonzero scalar), for some constant skew matrix A_1. More generally allow a constant congruence and a nonzero normalization on the section x=0; these can first be removed. The first derivative of the Pfaffian at x=0 depends ONLY on the off-diagonal 3x3 block N of A_1. Indeed, a perfect matching containing exactly one x-differentiated edge in one diagonal block must also contain a second intrablock edge in the other block, but all its entries at x=0 vanish. The derivative from the off-block is the ordinary determinant derivative

 d Pf(A)/dx at x=0 = +/- tr(adj(M) N).

So necessary is that Q lie in the linear span of the six independent cofactors of M. It does not. Only the diagonal cofactors contain the three monomials d_i^2, each in precisely one diagonal cofactor with coefficient -1. Since Q contains none, the coefficients of all three diagonal cofactors must vanish. Only one off-diagonal cofactor contains each of d_i d_j, with coefficient +/-1; Q contains none, so the three off-diagonal cofactor coefficients vanish as well. The remaining linear combination is zero but Q is nonzero. This is a first-order obstruction and cannot be remedied by second-order diagonal-block terms.

**Result:** no 6x6 linear Pfaffian representation of the full seven-variable universal Fano cubic can restrict, even after constant congruence and normalization, to the standard block-determinant representation at any of its seven coordinate deletion hyperplanes. The statement is geometric over an algebraic closure and hence not a Galois descent issue. Any successful global Pfaffian approach must use genuinely different deletion representations, or represent the actual weighted hyperplane section directly without extending to the parent.

The latter route remains attractive: if a cubic in six variables has an explicitly split 6x6 linear skew Pfaffian form, choose any nonzero vector v and solve A(y)v=0. This gives at most five independent linear equations in six y-coordinates, hence a nonzero y with singular A and Pfaffian zero, all by bounded linear arithmetic. A split Pfaffian form after a genuine quadratic tower also suffices by successive cubic secants. No such representation is asserted here.
