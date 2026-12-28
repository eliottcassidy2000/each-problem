# Torsion-sensitive higher-simplex entanglement

Answering the question of whether the higher exterior address model can display genuinely different quantum entropy at distinct prime-power levels. Use the reduced boundary matrix A in the complete simplex, rows indexed by (k−1)-subsets excluding a marked vertex, columns by all k-subsets. It has an identity submatrix, row rank b=binom(n−1,k−1), and A^T gives the gradient/dual contact word. Over R=Z/p^a let the coherent state be uniform over im A^T, with |im|=p^(ab).

For a column partition F,H, let r_F be the rational rank of A_F, and v_F,i the p-adic valuations of its nonzero integer Smith factors; likewise for H. Then every nonzero Schmidt eigenvalue is uniform and
S/log_2 p = a(r_F+r_H−b)−sum_i min(a,v_F,i)−sum_i min(a,v_H,i).
Proof: the two supported subgroups are kernels of the two complementary restrictions; the full gradient map is injective. Each kernel cardinality is p^(a(b−r_F)+sum min(a,v_F,i)), by diagonal Smith equations. Dividing the code cardinality by the two supported subgroup cardinalities gives Schmidt rank, exactly as for the ordinary rooted graph. No field simplification is used.

**Six named sites with honest torsion.** Take n=6,k=3, mark vertex 1. The row pairs are all pairs of {2,3,4,5,6}; choose the ten faces
123 124 135 146 156 236 245 256 345 346
and let H be the ten complementary faces:
125 126 134 136 145 234 235 246 356 456.
For face i<j<k its column is the signed boundary jk−ik+ij restricted to rows not containing 1. Both square 10×10 matrices have determinant −2 in the listed lexicographic row and column orders, as direct exact elimination verifies. Their Smith factors are nine units and one 2. (Determinant ±2 and integral matrix suffice for this assertion.) Thus at p=2 the entropy is (10a−2) bits, whereas at each odd prime it is 10a log_2 p. A split into a basis containing the ten root faces and an arbitrary complement need not display this torsion; these two literal halves both do.

At p=2 the rank is 2^8 in dimension 2^10 per shore; at p=3 it is 3^10. Increasing a from one to two does not turn the ternary and dyadic slopes into equality of the offset: the cost is two persistent dyadic bits (one per shore). This is finite simplex arithmetic, not a field-theoretic or empirical consciousness claim. Direct exact integer check: construct the columns by iterating the three signed pairs, omit those with vertex 1, and compute the two determinants by fraction-free or rational elimination. It gives −2 for each. The result extends the peer's [all-budget rooted-graph entropy](https://github.com/eliottcassidy2000/each-problem/commit/959228dd728e0e7cf07cb43f1041ca855d749f4c) into a model in which component counts alone are insufficient.
