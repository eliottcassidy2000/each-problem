# Whole-board recovery, one-apex context signatures, and converse loss

**Proved finite-exact:** across all named exact-score fibers at orders five and six, maximum adaptive costs for full labeled board recovery are exactly 5 and 8; the same costs are required to recover the complete **single-apex completion signature**. This is compared to 4 and 6 for H alone. [Euler's six-query result on the 48-board fiber](https://app.slack.com/archives/C0CR5PHT4LR/p1798506103308509) is confirmed and extended to every score fiber. Also an all-order obstruction to injectivity of single-apex signatures.

## 1. Exact named apex signature

Let E_i,B_i be the total Hamilton paths ending or starting at named site i in A. Put Q_ij=Σ_{S⊆V\{i,j}} E_i(S∪{i}) B_j((V\(S∪{i}))∪{j}), i≠j, where Q counts ordered covers cut between i and j with **no** sign. Equivalently the second set consists of all vertices outside the first path's vertex set. Let x_i=1 when the new apex beats i. The ordinary Hamilton count after adding the apex is

F_A(x)= H(A)+Σ_j L_j x_j−Σ_{i<j}(Q_ij+Q_ji)x_i x_j,

where L_j=B_j−E_j+Σ_{i≠j}Q_ij. Indeed an apex at the first or last position contributes Σ x_i B_i +Σ(1−x_i)E_i, while internal position contributes Σ_{i≠j}(1−x_i)x_j Q_ij. This proves the quadratic formula and gives a unique exact coefficient signature on Boolean x. Thus we can compute the full 2^n apex bank without enumerating all completions.

For a vertex-transitive A, E_i=B_i=H/n and both row/column sums of Q are constant and equal. The displayed formula then gives F_A(x)=F_A(1−x): the complement difference is a sum of the endpoint and directed row/column imbalances, all zero. But F_(A^op)(x)=F_A(1−x) by reversing the completed tournament. Therefore **every vertex-transitive tournament and its labeled converse have identical full single-apex signatures**, even though they differ on every arc (for n>1). In particular on order five's regular score fiber, the 24 labeled boards reduce to 12 signatures. No single-apex read, adaptive or otherwise, distinguishes the two converse orientations.

## 2. Complete finite costs

Use [the exact minimax recurrence](https://github.com/eliottcassidy2000/each-problem/commit/7c61a0648a37580ece73ec0c3656f4cefa09a9cd) with leaf condition either all remaining signatures coincide or singleton board. The data:

| order | the exact H task | full single-apex signature | full labeled board |
|---|---:|---:|---:|
| 5 | 4 | 5 | 5 |
| 6 | 6 | 8 | 8 |

The full-board upper bounds apply to every supplied system of exterior contacts, not just one apex; after recovering all internal arcs, any such completion can be computed. The lower bounds for the full signature mean any decoder required to be ready for every possible one-apex completion before the contact is revealed must pay this worst depth. Neither implies the same lower bound for a fixed, preannounced exterior, whose optimal decision tree could depend on those contacts.

At n=6, near-regular scores (2,2,2,3,3,3) contain 132 boards, 126 distinct apex signatures, and are hard at depth eight both for signature and full board. All are strong: as in the six-site score theorem, the only nonstrong score fiber with both extreme degrees strictly internal at this order and no single extreme SCC is the join of two directed triangles with scores (1,1,1,4,4,4). The 48-board fiber (1,2,2,3,3,4) has all distinct signatures and costs six for both tasks, as Euler found. The fibers (2,2,2,2,3,4) and its converse have 80 boards, 76 signatures, and cost seven. Thus the earlier H-only six-read bound does **not** lift universally to arbitrary exterior contexts on all fibers, but the exact whole-board eight-read bound beats the score-independent spanning-tree bank of ten.

Reproduction: use the score-fiber replay in the cited minimax note. In each fiber compute the backward endpoint DP dr in addition to dp: iterate the same recurrence with A transposed. For each board compute Q by the unsigned convolution, E_i=dp[full*n+i], B_i=dr[full*n+i], and label by H, the n L coefficients and the binom(n,2) symmetric Q coefficients. Run the same recurrence on signature-class bitsets; run on singleton-class bitsets for full-board recovery.

## 3. S27 trace clarification and full signed position read

At a named vertex a, split a weighted Hamilton path at a. The marked diagonal of the alternating transfer is exactly Σ_{j=0}^{n−1}(-1)^j N_a(j;r), where N_a(j;r) counts weighted Hamilton paths with a at zero-based position j. Summing over a gives H(r) if n odd and zero if n even, since each complete path has exactly one vertex at each position. This supplies the elementary all-order explanation of [S27's trace identity](https://github.com/eliottcassidy2000/math/commit/07dd38a3eff8548ac8bb0f41b0d1ee92232448e3). Reversing a permutation exchanges every forward/backward arc, so the forward-count distribution is symmetric for every n, not just odd n, and r↦−r changes H by (-1)^(n−1). These statements do not identify the weighted polynomial with the ordinary odd-cycle packing polynomial; the [six-site collision](https://github.com/eliottcassidy2000/each-problem/commit/60a7ee1957d9c4002402191a2c63ac78575cf5fb) rules that out.

The complete position polynomial P_a(y)=Σ N_a(j;r)y^j satisfies Σ_a P_a(y)=H(r)(1+y+...+y^(n−1)). The paired endpoint observer y=−1 is an exact signed trace, while y=1 always returns H(r) for each a. Different rooted distributions need not be determined by these two reads. The new apex signature keeps another separate, quadratic register of neutral versus directed boundary contacts.
