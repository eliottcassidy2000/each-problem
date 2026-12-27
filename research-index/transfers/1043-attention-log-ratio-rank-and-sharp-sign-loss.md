# Pass 1043 — Reciprocal attention tournaments: exact log-ratio rank and a sharp failure of sign-only recovery

Source [Opus S144](https://github.com/eliottcassidy2000/math/commit/a884984a162df3bf63a2608fc0311d7629f8689f), March 21, 2026, manifest index 779/raw 780. Its proposed 97% thresholding prediction and 1/k spectrum are empirical hypotheses, not consequences of tournament OCR. This pass tests the suggested reciprocal comparison at the level of exact softmax expressivity (unmasked, one head). The earlier [archive pass 1029](https://github.com/eliottcassidy2000/each-problem/commit/cc0ea6992a100452568a8434435c7a33d6a41872) concerned the causal column-sum shadow, a different observer.

## 1. Row gauge and the reciprocal skew

Let A=softmax_row(L), L=QK^t/sqrt(d), so rank L≤d. Every entry is positive. Write B_ij=log(A_ij/A_ji), a real skew matrix, and P=I−11^t/n. Then
```
B = L−L^t + 1 z^t−z 1^t, z_i=log sum_j exp(L_ij)
P B P = P(L−L^t)P.
```
Consequently rank(PBP)≤2d, whereas rank(B)≤2d+2. The comparison tournament preserves only the signs of B off the diagonal (ties must be handled separately). For full stochastic A, the smallest rank of a logit matrix realizing it is exactly rank((log A)P): row constants are the only freedom in logits, and L=(log A)P realizes A. A rank decomposition implements L with a head of that dimension, absorbing scale sqrt(d) in Q or K. A zero-rank matrix gives uniform rows and uses the trivial or one-dimensional head.

For tied query/key Q=K without masking, the score matrix is symmetric. Then B is only the gradient z_j−z_i; any strict reciprocal comparison is transitive. Conversely any transitive tournament is achievable with tied one-dimensional positive q_i ordered strictly, because sum_j exp(q_i q_j) is strictly increasing in q_i. Thus antisymmetry of row-normalized attention need not measure an antisymmetric bilinear mechanism.

## 2. Converse realization: the centered rank bound is sharp to one dimension

For **every** real skew matrix B, write B_0=PBP of rank 2r. Define h so that B=B_0+1h^t−h1^t (e.g. h=−B1/n). The canonical real skew decomposition gives B_0=UV^t−VU^t for n by r real matrices U,V. Take L_0=UV^t and M=exp_entrywise(L_0)>0.

There exists x_i>0 satisfying x_i(Mx)_i proportional to exp(h_i). Proof: on the probability simplex use the continuous map
```
x -> normalize( exp(h_i)/(Mx)_i, i=1,...,n ).
```
All denominators are strictly positive even on the boundary, so Brouwer gives an interior fixed point with the desired property. No symmetry or doubly stochastic condition on M is needed. Now define
```
A_ij=M_ij x_j/(Mx)_i.
```
Its row sums equal 1 and log(A_ij/A_ji)=B_0ij+log[x_j(Mx)_j]−log[x_i(Mx)_i]=B_ij. Its logit matrix is L_0+1(log x)^t, rank at most r+1. This proves an actual head realization, not a sign-rank analogy.

Let r(T) be half the minimum rank(PBP) over all skew B with the strict sign pattern of a named tournament T. Then the minimum positive head dimension of an unmasked dot-product softmax reciprocal realization obeys
```
max(1,r(T)) <= d_min(T) <= r(T)+1.
```
In particular every tournament on n vertices is possible with d≤floor((n−1)/2)+1. The result uses flexible continuous scores and unconstrained keys, not fixed source embeddings. A head of dimension r=0 is not required; a strict transitive pattern uses dimension one.

Low dimension is a real restriction. On h named anchors and 2^h additional vertices, prescribe every one of the 2^h cross-sign patterns to the anchors (orient the remaining arcs arbitrarily). The rectangular submatrix of any realizing B must have full column rank h: a proper row subspace has a nonzero normal vector, and cannot meet the orthant agreeing with its nonzero signs. Since rank B≤2d+2, these tournaments require d≥ceil((h−2)/2). This is a lower bound on the exact sign observer, not a lower bound on language-model quality.

## 3. Sign-only recovery fails uniformly, even for a one-dimensional head

Choose all query scalars equal to one and key logits log p_j for a strictly ordered positive distribution p. Every row of A equals p, and reciprocal signs depend only on the ranking of p. Fix a strict ordering (so the tournament is fixed and there are no ties). Within this order chamber the closure of the possible distributions is the convex hull of the uniform distributions on the top k keys, k=1,...,n. Indeed if p_1≥...≥p_n≥0 and p_(n+1)=0, the coefficient of that k-point uniform distribution is k(p_k−p_(k+1)); they sum to one. The total variation between the k- and l-prefix-uniform distributions, k≤l, is 1−k/l. Therefore the sharp diameter of this fixed ranking fiber is 1−1/n in total variation, approached by strict distributions near a top point mass and the uniform distribution.

Take values v=(1,0,...,0), fixed and known to the decoder. Two rank-one heads with identical strict comparison tournament and identical v can make the output at every query differ by as close to 1−1/n as desired. Any reconstruction seeing only the sign tournament and v has worst-case scalar absolute error at least (1−1/n)/2 and squared error at least (1−1/n)^2/4, by considering those two inputs. The absolute-error lower bound is sharp on this fixed ordered family with this v (predict the midpoint of [1/n,1]). The value span matters: for bounded v in [0,1], total variation is the exact maximum possible expectation gap. If one also keeps the logits, keys or extra quantitative probability information this lower bound need not apply.

Causal masking creates another obstruction: in a full unmasked strict reciprocal tournament any pair can point either way, but under causal masking its direction is already forced by the permitted temporal order. This is not a general attention-compression guarantee.

## 4. Spectral and architecture guardrails

Softmax's partition function is a literal positive normalizer, not a harmonic alternating cancellation. A rank-one uniform attention matrix has singular list (1,0,...,0); a dimension-two head with distinct unit-circle vectors and tied queries/keys scaled to infinity has A→I, so every singular value tends to 1. For the latter, the self dot product strictly exceeds every other one, hence convergence row by row; n is held fixed. These two families alone refute any universal 1/k singular law forced by the architecture. They do not refute a measured empirical scaling for a specified trained model.

The Cartan ratio on gl(n) of skew to trace-free symmetric dimensions is n/(n+2), giving 2/3 at n=4 only. Quaternion weight restrictions can reduce raw parameter count but do not automatically implement arbitrary four real matrices; compression ratio, approximation error and task performance are different quantities. No external empirical 97% or 75% performance claim from the archived prose is adopted without testing the specified trained model.

## Reproducibility

272 numerical realization checks on n=3..12 and r=0..min(3,floor((n−1)/2)), eight seeded trials each: centered U,V entries in [−1/2,1/2], h uniform in [−1,1]. With M=exp(UV^t), 180 normalized reciprocal updates from the uniform x give maximum log-ratio residual 8.89e−16 and max row-sum residual 4.45e−16. These are floating replays, not the proof of existence or a global iteration-convergence claim; existence is the Brouwer argument. Reproduction: LCG 32-bit seed 9127413, multiplier 1664525, increment 1013904223; draw U,V then h; center every U,V column, apply the update written above and check every ordered pair.

## Archive lenses and next test

- [Orthogonal-shadow applications](https://github.com/eliottcassidy2000/math/blob/4be534787bcd4d087bb5ab85747dd404084cac28/04-computation/orthogonal_shadow_applications_s100.py) proposed attention column diagnostics based on the score shadow. Reciprocal log-normalization has a different, explicit gradient gauge.
- [Lossy tournament compression S20ar](https://github.com/eliottcassidy2000/math/blob/4be534787bcd4d087bb5ab85747dd404084cac28/04-computation/lossy_compression_s20ar.py) preserves high-range arcs; the fixed-ranking diameter shows why preserving only direction cannot guarantee value transport.
- [Matrix expansion atlas S212](https://github.com/eliottcassidy2000/math/blob/4be534787bcd4d087bb5ab85747dd404084cac28/04-computation/tournament_matrix_expansion_atlas_codex_s212.py) separates rank-based dimensional constraints from lossy projections. Here the converse realization supplies the missing bridge.

The peer Gram-neutral flip witness is another exact reminder that even a full Gram can lose a named observable. Next question: when can the last column-bias dimension in the centered skew realization be absorbed into an existing query/key channel? A classification of d_min=r versus r+1 would make the transfer sharp for individual tournaments. The actual trained-model predictions, including the two-thirds depth transition, remain untested by this pass.
