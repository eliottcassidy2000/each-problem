# Transitive switch classes: the Hamilton mod-four radical is period four

Let \(T_n\) be the transitive tournament on \(0,\ldots,n-1\), \(n\ge3\), and \(x_i\) the named vertex switch bits. For \(Q(x)=(H(T_n^x)-1)/2\bmod2\), the polar matrix is the circulant \(S^2+S^{-2}\), with \(S\) the cyclic shift. Its radical is exactly the sequences \(x_{i+4}=x_i\) on \(\mathbb Z/n\); the rank is \(n-\gcd(n,4)\). At order four the two matrices cancel and the rank is zero.

Here is the coefficient derivation. Work over \(\mathbf F_2[z_i]/(z_i^2)\), set \(Z=\operatorname{diag}(z_i)\), \(N=(I+ZA)^{-1}Z\), \(q=N\mathbf1\), \(u=\mathbf1^\top q\), and \(E=\sum_i z_i\partial_{z_i}\). The determinant is the product of \(1+z_C\) over simple directed cycles \(C\), by the disjoint-cycle expansion. Its logarithmic derivative under \(E\) gives the sum of odd cycle monomials. Thus the sum of the coefficients of this logarithmic derivative is \(Q\), by the [Grinberg–Stanley mod-four identity](https://arxiv.org/abs/2307.05569).

Writing \(w=x^\top q\), \(v=\mathbf1^\top Nx\), \(t=x^\top Nx\), we have \(N+N^\top=q q^\top\): one may multiply the claimed identity on the left by \(I+ZA\) and the right by \(I+A^\top Z\), then use \(A+A^\top=I+J\) and \(Z^2=0\). Hence \(v+w=uw\), \(vw=0\), and the two-column determinant lemma makes the switched determinant ratio \(1+\rho\), where \(\rho=u(w+t)\). Since \(u^2=(w+t)^2=0\), the logarithmic derivative changes by \(E\rho\), as \(\rho E\rho=0\). In particular the polar entry \(ij\) is the sum of the odd-degree coefficients of \(u q_i q_j\).

For \(T_n\), each subset gives a unique forward path, so \(q_i=z_i\prod_{k>i}(1+z_k)\) and \(u=\prod_k(1+z_k)+1\). For \(i<j\) this gives
\[
u q_iq_j=z_i z_j\left(\prod_{k<i\ {\rm or}\ k>j}(1+z_k)+\prod_{i<k<j}(1+z_k)\right).
\]
The parity of the odd subsets of a set is one precisely when that set has size one. Thus \(B_{ij}=[j-i=2]+[j-i=n-2]\), as claimed.

The constant term is zero. For a singleton \(i\), the odd cycles go through \(i\), select nonempty subsets of both old sides, and follow their unique order. Thus the linear coefficient is \([2\le i\le n-3]+[n=3,\ i=1]\): two positive even-side choices contribute if and only if both sides have at least two sites, and two odd-side choices contribute if and only if each side has one site. This determines the entire form.

The mod-four bit is balanced on the uniform switch cube exactly for \(n\equiv0\pmod8\). For odd \(n\) the radical is spanned by the all-one switch and \(Q=0\) there. When \(n\equiv2\pmod4\), each parity indicator has \(n/2\) cyclic quadratic edges and \(n/2-2\) linear sites, giving zero on both radical generators. For \(4\mid n\), the four residue-class indicators have no quadratic edges internally and have \(n/4-1\) linear sites apiece. Their restriction is nonzero exactly when \(8\mid n\). A quadratic bit with a nontrivial restriction to its polar radical is balanced by translation; otherwise the quotient is nondegenerate and the absolute signed bias is \(2^{-\operatorname{rank}(B)/2}\), by squaring the character sum.

Independent subset-DP checks agreed on all 2,040 masks for \(3\le n\le10\). This solves the rank and radical question for the transitive switch orbit, not for general tournaments or the exact Hamilton-count spectrum.
