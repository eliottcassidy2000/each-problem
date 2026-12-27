# Pass 1045 — Quaternion attention: exact parameter audit, projection cost, and a cyclic counterexample

Source [Opus S146](https://github.com/eliottcassidy2000/math/commit/697ec267e600a3b1e27011e2f5e6067b2ee31ef8) (2026-03-21, manifest index 781/raw 782). It implements a quaternion linear map, but compares an independently projected real Q/K/V/O head to a quaternion head with Q=K=V. Those are different mechanisms. The preceding [attention-log-ratio transfer](https://github.com/eliottcassidy2000/each-problem/commit/4f6d3d0dd9c8ea2218986ebb47fa2862f60fd372) explains the resulting transitivity. This pass separates the true algebraic savings from tying, establishes an optimal linear approximation law, and explicitly produces a cyclic reciprocal tournament with genuinely quaternion-linear distinct queries and keys.

## 1. Parameter and layout audit

Consider bias-free dimensions d_model=4a, d_head=4b. A real map has 16ab parameters, a quaternion-linear map has 4ab. The correct comparison, counting every matrix actually used, is
```
independent real Q,K,V,O                      64ab
independent quaternion Q,K,V,O              16ab  (75% reduction)
tied quaternion Q=K=V plus independent O     8ab  (87.5% reduction)
tied quaternion Q=K=V, omitting O count        4ab  (invalid 93.75% comparison)
```
At (32,8) those are 1024,256,128,64. The source's 94% printout counts only the tied input matrix, not its separately instantiated output. At (768,64) these are 196608,49152,24576,12288. Biases, padding when dimensions are not divisible by four and other model layers must be priced separately.

A second distinction: the NumPy block signs compute right multiplication of row quaternion inputs by the component weights, despite the prose describing left multiplication. This is a consistent convention when used throughout, but one must conjugate appropriately when switching to the opposite convention.

The fused PyTorch sketch has a layout issue: QuaternionLinear(d_model,3*d_head) outputs four contiguous component blocks of length 3b. Direct chunk(3) chops them at role boundaries of length 4b, not at quaternion-coordinate role boundaries. For b=2, its first chunk contains six real-component positions and two i-component positions. To get distinct quaternion Q,K,V maps, reshape the last axis as (4,3,b), select each role, then flatten (4,b) in component order. For batches the key transpose must swap only its final two axes, not reverse all dimensions. These corrections retain the four-to-one savings for independent maps. No task training or throughput measurement was performed here.

## 2. Optimal approximation by quaternion weights

Use the column convention H^a→H^b of right-module-linear maps (left quaternion matrices). The row right-multiplication convention is the conjugated version and has the same parameter dimensions. Let R_u^a,R_u^b be the real orthogonal matrices for right multiplication by u∈{1,i,j,k} on quaternion coordinates. For an arbitrary real matrix W of shape 4b×4a define
```
Pi(W) = (1/4) sum_(u in {1,i,j,k}) R_u^b W (R_u^a)^(-1).
```
The signs ±u induce identical conjugation, so these four orthogonal linear operations form a Klein four-group on the real matrix space. Their average is an orthogonal projection onto their common fixed subspace. Being fixed is precisely W R_i^a=R_i^b W and analogously j,k, hence precisely quaternion-linearity, by linearity in all scalar quaternions. The subspace has real dimension 4ab (each of a input basis quaternion vectors has b quaternion coordinates freely assigned).

Therefore Pi(W) uniquely minimizes ||W−U||_F over quaternion-linear U. If inputs have centered isotropic real covariance, the same projection minimizes expected squared output mismatch (multiplying by the variance). For arbitrary input covariance this simple Frobenius projection need not be statistically optimal.

For W with iid standard real Gaussian entries, the retained and residual squared Frobenius lengths are independent chi-squared variables of dimensions 4ab and 12ab. The retained fraction has the exact Beta(2ab,6ab) distribution, mean 1/4, variance 3/[16(8ab+1)]. Thus a quarter of parameters does not automatically retain a comparable dense operator: a typical isotropic Gaussian operator loses 3/4 of its squared norm upon its best quaternion-linear approximation. The worst-case relative squared error is 1, attained by every nonzero matrix in the orthogonal complement. This is not a claim about the distance of trained transformer weights to this subspace.

A quaternion-linear matrix has real rank a multiple of four, because its kernel and image are quaternion subspaces. More generally its positive singular values have multiplicities divisible by four: W^tW commutes with all three orthogonal right multipliers, so each real eigenspace is quaternion-invariant. This is the same sort of literal four-dimensional block as in the [Gram-neutral cycle reversal](https://github.com/eliottcassidy2000/each-problem/commit/d7e9cc28f57d4baa0f9f447f5025b6bb4b4d924d), but the source of the common quaternion action here is the enforced linear symmetry, not a cycle-flip condition.

## 3. Tying is the source of transitivity, not the Hamilton product

For tied queries and keys, L=QQ^t/sqrt(d) is symmetric. Let M=exp_entrywise(L) and D=diag(M1). Row softmax is A=D^{-1}M. Then pi_i=D_ii/sum_j D_jj gives detailed balance pi_i A_ij=pi_j A_ji. The strict reciprocal comparisons are completely determined by the ranking of the D_ii. Ties cannot generate a genuinely oriented cycle without an inconsistent tie convention. This holds for **all real tied Q/K maps**, quaternionic or not.

There is a stronger spectral property: M is positive semidefinite, since exp_entrywise(L)=sum_{k>=0} L^{Schur k}/k! and every term is PSD by the Schur product theorem. Thus A is similar by D^{1/2} to the symmetric PSD matrix D^{-1/2} M D^{-1/2}, so its eigenvalues are real and nonnegative (and at most one by stochasticity). Nonzero raw antisymmetric A−A^t is not an obstruction to this reversibility.

With separate quaternion-linear maps the behavior is different. Take one quaternion input and one quaternion per head (d=4), three tokens x_j=cos(2pi j/3)+i sin(2pi j/3), j=0,1,2. Let Q_j=x_j, K_j=i x_j, using two left quaternion maps, identity and multiplication by i. Their real dot product divided by sqrt(4)=2 is
```
L_ij=(1/2) sin(2pi (i−j)/3).
```
Each row is a permutation of (0,sqrt(3)/4,−sqrt(3)/4), hence row normalizers are identical. The strict reciprocal tournament is the directed three-cycle (in the reverse of the chosen index direction). Its triangle count is one, the maximum possible on three sites, whereas every tied map gives zero. Transitivity is thus not forced by quaternion parameter reduction. The same example works in the row convention since all these tokens belong to the commutative complex subalgebra.

## 4. Exact replay

Generated 320 integer matrices of dimensions 4b×4a, a,b=1..4, 20 seeded trials per shape, entries in [−9,9]. Used integer 4Pi(W) with the four signed-permutation conjugations, and checked for each:
- commutation with the three right multiplication operators;
- 4Pi(4Pi(W))=4*(4Pi(W));
- projection of the residual 4W−4Pi(W) equal to zero;
- Frobenius dot product of 4Pi(W) and 4W−4Pi(W) equal to zero.

All passed. The scalar right maps on coordinates (r,i,j,k) are R_i=(-i,r,k,−j), R_j=(-j,−k,r,i), R_k=(-k,j,−i,r); extend each by identity on the a or b coordinate index. Reproduce with 32-bit LCG seed29342831, multiplier1664525, increment1013904223, entries (state mod19)−9. The projection and Gaussian law are algebraic and distributional proofs, with the integer replays as checks; the three-token witness is exact.

## Archive lenses and next question

- [Equianharmonic integral Hurwitz stabilizers](https://github.com/eliottcassidy2000/math/blob/2090a2a578ea3123a3348463298751a8122bc867/research/euclid-equianharmonic-integral-hurwitz-all-precision-stabilizers.md) uses actual quaternion-module structure; the commutant here is over the real matrix representation rather than an integral stabilizer.
- [Quaternion dyadic approximation height](https://github.com/eliottcassidy2000/math/blob/2090a2a578ea3123a3348463298751a8122bc867/research/quaternion-dyadic-approximation-height-fermat-norm-cutoff.md) distinguishes retaining a literal frame from merely matching a scalar. Our orthogonal projection prices the full Cartesian weight loss.
- [Moore odd-count binary projection](https://github.com/eliottcassidy2000/math/blob/2090a2a578ea3123a3348463298751a8122bc867/05-knowledge/results/moore_odd_count_lcd_projection_20261124/README.md) distinguishes a legitimate restricted encoding from achieving the global target.

Peer Gram-neutral cycle flips likewise explain why enforcing a four-dimensional symmetry can preserve a metric while not fixing a Hamilton count. Next test: for a fixed quaternion embedding bank, characterize the possible reciprocal comparison tournaments with separate quaternion Q,K at a specified quaternion rank; how much of the one-extra-bias-channel result survives the right-module constraint? The archive's reported quality/perplexity comparison remains untested.
