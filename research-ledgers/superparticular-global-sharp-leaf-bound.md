# The legal-tree leaf bound is sharp even among unrestricted products

This answers the question in [the Mersenne factor-length and legal-tree ledger](https://github.com/eliottcassidy2000/each-problem/commit/39a1cd95faa019a3ad171ebecc7c474f21be2e47). Let \(c\ge1\) be integral and \(p=c+1\). If exactly k positive-index factors \(R_a=(a+1)/a\) multiply to \(R_c\), then
\[
 \max a_i\le p^{2^{k-1}}-1.
\]
There is **no assumption of legal intermediate bracketing**. The sorted equality case is unique: \(p,p^2,p^4,\ldots,p^{2^{k-2}},p^{2^{k-1}}-1\) for k≥2, and the single label c for k=1.

Here is the stronger statement behind the bound. Among products of r factors strictly below \(T=R_c=p/c\), the unique largest (up to order) is
\[
 G_r=\prod_{i=1}^r R_{p^{2^{i-1}}}
     =T(1-p^{-2^r}).
\]
Let \(b_i=p^{2^{i-1}}\) be the greedy labels and write sorted log increments
\[
 x_i=\log R_{a_i},\quad y_i=\log R_{b_i}
\]
in nonincreasing order. Suppose j is the first index where the actual prefix exceeds \(G_j\). The first \(j-1\) sums of x are no greater than the corresponding sums of y, and the j-th sum is strictly greater. Decrease just \(x_j\) to make the j-th sums equal. This is possible with a positive last coordinate because the preceding actual sum is no greater than \(\sum_{i<j}y_i\) and \(y_j>0\). The adjusted vector is still sorted, and is majorized by \((y_1,\ldots,y_j)\).

Apply the convex decreasing function \(f(x)=-\log(e^x-1)\). By majorization and then restoring the actual last coordinate,
\[
 \sum_{i=1}^j\log a_i
 =\sum_{i=1}^j f(x_i)
 \le\sum_{i=1}^j f(y_i)
 =\log\prod_{i=1}^j b_i.
\]
On the other hand a product \(P_j=\prod_{i\le j}(a_i+1)/a_i<T\) has
\[
 T-P_j\ge \frac1{c\prod_{i\le j}a_i}
 \ge\frac1{c\prod_{i\le j}b_i}
 =T-G_j .
\]
The first inequality just counts a positive integer numerator over the unreduced denominator. This contradicts the first crossing. If a prefix equals \(G_j\), no last-coordinate adjustment is needed; strict convexity and the same denominator inequality force equality of the sorted vectors. Thus the extremal prefix is unique.

In an exact k-factor product the first k−1 factors form a strictly smaller product than T, so their maximum is \(G_{k-1}\). The final ratio is at least \(T/G_{k-1}=R_{p^{2^{k-1}}-1}\), and the map \(a\mapsto R_a\) decreases. Its unique equality witness is the greedy prefix plus the stated last factor. Hence illegal intermediate trees do not increase the largest possible leaf; they can still increase the number of realizations.

The sharp gap argument uses the numerator-one residual specifically for a superparticular target. It does not assert that greedy minimizes length for general rational or integer targets, nor does it sharpen the coefficient in the Mersenne overhead by itself.
