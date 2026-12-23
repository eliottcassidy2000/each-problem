# Minimal coherent Walsh state: one positive clock in characteristic zero, actual read loss at each prime

Archive pass 5880. Source [Walsh-sheet forms](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_walsh_sheet_forms_20261208/README.md), predecessor [black-cut next bit](hadamard-archive-5879-sharp-black-cut-mod8-receiver.md), successor [mod9 marked carry](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/mod9_vortex_solfeggio_marked_carry_20261208). The archive diagonalized the coherent marked cube and distinguished ordinary class walks. Here we find the exact **minimal linear state** for all coherent layer words, an explicit single positive kernel which attains it over Q, and the genuinely different local-prime read rank.

## One-layer span is already the full reachable state, all fields

Let V=F^N, N=2^(f+2r), on marked tile-word addresses. A layer operator K_l is convolution by the indicator of difference masks with a fixed (a,b,c), including the zero layer identity. Let H be the matrix of ordinary-class indicators (one column per ordinary class). All outputs for a coherent word of layers are H^t K_l1 ... K_lt H, not products of compressed ordinary class matrices.

The tile permutation group S_f x (C2 wr S_r) acts transitively on difference-mask types. Convolution preserves the subspace of functions invariant under this group, whose basis is precisely the disjoint layer indicators. Thus **every product of layer operators is a linear combination of single-layer operators**, over Z and over every reduction field. The reachable state for all coherent words is the linear space U=span_l im(K_l H). No longer words enlarge it. Symmetry and commutation imply every K_l is self-adjoint for the standard bilinear dot product and preserves U and its radical R=U intersect U^perp.

The minimal linear realization dimension for all coherent input/output words over ANY field is dim(U/R). Proof: state U/R is well-defined, with all operators and input/output maps descending. Conversely form block Hankel matrix on past and future layer words; its entries are dot products of the reached vectors by self-adjointness and commutation. Since single layers span all reaches, its rank is already the rank of the Gram matrix of any spanning bank of U, exactly dim(U/R). Any d-dimensional linear state realization factors that matrix through F^d, forcing d at least this rank. In characteristic zero the ordinary real dot product is positive definite on U_Q, so R=0. Over finite fields it is essential to remove the radical rather than confuse rank of the reachable input chart with actual observable state dimension.

There is also a minimum-rank integral realization: U_Q intersect Z^N is a saturated lattice of rank dim U_Q containing all inputs, invariant under all integer layer matrices. Choose an integral basis of this lattice. The restricted operations, initial coordinates and output pairing are all integral. No lower rank can work integrally since tensoring with Q would contradict minimality. No assertion that its mod-p reduction is a minimal realization at every prime.

## Explicit single positive kernel, isolates every band over Q without selecting a parameter anew

Give the source's local variables (x,y,z) the literal values (2,12,2). Let i be number of minus fixed characters, j the number of both-minus reflected-pair characters, k the number of mixed-sign reflected pairs, so r-j-k are both-plus. The eigenvalue of the resulting positive convolution is

       lambda(i,j,k)=(-1)^(i+k) 3^(f-i+2j) 17^(r-j-k) 11^k.

In fact the five local factors are 3,-1,17,9,-11. Absolute values distinguish **every band**: v_11 determines k, v_17 determines r-j-k, hence j, then v_3 determines i. The same fixed integral weights work at every size. Lagrange interpolation of this one operator's powers over Q isolates each band, so it generates the same reachable space U as the entire family. The exact observable coherent dimension is the sum over the bands b of rank(P_b H), where P_b is orthogonal Walsh projection. This is an explicit integral clock with exact rational decoder, not a claim that the Vandermonde inverse remains integral.

## Local reduction: a separate observational rank law

