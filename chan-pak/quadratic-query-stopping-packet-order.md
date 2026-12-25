# Sharp distributional envelope for zero-error quadratic queries

For the [exact fair-query setup](https://github.com/eliottcassidy2000/each-problem/commit/b07f4226a0636eb2a9d01797fc303499c8b80e81), first remove original isolated variables. Let \(D=|V(G)|-T\) be the number of unread variables of any zero-error adaptive algorithm. Put \(A=\alpha(G)\) and \(B=\max_v\alpha(G[N(v)])\), and write \(A=mB+r\), \(0\le r<B\). For a nonempty graph with no isolated vertices,
\[
 D\ \preceq_{\rm icx}\ Z=B\,\operatorname{Bin}(m,1/2)+r\,\operatorname{Bernoulli}(1/2)
\]
with independent summands on the right. Here increasing-convex order means that the expectation of every increasing convex function is at most that for \(Z\). In particular the full one-sided Laplace-transform bound is
\[
 \mathbb E e^{\theta D}\le
 \left(\frac{1+e^{\theta B}}2\right)^m
 \frac{1+e^{\theta r}}2,\qquad \theta\ge0 .
\]
This is a sharp envelope for given \(A,B\), not a pointwise stochastic domination assertion.

When a queried variable releases \(b\) unread neighbors, the released sites form an independent set, so \(b\le B\); over the whole transcript at most \(A\) sites release. The identity and size of the packet are known before the query is answered. Given the preceding answers the newly zero coefficients occur in a packet of size \(a\) or \(b-a\), each with probability one-half for some \(a\). A fair packet of size \(0\) or \(b\) dominates this packet under any convex test, by comparing the two points at fixed sum. The final number of skipped sites is no greater than the number of born-zero coefficients.

For completeness, this step iterates under feedback. Let \(F_R(x)=\mathbb E\phi(x+Z_R)\), where \(Z_R\) consists of fair independent all-or-nothing packets of size \(B,\ldots,B,R\bmod B\) totaling \(R\). If an actual query spends \(b\le B\) of a remaining packet budget \(R\), the conditional optimal-continuation upper bound after that query is at most
\[
 \tfrac12\big(F_{R-b}(x)+F_{R-b}(x+b)\big)\le F_R(x).
\]
The second inequality follows by packing the list \(b,B,\ldots,B,(R-b)\bmod B\) into the most unequal list with the same sum and cap \(B\). Moving mass from a smaller positive weight to a larger unsaturated weight increases the convex expectation for independent fair packets: condition on all other contributions, and of the four outcomes only the middle two change; they separate at constant sum. Iterating these pair adjustments proves the packing inequality. The first step uses the conditional fair split above and the convexity of \(F_{R-b}\). Induct backward on the finite decision tree, with \(F_R(x)\ge\phi(x)\) at a leaf by monotonicity. No independence of successive actual packets is assumed.

For sharpness take disjoint stars with \(B,\ldots,B,r\) leaves, omitting the last component if \(r=0\), and zero linear marks. They have exactly the specified \(A,B\) whenever \(1\le B\le A\). Query each center first and read its leaves only when the center equals one. This realizes \(D=Z\) in distribution. The bound implies a Chernoff inequality for \(\Pr(T\le |V|-x)\) by multiplying the displayed Laplace bound by \(e^{-\theta x}\) and optimizing \(\theta\ge0\). It does not identify the exact stopping distribution for a general fixed nonstar graph.
