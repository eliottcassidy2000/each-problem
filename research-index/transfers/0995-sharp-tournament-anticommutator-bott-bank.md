# Pass 995 — sharp dense tournament anticommutators and an exact self-sized Clifford bank

Source [Opus S98](https://github.com/eliottcassidy2000/math/commit/732c8102d90e0d258d96726eba7221fe36c7fdd5), pinned raw 732/index731. The archived “N-fold roles” list is a creative mnemonic, not a defined invariant: its cardinality depends on which roles are counted and how independence is defined. It does not establish a Gödel or Bott theorem. We replace it with a literal self-sized bank of tournament sign matrices; this has a rigorous cutoff at eight, while the pairwise problem has an exact answer at EVERY order.

## The all-order pair minimum

A tournament sign matrix is real skew-symmetric with zero diagonal and off-diagonal entries ±1. For n≥2 and any two such matrices A,B (not requiring distinctness), write Q=AB+BA. Then

  min ||Q||_F² = 4n if n is even; 2(n−1)(n+3) if n is odd.

In particular no two full tournament sign matrices anticommute at any order n≥2, including at 2,4,8.

Proof. Put R_ij=A_ij B_ij (symmetric ±1 off diagonal) and d_i=#{j:R_ij=−1}. This is a named ordinary undirected disagreement graph. Then Q_ii=−2(n−1−2d_i). For i≠j each intermediate vertex contributes A_ik B_kj+B_ik A_kj, zero if R_ik≠R_kj and otherwise ±2. Consequently, modulo four,
  Q_ij ≡ 2(n−2−d_i−d_j) mod 4.
The number of unequal comparisons modulo two is d_i+d_j (the ij edge is omitted at both ends). Note the sign of each active summand is irrelevant modulo 4.

At even n every diagonal contributes at least 4 to squared norm, giving 4n. At odd n set m=(n−1)/2 and a=#{i:d_i≠m mod2}. Each of these a diagonal entries has absolute value at least 4. Every ordered off-diagonal pair within either parity class has absolute value ≥2. Therefore
  ||Q||² ≥ 16a+4[a(a−1)+(n−a)(n−a−1)].
The handshake lemma forces a≡nm≡m mod2. This quadratic is minimized at the allowed integer a=m (its continuous minimum is n/2−1=m−1/2), giving 2(n−1)(n+3). This prices the *joint* parity partition, not only the number of reversals.

Attainment at even n: put A_ij=sgn(j−i), D=diag((−1)^i), B=DAD, i=0,…,n−1. In fact AB=BA=I. To see AB=I, for i<j the sum before multiplying by D_j is 2Σ_{i<k<j}D_k+D_i+D_j=0, since the alternating signs either cancel in pairs or have one excess of −D_i. The i>j case follows by the same formula with i,j interchanged; the diagonal sum is D_i. Thus Q=2I and the lower bound is reached. Equality at even n forces Q=±2I: every diagonal must have absolute value 2 and off-diagonals vanish, so the congruences force all d_i same parity, and the only two possible d_i are consecutive integers. Hence all diagonal signs match.

Attainment at odd n: delete the last site from the even n+1 alternating-switch pair. Denote their deleted columns over surviving sites by u,v∈{±1}^n. The new anticommutator is 2I+uv^T+vu^T. Here u·v=−1, so its squared norm is 4n+8(u·v)+2n²+2(u·v)²=2n²+4n−6. This matches the odd lower bound exactly. In the parity count this places a=m mismatched sites; entries outside forced congruence positions are zero. No claim that the minimizing founders are strong is needed.

## A genuinely Bott-like self-sized bank

Require n tournament sign matrices A_1,…,A_n at order n, for which (a) A_i²=−(n−1)I (skew conference matrices), and (b) every pair realizes the dense pair minimum. Such a bank exists iff n∈{2,4,8}.

Odd n is excluded by skew singularity. At even n the equality characterization gives A_i A_j+A_j A_i=±2I. For real coefficient vectors x, polarization shows (Σx_i A_i)²=−(x^T G x)I with G diagonal n−1, off-diagonal ±1. This Gram is PSD because −tr(X²)/n=||X||_F²/n. Every principal (n−1)-submatrix is strictly diagonally dominant and positive definite, hence rank G≥n−1. Orthogonalizing that many independent matrices in the real trace Gram gives r=n−1 skew orthogonal matrices J_i with J_i²=−I and J_iJ_j=−J_jJ_i.

For clarity, the elementary complex dimension obstruction suffices; no real Clifford classification is required. With s=floor(r/2), commuting Hermitian involutions iJ_(2l−1)J_(2l), l=1,…,s, have joint eigenspaces. Multiplication by J_(2l−1) flips just its own sign and is invertible. Thus all 2^s joint eigenspaces have equal dimension, and 2^s divides n. For n≥10 even, 2^floor((n−1)/2)>n; for n=6 divisibility by 4 fails. Only n=2,4,8 can remain.

Attainment without relying on a division-algebra table: write n=2^k, k=1,2,3, and label sites x∈F2^k. For each nonzero a choose b_a as in the explicit arrays below (binary dot denotes parity of bitwise intersection):
  [[2,[0,1]],[4,[0,1,3,2]],[8,[0,1,3,6,7,4,5,2]]]
The unused entry at index 0 is zero. Each nonzero a·b_a=1, and a·b_c+c·b_a=1 for all distinct nonzero a,c. Define a signed permutation T_a e_x=(-1)^(b_a·x)e_(x+a). These conditions give T_a^T=−T_a, T_a²=−I, and T_aT_c=−T_cT_a. Their supports partition the off-diagonal cells. For each t∈F2^k form
  A_t=Σ_(a≠0)(−1)^(t·a)T_a.
Each is a literal sign tournament and squares to −(n−1)I. For s≠t the character sum over nonzero a is −1, so A_sA_t+A_tA_s=2I. These are n distinct matrices. This is a finite physical simplex of tournament boards in a Clifford span, rather than a count of arbitrary “roles.”

A further contrast: a *pair* of conference founders attaining the even bound has no cutoff at eight. Given any skew conference C of order m, put
  S=diag(C,−C), T=[[0,I+C],[−I+C,0]].
Then S²=−(m−1)I, T²=−mI, ST+TS=0, and the nonzero supports are disjoint. Both A=S+T and B=S−T are skew conferences at order 2m; AB+BA=2I. Starting at m=2 proves existence along every power of two, even above the self-sized bank ceiling. Thus it is the number of independent *simultaneous* directions, not merely pairwise near-anticommutation, that encounters the Bott-like obstruction.

## Exact integer replay

Enumerated all ordered labeled A,B pairs through n=5 (1,052,740 pairs total); rows give n, number of pairs, minimum norm², and multiplicity:
  [[2,4,8,4],[3,64,24,48],[4,4096,16,192],[5,1048576,64,38400]]
Alternating-switch attainment checked every order 2…64; conference doubling checked [[4,16],[8,32],[16,64],[32,128],[64,256]]; explicit self-sized banks at n=2,4,8 checked every matrix coordinate of every anticommutator, including self products. Reproduce by enumerating signs on upper-triangle entries, reflecting below the diagonal, and summing squares of entries of AB+BA; for the binary banks form each T_a directly from its one nonzero per column. No floating point eigenvalues or fit used.

## Archive lenses

- [Hadamard Clifford-scalar theta Gram capacity](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/hadamard-clifford-scalar-noncommuting-theta-gram-capacity.md) has the same simultaneous eigensector dimension obstruction; here full integer sign density creates a separate parity tariff.
- [Real projective comparison fibers](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/tournament_symmetric_projective_fiber_exact_rank_20261215.md) separates the Arf/square data from the literal comparison support; the signed translations here realize exact comparison supports on binary addresses.
- [Neményi equianharmonic all-card banks](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/nemenyi-uniform-equianharmonic-bank-clifford-a9.md) turns pairwise constraints into common Clifford relations over a different field. The present result is real dense-matrix and does not identify the two models.
The older [Bott backbone output](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/05-knowledge/results/bott_periodic_backbone_s199.out) is a finite group census; it cannot prove the role-count assertion. Retrieval searches also checked supporting repositories abstract-structures, numerology, translations and each-problem for this terminology. No theorem about Gödel, exactly five Fermat primes, Moore57, or a universal period in tournament counts follows.
