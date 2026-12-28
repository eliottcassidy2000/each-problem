# Exact Smith registers of every cyclic doublet
Source: https://github.com/eliottcassidy2000/math/commit/27bc2774b7bfde4eb7859447bac194ed15759ace (Klein S19, signless apex gap).

For cyclic group Z/n and nonzero displacement d, put A=I+P^d (P cyclic shift), Q=A^T A=2I+P^d+P^{-d}. Let g=gcd(n,d), l=n/g. Permuting coordinates decomposes A and Q into g blocks of length l.

If l is odd, each A block has determinant 2 and mod2 rank l−1: the equations x_i+x_{i+1}=0 force all coordinates equal mod2. Thus SNF(A)=diag(1,...,1,2) per block. Each Q block has determinant 4 and mod2 rank l−1 as well: in characteristic2 Qx=0 gives x_{i-1}=x_{i+1}, hence the sequence is constant because l odd. Consequently Q has Smith factors 1 repeated l−1 times and 4 once. (The one-unit deletion test is integral, not merely the least-eigenvalue test.) Across the g blocks, the cokernels are (Z/2)^g and (Z/4)^g, respectively.

If l is even, alternating diagonal signs carry A to I−P and Q to the ordinary cycle Laplacian 2I−P−P^{-1}. The first cokernel is Z per block by adjacent-difference relations. For Q write adjacent differences y_i=x_{i+1}−x_i in the presentation: relations y_i=y_{i−1} and sum y_i=0 give group Z⊕Z/l. Thus its SNF is 1 repeated l−2, l, 0 (also valid l=2, the parallel-edge cycle). Across the g blocks the cokernel is Z^g⊕(Z/l)^g.

This refines the archive's parity/least-eigenvalue certificate by a full integral lattice statement, distinguishes g separate mod-4 residuals from the aggregate det 4^g, and works for composite n. A positive gap occurs exactly when the displacement has odd order, not merely when n is odd. It certifies the finite doublet Gram, not the full physical lonely-time mass. 