At every odd prime p, Walsh transform is invertible. The band multiplier polynomials remain distinct over F_p, because the five local linear factors 1+x,1-x,1+y+2z,1+y-2z,1-y are pairwise nonassociate when 2!=0; all exponents are read by unique factorization. For any two bands, some single coefficient (layer eigenvalue) distinguishes them, even if the above particular numerical kernel is insufficient modulo p. Multiplying appropriately normalized differences of those single-layer matrices produces the individual band projector over F_p. Consequently the exact minimal observable dimension is

       sum_b rank_Fp( (P_b H)^t (P_b H) ),

NOT necessarily the sum of ranks of P_b H. Equivalently use the Gram of the integer Walsh coefficient matrix in each band and ignore the common nonzero scalar 2^(-m). At odd p the reflection-fixed character sectors split, so plus/minus columns may be used separately; taking one representative per two-character reflection orbit multiplies the associated Gram by the common factor 2 on each such band, which does not alter rank. At p=2 no Walsh inverse and no plus/minus direct splitting are available. Use the one-step layer span and Gram radical formula instead. This gives a precise finite realization in both coefficient categories, leaving the cross-prime gluing problem genuinely nontrivial.

## Exact census

All 2^m words at n=3,4,5,6 were canonically classified by brute relabeling. Compute ordinary class indicator integer Walsh transforms by butterfly addition/subtraction. Group characters by (i,j,k). Compute ranks of each even/odd projected bank over Q by integer Gaussian elimination, gcd-normalizing rows without numerical approximations. At n=3,4,5,6, ordinary classes 2,4,12,56 and cube sizes 2,8,64,1024 respectively. The exact Q minimal even/odd ranks are:
- n3: 2+0=2;
- n4: 6+2=8;
- n5: 40+13=53 out of 64;
- n6: 470+340=810 out of 1024.

Thus already at n4 the exact coherent state cannot be compressed to the four ordinary class coordinates. At n5 the coherent system retains 53 independent dimensions rather than either the twelve isomorphism classes, the ten merged nodes, or all 64 tilings. At n6 the exact integral minimum is 810.

Prime reduction results: compute per-band Gram ranks using elementary exact modular elimination over p=3,5,7,11,13,17,19,23,29,31. At n5, p3 has 40+11=51 while all other tested odd primes retain 53. At n6:
 p : even,odd minimal observable ranks
 3:466,333; 5:468,338; 7:466,338; 11:468,338;
 13:470,336; 17:470,338; 19:470,339; 23:466,340;
 29:470,337; 31:470,339.
The n6 reachable ranks at p3 are 470,339, and at all the other tested odd primes 470,340; thus many losses here are radical losses, not disappearance of reached coordinates. At p2 the exact one-step reachable ranks for n3..6 are 2,8,52,695, but the observable ranks are 2,8,40,516. Compute each layer column by literal XOR of marked difference masks, XOR Gaussian eliminate to choose a basis, then rank its actual bilinear Gram over F2. In particular the 64-tiling cube drops from Q 53 to F2 40 by two distinct losses: reachable rank 52, then a further 12-dimensional radical. No characteristic-two extrapolation from rational split dimensions is valid.

## Structural transfer

This combines [sheet-holonomy odd determinant](hadamard-archive-5878-sheet-holonomy-and-determinant-receiver.md), [hidden mod8 cut bit](hadamard-archive-5879-sharp-black-cut-mod8-receiver.md), [mixed pentagon square-root gate](../absolute-shtuka/hadamard-archive-5875-hidden-mixed-pentagon-sign.md), and [Euler's two distinct graft Smith budgets](https://github.com/eliottcassidy2000/each-problem/blob/main/chan-pak/archive-s225-graft-observation-smith.md). The rank loss is characterized by a physical invariant subspace and an orthogonality pairing, not equating integers from different contexts. One more scalar clock need not repair modular invisibility: the operator and pairing are genuinely different integral data. The next sharp test is all-prime invariant factors of the saturated lattice Gram, and which of them can be removed by a common positive local twist without changing the actual coherent class inputs. This is a finite categorical comparison prototype, not a construction of an absolute shtuka nor a fast calculation-free formula for A000568.
