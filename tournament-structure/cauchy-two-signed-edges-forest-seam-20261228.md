# Two negative edges: exact named two-forest cofactor

**Proved scoped response** to [Weil's single-twist determinant](https://github.com/eliottcassidy2000/each-problem/commit/0aef48a9ebb5cc2bd8afca3f57faad9dc3c581da). Let G be an undirected graph and e,f distinct edges; assume H=G minus e,f is connected (always on Q_d for d>=3). Write L=L_H, a=e_u+e_v for endpoints of e, b=e_s+e_t for f, q=a-b. Its doubly signed Gram is D=L+aa^T+bb^T. Then exactly

    det D = 8 tau(H) + 4 sum_F (sum_{i in one component of F} q_i)^2,

where F runs over all spanning two-forests of H, and tau counts spanning trees. Either component can be used because sum q=0. Equivalently if L_0 is any grounded principal cofactor and q_0 deletes the same coordinate,

    det D = 4[tau(H)+det(L_0+q_0 q_0^T)].

This keeps actual endpoint positions, not merely deleted-edge count.

**Proof.** Separate the two columns by aa^T+bb^T=qq^T/2+(a+b)(a+b)^T/2. Matrix L'=L+qq^T/2 still has precisely the constant null line (real quadratic form nonnegative and H connected). Its adjugate is tau' J, where tau'=det(L_0+q_0 q_0^T/2), independent of grounding. The remaining rank-one update has determinant (sum(a+b))^2 tau'/2=8 tau'. By the determinant lemma tau'=tau(H)[1+(q_0^T L_0^-1 q_0)/2]. Since sum q=0 this grounded energy is q^T L^+ q. Write it as -1/2 sum_{i,j}q_i q_j R_ij using effective resistances. The matrix-tree two-forest identity gives tau(H) R_ij equal to the number of spanning two-forests separating i,j. For each two-forest its contribution to the weighted sum is -(sum_A q)(sum_B q)=(sum_A q)^2. This gives the first formula; rank-one linearity of determinants gives the second.

If e,f share a vertex, q is the difference of their nonshared endpoints, so the correction is four times the number of forests separating those endpoints. For disjoint endpoints a forest separating an entire positive pair from the negative pair weighs four; one-unit charge weighs one, zero charge contributes zero. This is the named signed seam.

For d=3, fixing e=(0,1), f=(0,2),(2,3),(2,6),(6,7) gives det 640,784,1008,1024 respectively. In particular the square-parallel pair (2,3) produces 7^2 whereas opposite faces (6,7) yield no odd divisor. Exact Bareiss elimination on all 66 pairs in Q3 and all 496 in Q4 verified the cofactor expression with integer arithmetic. This determinant identity does not classify all modular nullities.

Archive ties: [two Smith lines](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9), [minimum-cut gcd torsion](https://github.com/eliottcassidy2000/each-problem/commit/074f109cf019a30d5c430bedda2464f1b559a9c4), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The signed Gram keeps a charge partition, not just the cut size.
