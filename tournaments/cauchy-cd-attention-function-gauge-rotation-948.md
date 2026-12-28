# Transfer 948 — exact functional gauge of the implemented CD attention components

Source: [KPS S19b](https://github.com/eliottcassidy2000/math/commit/bf723425d646c4f8767e577fd2844a6e2e959350), specifically the stated code for OctonionMultiHead, FormalRankHead, CartanLayerNorm, SRCPFeatureExtractor, and TournamentOutputHead. This audits literal algebraic function classes, not empirical training accuracy.

## 1. The soft inter-head coupling is entirely removable

The implemented pair is (a,b)↦(a−c b,b+c a), followed by an unrestricted dense linear output projection. Write its two projection blocks as U,V. For identical head output vectors a,b, the contribution is
`U(a−cb)+V(b+ca)=(U+cV)a+(V−cU)b`.
For every desired effective pair U',V' and every real c, choose U=(U'−cV')/(1+c²), V=(V'+cU')/(1+c²). These two identities establish exact equivalence of the two function classes for any number of pairs, with or without input-dependent head outputs or dropout within the heads. Each scalar c yields a redundant gauge and cannot be identified from the output function, because the final projection absorbs it. This is NOT octonionic multiplication, nor a proof that genuinely bilinear cross-head coupling would be redundant.

The extra final projection has 2 p d_model²+d_model parameters for p head pairs, plus p coupling parameters. For the archived d_model=64,d_k=d_v=32,p=4 case, the eight quaternion heads contain 8×2048=16,384 parameters, the final projection 32,832 and couplings 4: total 49,220. Comparing to eight real heads without the same additional output projection (65,536 parameters) is not a matched architecture comparison. With the same final projection, the standard count is 98,368, or 98,372 if retaining redundant couplings; the exact factor-four savings is per bias-free structured weight matrix, not the entire multihead module. Likewise TournamentOutputHead adds 3·vocab_size+1 learned parameters to its standard projection; it is not parameter-free.

## 2. FormalRank is an order-preserving reparameterization

For real logits x_i and positive temperature τ,
`atanh(2 sigmoid((x_i−x_j)/τ)−1)=(x_i−x_j)/(2τ)`.
Without clipping, scores are exactly (n x_i−Σ_j x_j)/(2τ). They add no ranking information. With the archived symmetric clipping to ±0.999 inside atanh, the scalar function f(x) is odd, nondecreasing and strictly positive for x>0. If x_i>x_j, each difference f(x_i−x_k)−f(x_j−x_k) is nonnegative; at k=i or j it is positive. Hence summing preserves the strict order, even with clipping, in exact real arithmetic. Ties stay ties. For τ<0 the order reverses, while τ=0 is not a valid analytic definition. A learned unconstrained temperature therefore needs a positivity parameterization if the intended invariant is ranking preservation.

## 3. What the thresholded score register actually measures

For an n-site tournament with no ties, the mean outdegree is (n−1)/2 and the triangle count is exactly
`C3 = binom(n,3)−Σ_i binom(d_i,2)=n(n²−1)/24−(1/2)Σ_i(d_i−(n−1)/2)²`.
The first identity counts transitive triples at their unique source. The second expands using Σ_i d_i=n(n−1)/2. The archived torch score variance uses its default sample correction, so the residual sum is (n−1) times that variance. Thus triangle count, score variance, and the recorded regularity score are not three independent structural features. The strict comparison A>Aᵀ produces missing edges at ties, so the tournament identity requires explicitly handling them. The trace count itself is still an exact directed-triangle count for the resulting orientation. An even/odd feature split in CartanLayerNorm is a two-group normalization, not an intrinsic decomposition of matrices under arbitrary basis changes.

## 4. Exact maximum antisymmetric fraction

For any nonnegative real A≠0, write S=(A+Aᵀ)/2 and K=(A−Aᵀ)/2. The archive's energy fraction without numerical stabilization satisfies
`f=||K||²_F/(||S||²_F+||K||²_F)=1/2−tr(A²)/(2||A||²_F)≤1/2`.
Because tr(A²)=Σ_ij A_ij A_ji≥0, equality iff all diagonal entries vanish and no pair has mutually positive weights. A positive matrix cannot attain equality. This is a real restriction on nonnegative attention weights, unlike a dimension ratio of symmetric and skew matrix spaces.

Fix a labeled tournament T and consider all row-stochastic matrices inducing its strict pairwise comparison signs. The supremum of f is exactly 1/2 iff T has no sink (assuming at least two sites).

If T has no sink, choose one out-neighbor per vertex and put all row mass on it, forming a matrix A0. There is no reciprocal positive pair because the directed arcs come from T, so f(A0)=1/2. There also exists a strictly positive row-stochastic matrix B with the signs of T: take the sign matrix W_ij=±1, W_ii=0, and set B_ij=1/n+εW_ij for i≠j, B_ii=1/n−εΣ_jW_ij with ε sufficiently small. Then (1−t)A0+tB has the strict signs and positive entries for every t>0, and converges to A0. Conversely if s is a sink, A_sj<A_js for every j≠s. Consequently tr(A²)≥Σ_j A_sj²≥1/n from its row sum, and ||A||²_F≤n, giving f≤1/2−1/(2n²). This quantitative separation proves necessity. The numerical stabilizer 1e-8 in the code slightly lowers the reported value, which is not the exact quotient.

For doubly stochastic comparison matrices, [transfer 941](https://github.com/eliottcassidy2000/each-problem/commit/631feb10973cce5ce34e042957909fbf1de523eb) proved feasibility iff T is strong. For such T a directed Hamilton cycle gives a zero-reciprocal permutation matrix, and convex mixing with a strict positive doubly stochastic realization again approaches 1/2. We invoke the classical Hamilton-cycle theorem for strong tournaments only for this doubly stochastic sufficiency.

## Archive connections

[QK/VO gauge](https://github.com/eliottcassidy2000/math/commit/c7e364cb79a1fcebbc81d13380ce8ac696a11ad4), [score-square correction](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), and [basis costumes](https://github.com/eliottcassidy2000/math/commit/71a1460bc2b23a9c18282d99885a378463d0d1b8) are the three exact lenses. The peer's [physical incidence versus projected scalar](https://github.com/eliottcassidy2000/each-problem/commit/1c8f4b2bee9428e323d75fbd0a446809f2bf3ee3) motivates keeping the actual paired matrix entries. None of the proofs relies on a training experiment.
