# S23: squarefree resolvent proves the FULL rooted symmetry, including all-order odd-cover factorization

Pinned source [opus Mar6 S23](https://github.com/eliottcassidy2000/math/commit/71579fb5f562b99036e0cb2111ca4b4cff644d82), audit rules out simple univariate cofactors and seeks telescoping proof of even-r parity. The correct determinant is a rank-one quotient over a squarefree multivariable ring, not a usual cofactor. This provides an independent short proof of all-order transfer symmetry, an entire rooted identity, and the exact weighted OCF exponential simultaneously.

## Squarefree framework

Let ordinary vertices U have variables x_i in R=Q[c,arc variables,x_i]/(x_i²) with all arc-weight constraints A_ij+A_ji=c for i≠j and A_ii=0. Let D=diag(x_i) and A_U abbreviation A. Put w=(I−DA)^(-1)D1, a finite polynomial because DA is nilpotent in R. Its i entry records weighted paths starting at i on U, counting each visited vertex by x. In particular h=1^t w=sum_{nonempty S⊆U} H_A(S) x_S, the ordinary weighted Hamilton-subset series. Define Q=1+c h (constant term1).

For any anchor a outside U, let E_a(x)=sum over S⊆U of weighted Hamilton paths through S ending at a, with S monomial and empty coefficient1, and B_a(x) similarly starting at a. These are literal rooted path partition functions; squarefree variables annihilate every non-simple walk. The resolvent gives
B_a(x)=1+A_(a,U) w;
E_a(-x)=1−A_(U,a)^t (I+D A^t)^(-1)D1.

## Rank-one removal and exact symmetry

Since D²=0,
(I+cD)(I+D A^t)=I−DA+cD11^t.
Multiplying the vector D1 by I+cD leaves it unchanged, so the rank-one inverse update gives
(I+D A^t)^(-1)D1 = w/(1+c1^t w)=w/Q.
Also A_(U,a)^t=c1^t−A_(a,U). Substitute:
E_a(-x)=1−[c h−A_(a,U)w]/Q=B_a(x)/Q.
Thus exactly, in the FULL squarefree series,
**Q(x) E_a(-x)=B_a(x).**

No coefficient summation or probabilistic argument is needed for symmetry. For any distinct a,b outside U,
E_a(-x) B_b(x)=B_a(x)B_b(x)/Q=E_b(-x) B_a(x).
Extract x_U to obtain the historical transfer matrix identity. This proves simultaneously its signed subset identities on every subboard. More generally for any named root bank R0 disjoint from U and any subset L of left roots, the signed multipath partition function
prod_(a in L) E_a(-x) prod_(b in R0 minus L) B_b(x)
equals Q^(-|L|) prod_(root a)B_a(x).
It depends on the NUMBER of left roots, never which named roots are placed left. Signed weights are determined by the actual ordinary U vertex count on left paths. This is an all-order strengthening of the path-forest parity law, not a statement that individual unsigned endpoint registers are interchangeable.

For homogeneous weights A=r(J-I)+S with S skew and c=2r, simultaneous reversal S→−S multiplies the extracted two-root transfer by (-1)^|U| by path reversal and subset relabeling; symmetry established above closes the last parity gap, hence only even powers of r appear at fixed total degree |U|. No assumed regularity is involved.

## Determinantal form, and weighted odd-cycle cover from the SAME quotient

By the rank-one determinant lemma,
Q=det(I−DA+cD11^t)/det(I−DA)
 = det(I+cD) det(I+D A^t)/det(I−DA)
 = prod_i(1+c x_i) det(I+DA)/det(I−DA).
Here determinant transforms across transpose and cyclic matrix product; all denominators have unit constant term. This is the exact multivariate walk GF correction, not a univariate cofactor. It implies Q(x)Q(-x)=1 because det(I+cD)det(I−cD)=1 and the determinant ratios cancel.

Taking formal log in the nilpotent ideal gives
log Q=c Σ_i x_i + 2 Σ_(k odd>=3) tr((DA)^k)/k.
Each nonzero squarefree closed walk is a directed simple cycle, counted k times by choice of starting vertex. Hence
1+c Σ_{S nonempty} H(S)x_S = exp(c Σ_i x_i + 2 Σ_(odd directed cycles C) wt(C)x_(vertices C)).
Extracting any nonempty support gives the weighted odd-cycle-cover expansion with singleton factor c and directed odd-cycle weight 2wt(C). This matches the tournament OCF at c=1. It also explains the divisibility cancellation at c=0: pairs of odd cycles reverse with opposite product when A is skew, while Q=1; the polynomial identity remains valid without ever dividing by c. The inverse identity Q(x)Q(-x)=1 expresses all smaller-support alternating Hamilton convolution identities at once.

## Exact replay

Tested 64 deterministic integer-weight charts with c varying from -2 to2, four ordinary sites, three named anchors. For each chart compute the rooted subset sums by endpoint DP, H(U) similarly by unrestricted starts; Q has coefficient1 at empty and cH(S) otherwise. Multiply signed E by Q via disjoint subset convolution and compare to B on every subset: 3,072 exact coefficient checks, no failures. Both zero and negative c are included.

Roots S23 cofactor obstruction, S20 univariate spectral recovery, S22 parity audit, S292 odd-block exponential, S283 named multipath transfer. Peer [S195 factorial Smith cover observer](https://github.com/eliottcassidy2000/each-problem/commit/b3138758a4c59a43a9e5efaa3aa8564cffb55cfc) recovers the entire cover register with physical ears; our squarefree quotient explains why joint rooted information has much richer structure than the univariate determinant. Peer [all-partition balanced seam census](https://github.com/eliottcassidy2000/each-problem/commit/d649254cfe67570bc597d42e8847e034b0791a2e) closes the exact order-nine 5:4 question; this resolvent theorem is a different avenue for keeping actual marked support. It proves symmetry and OCF, not unrestricted Hamilton-count coverage.
