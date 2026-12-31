# Weighted sparse SCC banks: exact rectangle criterion and asymmetric law

In the independent named repair-chord bank, let q_ij be the probability of at least one eligible chord between components i<j; write I_ij=-log(1-q_ij). For w_ij independent copies with probability q, I_ij=w_ij(-log(1-q)). Every chosen chord covers cuts i,...,j−1. K denotes the minimum cover size, infinity on failure.

Condition on the direct chord 1→r absent. Expose only the two endpoint banks. Let R be the farthest endpoint from 1 (R=1 if empty) and L the earliest source into r (L=r if empty). They are independent:
    P(R<=u)=exp(-sum_{u<j<r}I_1j)
    P(L>u)=exp(-sum_{1<i<=u}I_ir).
Either endpoint empty forces failure. If neither is empty and R>=L, K=2. Otherwise, 1<R<L<r, and K<=3 iff an independent interior chord lies in [2,R]×[L,r−1]. Necessity follows because the first interval begins at 1, last ends at r, and the middle interval must connect their coverage. Sufficiency is immediate. Thus the exact conditional probability K>3 on this gap event is exp(-J(R,L)), where
    J(R,L)=sum_{i=2}^R sum_{j=L}^{r−1} I_ij.
This counts all finite K>=4 and extra failures together. The direct chord, when present, gives K=1.

The necessary and sufficient condition for endpoint-nonempty K>3 to vanish asymptotically (conditional on no direct chord) is E[1_{1<R<L<r} exp(-J(R,L))]→0, equivalently for each finite M, P(1<R<L<r and J<=M)→0. For the equivalence bound exp(-J) below by exp(-M) on that event and above by exp(-M) on its complement. A sufficient finite criterion uses short endpoint collars of width h: if nonempty short endpoint events have total probability <=epsilon and all remaining gap rectangles have intensity >=J_min, the exceptional mass is <=epsilon+exp(-J_min). A global average intensity alone is insufficient.

## Rank-one size weights and sharp log tail

For the full protected chord bank take w_ij=b_i b_j−delta_ij, with delta_ij=1 precisely for an eligible fixed-spine seam. Suppose b_1=A and b_r=B are fixed positive integers, 1<=b_i<=M for interiors, and C_r=sum_{i=2}^{r−1} b_i satisfies C_r/r→mu>0. Draw each eligible chord with probability c/r, c>0. Set a=c A mu, b=c B mu. In the cumulative interior-weight coordinate u, the farthest endpoint CDF converges to exp(-a(1-u)) including mass exp(-a) at empty, and the earliest incoming survival converges to exp(-bu) including mass exp(-b) at empty; exact endpoint products give these directly, since max b_i=O(1) and each spine correction is at most one. Conditioned on no direct chord, the endpoint draws are independent. The limiting law is
    P1=0,
    P2=integral_0^1 a exp(-a(1-u))(1-exp(-bu)) du
      =1-exp(-a)-a(exp(-b)-exp(-a))/(a-b) if a!=b,
      =1-(1+a)exp(-a) if a=b,
    P_infinity=exp(-a)+exp(-b)-exp(-a-b),
    P3=(1-exp(-a))(1-exp(-b))-P2,
    P(K finite >=4)=0.
The P2 formula is symmetric by algebra.

The crude rectangle rate is O(sqrt(log r/r)) with width h=ceil(sqrt(C r log r)), endpoint short-event cost O(h/r), and interior intensity at least -log(1-c/r)((h−1)^2−1). Without any rate on C_r/r, a sharper tail asymptotic still holds:
    P(4<=K<infinity)= (c A B exp(-a_r-b_r)) (log r)/r + O(1/r),
    a_r=A c C_r/r, b_r=B c C_r/r.
In particular the equivalent constant is c A B exp(-a-b), recovering the equal-weight unweighted peer formula.

Proof: condition on no direct chord; endpoint mass at R=i and L=j, i<j (2<=i<j<=r−1), is
    (1-(1-q)^w_1i)(1-(1-q)^w_jr)
      (1-q)^(sum_{k>i,k<r} w_1k + sum_{1<k<j}w_kr).
Write x_i=sum_{k=2}^i b_k, y_j=sum_{k=j}^{r−1} b_k. Rectangle weight is x_i y_j−O(1) (at most one seam crosses a disjoint pair of collars). Uniformly the factors are
    q² A B b_i b_j exp(-a_r-b_r) exp(lambda(A x_i+B y_j)) exp(-lambda x_i y_j)(1+O(1/r))
with lambda=-log(1-q), except the endpoint seam cases i=2 or j=r−1, whose total contribution is O(1/r). Replacing exp(lambda(A x+B y)) by 1 introduces O(1/r) in probability: its difference is O((x+y)/r) because x,y<=Mr; the weighted double sum (x+y) exp(-lambda xy) is O(r²), by summing y geometrically and using bounded weight increments (or integrating its decreasing exponential). The remaining weighted sum over i<j is
    sum b_i b_j exp(-lambda x_i y_j) = lambda^-1 log r + O(r).
Indeed the x_i,y_j are right endpoints of a partition of [0,C_r] with widths between 1 and M. The sum over the square differs from the corresponding integral by O(r): for a separately decreasing function bounded by 1, upper and lower rectangular Riemann sums differ by at most 2 M C_r by telescoping in each coordinate. Removing the triangle x+y>=C_r has integral O(r) since at least one coordinate >=C_r/2 and the other integrates against exp(-lambda C_r v/2); discretization changes the boundary by O(r). The square integral is lambda^-1 integral_0^(lambda C_r²) (1-exp(-u))/u du =lambda^-1 log r+O(r). The direct chord absence factor is 1+O(1/r). This establishes the exact endpoint-nonempty K>3 tail, including internal failure.

Finally bound extra failure from an unbridged internal cut k. For k<=r/2, its eligible crossing-bank size is >=k(r-k)-1 (all b_i>=1). Conditional on that cut empty, the endpoint-left chord must lie within its first k vertices, with probability O(kq), independent of the missing crossing bank. Hence sum over k<=r/2 is O(sum k q exp(-c k/2))=O(1/r); reflect for the other half. Subtract extra failures. All constants depend only on c,A,B,M.

Counterexample to a scalar intensity test: retain the same endpoint banks but set all interior probabilities zero. P1 and P2 agree while P3=0 and the former third-step atom moves to failure. The marked rectangle, not the average, is the necessary register.

This is a fixed-decomposition independent repair-bank theorem, not an assumption of independent physical SCCs or a proof of Chan–Pak.
