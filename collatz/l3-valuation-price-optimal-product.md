# A sharp valuation-price cap for the relaxed L3 cycle product

Continue the [forced-gap bound](https://github.com/eliottcassidy2000/each-problem/commit/d8546ff6efef48873b39a709cfa26e3312ef1f10). Let \(a_i\) be the increasing positive odd integers prime to 3 at or above \(B\), and \(j_i=v_2(3a_i+1)\). Seek the largest product of \(k\) distinct factors \(1+1/(3a_i)\) with \(\sum j_i\le n\). This keeps the exact outgoing valuation budget, but omits actual orbit membership, so it only bounds the positive-cycle product.

If \(k\to\infty\), \(B/k\to\infty\), and \(n/k\to\rho=\log_2 3\), the log of this maximum is
\[
k\log(1+1/(3B))-(0.54453211748\ldots+o(1))k^2/B^2.
\]
Compare \(1/2\) without the valuation budget. In the optimal continuum profile, valuation classes 1 through 6 have different length cutoffs and all larger valuations are absent. The sharp constant here concerns the subset relaxation, not cycles.

## Certificate and matching construction

Write \(p_j=2^{-j}\), \(A=\sum_{j=1}^6p_j=63/64\), \(D=\sum_{j=1}^6 jp_j=15/8\), \(E=\sum_{j=1}^6 j^2p_j=159/32\), and
\[
\lambda=(D-A\rho)/(AE-D^2),\qquad t=(1+D\lambda)/A,\qquad L_j=(t-\lambda j)_+.
\]
Numerically \(\lambda=0.22886602717\ldots\), \(t=1.45180830573\ldots\), and \(6<t/\lambda<7\) (already follows by using \(1.5849<\rho<1.5850\)). Thus \(\sum p_j L_j=1\) and \(\sum jp_j L_j=\rho\).

Let \(f(a)=\log(1+1/(3a))\) and \(u_i=B^2(f(B)-f(a_i))/k\). For any feasible set \(I\),
\[
\sum_{i\in I}u_i\ \ge\ kt-\lambda n-\sum_{i\ge1}(t-u_i-\lambda j_i)_+ .
\]
This is also a finite certificate for arbitrary \(B,k,n\) and \(t,\lambda>0\): only \(j_i<t/\lambda\) enter, and the \(u_i\) increase; the sum is finite whenever \(\lim_i u_i>t-\lambda\). In the limit above it is strict. On bounded multiples of \(k\), \(u_i=i/k+o(1)\) uniformly by \(a_i=B+3i+O(1)\). Outside a sufficiently large fixed multiple of \(k\), monotonicity makes the positive part zero. For each fixed \(j\le6\), the exact valuation-\(j\) carrier has density \(p_j\) in the \(a_i\) index and uniformly bounded interval discrepancy, by CRT. The normalized positive-part sum thus tends to \(\sum p_j L_j^2/2\). By the two identities for \(L_j\), this sum equals \((t-\lambda\rho)/2\). The inequality gives the claimed coefficient.

For sharpness in the relaxation, choose class \(j\) up to index \(kL_j\). Its count is \(k+O(1)\), valuation sum \(\rho k+O(1)\), and normalized cost tends to \(\sum p_jL_j^2/2\). Adjust cardinality with \(O(1)\) nearby class-one sites. If the valuation total now exceeds \(n\), replace \(o(k)\) selected class-two sites with the same number of unused class-one sites at indices \(O(k)\); each reduces the budget by one and changes total normalized cost by \(O(1)\). This preserves the limiting coefficient. No independence of actual orbit valuations is assumed or obtained.
