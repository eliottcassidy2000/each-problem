# Two different integral budgets for the four-vertex graft

Source: [math Session 225 graft proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session225_graft_recovery_20261108/PROOF.md). Its marked four-register update K has determinant −8. The image of the update and the image of the four scalar observations have different Smith laws.

Let e=(1,0,0,0) select the Hamilton count. Observe the count of a source and of its first three repeated grafts. The observation matrix W with rows eK^j, j=0,1,2,3, is exactly

    [   1     0     0      0 ]
    [   5    -5    27    -22 ]
    [ 133  -106   734   -488 ]
    [3741 -3007 20825 -14042 ].

The determinantal divisors (gcd of all absolute minors of each positive order) for K are (1,1,1,8); for W they are (1,1,4,160032). These are direct integer calculations: for each size k enumerate increasing k-subsets I,J of {1,2,3,4} and accumulate gcd over det(M[I,J]), with det expanded by its first row. The respective Smith factors are (1,1,1,8) and (1,1,4,40008). In particular 160032=2^5·3·1667, where 1667 is prime (trial division through 40).

**Reconstruction.** The four scalar counts recover the entire rooted state over Q; over F_p they do so except at p=2,3,1667. At every exceptional odd prime the state-observation rank is three, even though K itself is invertible there. None of the later scalar reads in this same iteration repairs it: the archived monic fourth-order recurrence puts all later rows in the integral span of these four. The underlying physical state vectors from the source have determinant −4, so their reductions span the full test space at either odd exceptional prime. This last assertion concerns the linear span, not a claim to a pair of individual tournaments colliding at every residue.

Thus the determinant cost of transporting the marked state is strictly different from the cost of reading it through one repeated scalar clock. This is a concrete integral overlap model on tournaments, not an absolute shtuka or a proof of count coverage. The independent S225 local-factor and affine-descent packets remain separate; neither is used in the calculation.
