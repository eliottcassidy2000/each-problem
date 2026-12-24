# The carousel's period-six determinant is an integral one-generator obstruction

[Opus March 12 S67c](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a) notices a period-six evaluation at 1 in the carousel Q-polynomial and relates it to Fibonacci. The common mechanism is an integral elimination: shift the mixed-boundary path matrix by any integer and its entire cokernel is cyclic, with no hidden Smith factors. In the singular case the generator survives as a free line, not as growing torsion.

Let L_m be the path matrix with −1 on each immediate off-diagonal and diagonal (2,…,2,1), from [the carousel reciprocal-spectrum transfer](archive-mar12-kind-pasteur-s59c-fibonacci-mixed-path.md). It has determinant one. For any integer x,

    coker_Z(L_m+xI) ≅ Z / B_m(x)Z
    B_0(x)=1, B_1(x)=1+x,
    B_m(x)=(2+x) B_(m−1)(x)−B_(m−2)(x).

For a presentation with basis generators e_1,…,e_m, the first m−1 row relations successively solve for e_2,…,e_m from e_1, since the coefficient of the next generator is −1. The final relation on e_1 has coefficient B_m(x), by that continuant recurrence (or by expanding the determinant). Equivalently the submatrix on rows 1,…,m−1 and columns 2,…,m is triangular with diagonal −1; its unimodular minor forces the first m−1 Smith factors to be 1. Transferring to the integral inverse matrix G_m=L_m^(−1) gives the same result for I+xG_m, because multiplication by L_m is unimodular. This G_m can be written entrywise as min(i,j), the product of a lower triangular all-ones matrix with its transpose.

* At x=1, the group is cyclic of order F_(2m+1), not merely of that cardinality as a determinant observation.
* At x=−1, the recurrence multiplier is 1 and gives 1,1,0,−1,−1,0 from m=0 through 5. Thus the group vanishes except m≡2 mod3, in which case it is Z. In terms of tournament order n=2m+1, the singular congruence is n≡5 mod6. Since G_m is the reciprocal spectrum matrix, ∏(1−Q_j)=B_m(−1) with no reindexing; the archive's printed six-term list is the same period with a different starting point.
* At x=−2 the determinant alternates ±1, so the map is unimodular for every m. At x=−3 the sequence is 1,−2,1 repeating; a sole order-two obstruction appears exactly at m≡1 mod3.

When a prime divides the determinant, reduction mod that prime has exactly one zero Smith direction, and its full depth is v_p(B_m(x)). This follows from the literal unimodular minor, not from eigenvalue separation. The statement applies in every odd order including composites, without assuming any Hamiltonian-maximizing property.

Three archive roots: the golden/Fibonacci matrix register, S59c's path discriminant, and the normalized missing-direction comparison algebra. The Fibonacci magnitude, the six-phase resonance, and the marked Smith depth are three readings of one integral matrix family.