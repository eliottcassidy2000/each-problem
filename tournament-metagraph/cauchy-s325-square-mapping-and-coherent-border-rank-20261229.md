# S325: fix the square map; distinguish independent tilings, coherent shift and symmetric growth

Source https://github.com/eliottcassidy2000/math/commit/e5b53d4cdac0b9d702c65c38f382ecffd22dfc18 . Let side s=n−2. The triangular counts add to s², but the code silently discards the smaller tiling's gap-two bits by placing them on a diagonal and checking strict upper position. Its n=5 example visibly fills only 7 of 9 cells. Thus its determinant/rank frequency over 512 inputs is weighted repetition of only 128 actual matrices.

**Correct square map.** For large tile (i,j) (j≥i+2, j≤n−1), place at (r,c)=(j−2,i) in the lower triangle including diagonal. For smaller tiling (j≤n−2), place at (r,c)=(i,j−1) in the strict upper triangle. Both maps are bijective: invert the first by (i,j)=(c,r+2), the second by (r,c+1). Every arbitrary pair of tilings corresponds to exactly one binary s×s matrix and conversely. Diagonal represents gap-two tiles of the larger chart; last row represents the actual insertion layer. Smaller tiles are preserved, not all upper entries except those lying on an accidental shifted diagonal.

For independent uniform tilings the square is uniform among every binary matrix. Over F₂ probability invertible is prod_{j=1}^s(1−2^−j), by choosing sequential independent rows. Exact s=3 enumeration of all 512 matrices corrected gives determinant over integers: −2:3, −1:84, 0:338, 1:84, 2:3. F₂ rank counts 1,49,294,168 in ranks 0,1,2,3. Distinguish the six determinant ±2 matrices nonsingular over Q but singular over F₂.

## Coherent nested chain: natural mapping gives a shifted transpose

Now impose smaller tiling literally equals the prefix of the larger one under final-vertex deletion, with the same row/column order. Let L_s be the lower triangular array of the larger tiling and let S_s be the matrix with 1 on its superdiagonal. By the exact upper map the coherent square is M_s=L_s+L_sᵀS_s (upper entry (i,j) copies L_(j−1,i)). There are just s(s+1)/2 independent bits instead of s². Appending one vertex adds a fresh last row (uᵀ,d) to L_s. The coherent square updates exactly as
M_(s+1) = [ M_s  b_s ; uᵀ  d ],    b_s=L_sᵀe_(s−1).
The top-right column is copied from the prior last row, not a fresh draw. Under uniform marked tiling growth, u and d are fresh uniform bits. For any field F₂, conditional on the old named square, determinant of new square is d det(M_s) − uᵀ adj(M_s)b_s. It is a uniform bit iff [M_s|b_s] has full row rank, else identically zero. Proof: if rank M_s≤s−2, every cofactor vanishes; if rank s−1, adj(M_s) has rank 1 and kernel equal to the image; and if full rank the coefficient of d is one. Thus rank alone is insufficient at the singular rung. E.g. s=2 with L=[[0,0],[1,0]] gives M=[[0,0],[1,0]], b=(1,0), so next invertibility probability 1/2. L=[[0,0],[0,1]] gives M=[[0,0],[0,1]], b=(0,1), same rank but probability zero. This is a literal one-column extra register for determinant continuation, not a claimed full Markov state.

## Alternative coherent chart: symmetric border law

If one wants transpose symmetry, deliberately copy each lower strict entry of L_s to its transpose and keep its diagonal (equivalently use a different smaller-tile coordinate alignment). This is a *different* square convention; it uses no independent extra tiling. Along nested growth, the resulting symmetric F₂ matrix A_s grows by a uniform border b and diagonal bit d. If old nullity is k, the next nullity is:
- k−1 with probability 1−2^−k (b outside image; a two-dimensional nondegenerate extension);
- k with probability 2^−(k+1) (b in image, Schur complement nonzero);
- k+1 with probability 2^−(k+1) (b in image, Schur complement zero).
For k=0 only the latter two occur. To prove, split off the nondegenerate quotient and use congruence to block separate the radical. If b has nonzero radical component, it couples that component with the new coordinate in rank two. Otherwise solve Ax=b and subtract x from the new coordinate, leaving the scalar d−bᵀx, a fair bit. These same arguments hold over F_q with respective probabilities 1−q^−k, q^−k(1−1/q), q^−(k+1).

Let p_s be invertibility probability under this symmetric convention over F_q. Nullity-one probability at size s is (q^s−1)/(q−1)·q^−s p_(s−1): choose the kernel line, whose annihilation imposes s independent symmetric matrix constraints, and require the restriction to the quotient nondegenerate. Therefore
p_(s+1)=(1−q^−1)p_s+q^−1(1−q^−s)p_(s−1)
with p_0=1,p_1=1−1/q, giving by induction
p_s=prod_{i=1}^{ceil(s/2)}(1−q^−(2i−1)).
This is a complete rank-transition law only for the symmetric convention, not for the natural shifted square above. Distinguish the two even though both grids encode the same one nested tiling.

Archive lenses: https://github.com/eliottcassidy2000/math/commit/db8ca7176d2d1600234a69d1135b1ab6d4fec428 biquadratic apex group suggests retaining actual two-leg gluing, not assuming identical ranks after reindexing; https://github.com/eliottcassidy2000/math/commit/1ebc089eac3921a28c77e32c4cbcb57be18afd0b keeps two necessary pieces of a window-graph certificate separate; https://github.com/eliottcassidy2000/math/commit/dcbcb226eb776a330e5aea26d396e182cadc6bf8 Paley–interval packing crossover exemplifies how the head data can agree but the higher interaction separates. S322 two-leg matrix cocycle and the atlas marked-binary-matrix-halves are literal companions: choice of alignment changes the transported algebra, not the number of stored bits. This is a finite linear-algebra dictionary, not a solution of the absolute-shtuka program.
