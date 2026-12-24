# Paley deletion heredity eventually fails, uniformly after o(q) deletions

Pass 303/5413, actual39 raw40, [KPS S18e](https://github.com/eliottcassidy2000/math/commit/a0d23080d44c9118924cf599b7853e7f02d9bbc0). The archive T097 conjectures that deleting a vertex of Paley(q) always gives a Hamilton maximizer of order q−1, based on q=3,7. The q11 case indeed matches the archived maximum 15745. But the asymptotic mechanism from [Divoux–Wang](https://arxiv.org/html/2610.23755v1) disproves eventual hereditary maximality, and is stable under arbitrary sublinear vertex deletions.

## Uniform deletion theorem (deduction from Divoux–Wang)

Let T=P(q), q≡3 mod4 a prime power; let U be ANY set of k=o(q) vertices, and T'=T−U of order N=q−k. Then
  H(T') / (N!/2^{N−1}) → e
uniformly over such sets (more precisely for any prescribed bound k≤k(q)=o(q)). Since the [Divoux–Wang Theorem 1.4](https://arxiv.org/html/2610.23755v1#Thmtheorem1.4) establishes an extremal ratio cosh(1)/cos(1)>e, ALL such Paley deletions eventually fail to maximize H. This applies even to a single deletion and to the undeleted family. The conclusion is a deduction from an existing preprint, not a new extremal theorem.

Proof. Use signed skew adjacency S of P(q), satisfying S1=0 and SSᵀ=qI−J (elementary quadratic character correlation). Write S' for its retained principal submatrix. Then ||S'||op≤√q, and the row imbalance S'1 is −S[retained,U]1, with l² norm ≤√(qk), and l∞ norm ≤k. These are the key uniform estimates: crude k per row would only allow k=o(√q) for the scaling-cost argument; the full Paley spectrum permits k=o(q).

Adjoin a weighted apex and take M=N+1. Let K be S'/M with a zero row/column at the apex. Set Q=J_M+K where J_M denotes the all-1/M matrix (include diagonal 1/M, which never contributes to a Hamilton cycle of order >1). Q is nonnegative, has entries ≤2/M, total mass M, row and column defects u,v with l∞=o(1) and l²=O(√(qk)/M)=o(1). The second singular value of Q is at most ||K||op=o(1), and normalizing its row/column sums changes operator norm by o(1). Thus [Divoux–Wang Proposition 4.1](https://arxiv.org/html/2610.23755v1#S4.Prop1) supplies a doubly stochastic D=diag(e^x)Qdiag(e^y) with ||x||₂+||y||₂=o(1) and ||x||∞+||y||∞=o(1).

Let s=Σ_i(x_i+y_i). Taylor expansion of the total mass M gives 0=s+u·x+v·y+O(||x||₂²+||y||₂²)=s+o(1): hence s=o(1). Also ||D−Q||F=o(1) uniformly because Q has bounded Frobenius norm and the scaling factors converge uniformly to 1. Writing B=D−J_M, we have ||B−K||F=o(1), ||B||op=o(1), tr B=o(1) (the diagonal of Q is uniformly 1/M), and ||K||F²=N(N−1)/M²→1. Consequently tr B²→−1 and tr(BᵀB)→1. The convergent logarithm expansions give
  log det(I−B) → 1/2,
  −(1/2)log det(I−BᵀB) → 1/2,
using op norm o(1) and bounded Frobenius norm to bound all higher traces. Applying [Proposition 5.1](https://arxiv.org/html/2610.23755v1#S5.Prop1), M^M cyc(D)/(M−1)!→e; undoing row and column scaling multiplies by exp(−s)=1+o(1). Each weighted cycle through the apex uniquely corresponds to a Hamilton path on T', with weight 2^{N−1}/M^M. Thus M^M cyc(Q)/N!=H(T')/(N!/2^{N−1}), proving the result.

## Finite deletion values and first-order local obstruction

Exact subset DP counts Paley and cyclic interval tournament deletions of the same odd order:
| q | H(P(q)−0) | H(interval(q)−0) | interval minus Paley |
|---:|---:|---:|---:|
| 3 | 1 | 1 | 0 |
| 7 | 45 | 41 | -4 |
| 11 | 15745 | 14937 | -808 |
| 19 | 117266659317 | 115642276825 | -1624382492 |
At q11 Paley deletion agrees with the archive's quoted maximum at order10, but that global maximum is not independently reproved here. At q19 the interval deletion is still lower. Thus asymptotic comparison does not identify the first finite failure.

For q19 Paley deletion (18 sites), all 153 possible one-arc reversals strictly lower H. Use E(S,i) endpoint count and F(V−S,j) start count, W_ij=Σ E(S,i)F(V−S,j), as in the [marked apex register](https://github.com/eliottcassidy2000/each-problem/commit/bd562b702232f248cc3235260b2ae6a1bbc072bf). Reversing i→j changes H by W_ji−W_ij because paths using that arc are exactly decomposed at it. The least loss is 156015054 (18 arcs). Therefore this board is a strict local maximizer under any single reversal even though eventual global superiority of cyclic interval deletions is known. This local result is at q19 only; the exact first failing q remains open here.

Three archive lenses: [S18e Paley deletion](https://github.com/eliottcassidy2000/math/commit/a0d23080d44c9118924cf599b7853e7f02d9bbc0), [Paley primitive voltage](https://github.com/eliottcassidy2000/each-problem/commit/1834e9bcb8775cb5d7f19183be88dad61efb8e0a), [regular spectral determinant](https://github.com/eliottcassidy2000/each-problem/commit/5a5bcf3d50a59a9bad6d59107196af7f113a7582). The [weighted apex cross-link](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6) supplies the key normalization. Here the deleted-site count is allowed to grow to o(q) because the Paley singular values control the entire deleted-shore imbalance simultaneously.
