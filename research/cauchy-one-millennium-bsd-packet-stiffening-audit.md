# ONE ~ Millennium, §2.2 and §2.9.2: quantitative regulator stiffening and the packet gap

Theorem 2.1's central Taylor reserve and Rouché inequality are legitimate local tools. On the reference curve 234446a1 the manuscript bounds |F''(0)|<5.557·10^-36, F^(4)(0)>16541.58 and concludes four zeros in a specified central disk. This does not resolve the distinction between order two and four (which the theorem explicitly retains).

An exact even entire family illustrates the missing information: F_e(z)=exp(z²)(A z⁴+e z²), A>689, e>0 arbitrarily small. It has F_e(0)=0, F''_e(0)=2e, F^(4)_e(0)=24(A+e)>16541.58; for 0<e<A rho², the disk of radius rho contains exactly four zeros with multiplicity, namely central order two and ±i sqrt(e/A). At e=0 the same zero packet becomes central order four. These are not elliptic L-functions; they witness that those finite local analytic inequalities, evenness and entire analyticity alone cannot distinguish the orders. Multiplying by exp(z²) also gives a bilateral Gaussian Mellin source: derivatives of a Gaussian kernel yield the polynomial powers under the bilateral Laplace transform. The genuine elliptic functional and arithmetic constraints must exclude e≠0.

## Strengthened exact regulator monotonicity
Theorem 2.7 defines R(a)=W(a) B W(a), with B=G_E^-1/2 G_r G_E^-1/2 positive definite and W(a)=diag((ell_i²+a²)^-1/2). Its determinant law is immediate. The paper infers monotonic eigenvalues from monotonic W²; that inference needs care because the difference of two congruences need not be positive semidefinite. The correct generalized Rayleigh proof gives a stronger quantitative law.

Let 0<a'<a, L=max|ell_i|, l=min|ell_i|. Every ordered eigenvalue lambda_j satisfies
 (L²+a²)/(L²+a'²) <= lambda_j(R(a'))/lambda_j(R(a)) <= (l²+a²)/(l²+a'²).
Indeed substitute x=W(a)v: the Rayleigh quotient becomes x^T B x / sum_i(ell_i²+a²) x_i². For each x≠0 the ratio at a' to a is bounded by the displayed extreme diagonal ratios; Courant–Fischer gives the same bounds for every eigenvalue. Both lower and upper ratios exceed one, proving strict monotonicity of all eigenvalues. For all nonzero axial coordinates, all eigenvalues have finite positive limits as a→0 by continuity. If some ell_i=0, the determinant diverges and at least one eigenvalue diverges, despite overall positivity. This improves the exact matrix theorem without producing an analytic rank equality: B was already positive definite by the Néron–Tate pairing on a free basis.

These results are scoped to the local analytic and matrix assertions. A proved equality F''(0)=0 on the reference curve (or an actual arithmetic rank/analytic-order identification) is not obtained by a small error, a positive auxiliary Gram spectrum, or a Rouché packet.
