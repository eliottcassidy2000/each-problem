# All binary shared-root words separated by a one-tail observer

Archive [S264 shared-root fusion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session264_constructive_20261111/fusion/PROOF.md) proves a context-robust adjacent sorting switch and ab+1 distinct counts at fixed inventory, but leaves all-word injectivity open. Here two short observations suffice for all words; one explicit transitive root-sink tail turns them into a single lossless scalar at cost about 3.222n additional vertices. No claim of injectivity of unpadded H at every length.

Use the two source pointed modules A,B of size6, with H=29,h=9,Q=84,d=4,e=5 and U_A=52,U_B=50,V_A=41,V_B=43. Let W be a shared-root fusion word of n>=1 factors, with actual order 5n+1. Write rho=84/9=28/3 and b_i=U_i−9 in {43,41}. By the source matrix law,
```
h_W=9^n, Q_W=84^n, d_W=4·9^(n−1),
U_W=h_W+9^(n−1) sum_(i=1)^n b_i rho^(n−i).
```
If two words first differ at i, their U difference has the sign of the first difference: the leading digit gap 2 rho^(n−i) dominates the sum of all tails, bounded by 2rho^(n−i)/(rho−1). In particular all 2^n U values distinct with minimum separation at least (44/25)9^(n−1). (The bound is conservative; last-place separation is 2·9^(n−1).)

Let R_k be the transitive pointed tournament on k nonroot vertices with root last, k>=1. Then H_R=h_R=1, V_R=2^k, e_R=0. The latter follows since every subset of the k nonroot vertices gives exactly one root-ending path and complementary Hamilton path, so signed parity sums cancel. Source F1 therefore gives the literal count
```
H(W⋆R_k)=H(W)+(U_W-h_W)(2^k-1)+(h_W-d_W).
```
For k=1, the difference H(W⋆R_1)-H(W) precisely equals U_W-d_W. Hence two physical H observations (only one extra vertex) recover the whole word, by ordinary lexicographic digit separation, with known n. No need for a permanently retained full matrix.

**One-query encoding.** The source triangular matrix law yields the positive normalized bound
```
H(W)/9^n = 1+20n/9+20(n-1)/81+
  sum_(i<j) (U_i-9)(V_j-9)/81 * rho^(j-i-1)
 <= 1+20n/9+20(n-1)/81 + (43*34/81)rho^n/(rho-1)^2
 < 2rho^n.
```
The first equality follows by multiplying the matrices; parity channel gives exactly 20/81 per adjacent seam because k(T)=0. The last inequality uses rho>9 and (43*34/81)/(rho-1)^2<1 and 1+20n/9+20(n-1)/81<rho^n, n>=1 (direct n=1 then induction). Thus every H lies in (0,2·84^n).

Choose k=ceil(n log2(28/3))+4. Then 2^k−1 > (225/22)rho^n = 2·84^n / [(44/25)9^(n−1)]. The U contribution to H(W⋆R_k) between any two words strictly dominates the entire possible original H difference. It follows that the padded Hamilton counts strictly follow the word lexicographic order (A high digit, B low digit). All 2^n are distinct, at actual order 5n+1+k <= (5+log2(28/3))n+6. This also gives binom(n,a) distinct counts at fixed inventory a of A: no scope restriction to one adjacent-sort path.

The encoder is exact and invertible at known n: binary search the lexicographic word index, evaluating the eight-integer source matrix product followed by R_k. Its monotonicity supplies membership and reconstruction of a physical tournament, not coverage of arbitrary odd totals. k may equivalently be chosen by repeated exact integer comparisons avoiding floating logs.

Finite controls by literal matrix arithmetic (not re-enumeration of large Hamilton path sets): for all binary words through length16, unpadded H gives 2,4,...,65536 distinct counts from length2 onward; H(W⋆R_1) gives all 2^n at every n<=16. Those are interesting tests only, not used to claim unbounded one-vertex sufficiency. The padded theorem is all-order.

Cross-links: S263's guarded single-count radix continuation, S262's ordinary cover/ordinal queue trade, and S264's square-zero two-return selector dipole. This new observer is a literal transitive root-sink, not an arbitrary sign/linear combination. Its low-cost two-query option distinguishes the full word even when unmarked cover profiles and scalar inventories coincide.
