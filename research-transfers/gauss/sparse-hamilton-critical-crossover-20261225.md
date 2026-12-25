# Sparse-to-complete Hamilton crossover: two independent first signals

This answers the crossover question after the [exact sparse overlap-run moment](https://github.com/eliottcassidy2000/each-problem/commit/f18be368b2b9c3b87fc1af86161417c4cba56ebc) and [fixed-density lognormal law](https://github.com/eliottcassidy2000/each-problem/commit/faf59845d2e535253ec1878eecb2b94463a3705e). Give each unordered edge an independent fair orientation, then retain it with independent probability \(p\). Define \(Z_p=H_p/[n!(p/2)^{n-1}]\), \(D=\binom n2\), \(M\) the number of retained edges, and \(\delta=(1-p)/p\). Use the same complete tournament for \(Z_1\). Uniformly for \(p\ge1/2\),
\[
Z_p-1=(Z_1-1)+\frac{2(M-pD)}{np}+R,\qquad
\mathbb E R^2=O(\delta/n+\delta^2).
\]
The two displayed leading signals are independent. In particular if \(n(1-p)\to\lambda<\infty\), then \(\sqrt n(Z_p-1)\Rightarrow N(0,2+2\lambda)\), with \(O(n^{-1/2})\) root-mean-square error in the displayed coupling after scaling, uniformly when \(n(1-p)\) is bounded. More generally for every \(p=p_n\to1\), normalization by \(\sqrt{2/n+4D\delta/n^2}\) gives a standard Gaussian limit.

## Orthogonal residue and uniform derivative bound

Condition on the complete orientation. The expectation of \(Z_p\) is \(Z_1\). The coefficient of any centered edge indicator \(\xi_e-p\) in the projection of \(Z_p-1\) onto the missing-edge first chaos is exactly \(2/(np)\): a uniform Hamilton ordering uses a specified undirected edge with probability \(2/n\). The two projections are orthogonal, so
\[
\mathbb E R^2=\mathbb E Z_p^2-\mathbb E Z_1^2-4D\delta/n^2.
\]
In the overlap-run formula the factor for a run of length \(\ell\) is \((1+2\delta)^\ell+(-1)^\ell\). A one-edge subset contributes slope \(2/n\) per site, total \(4D/n^2\). A subset of \(k\ge2\) isolated edges contributes zero derivative at zero. All other subsets contain a consecutive pair, so at size \(k\) there are at most \((n-2)\binom{n-3}{k-2}\) of them. After division by \((n)_k\) this is at most \(1/[n(k-2)!]\). Each derivative has absolute size at most \(O(k4^k)\), yielding only \(O(1/n)\) extra slope. On \(0\le\delta\le1\), all second derivatives of the products are bounded by \(O(k^2 4^k)\); total subset weights at size \(k\) are at most \(1/k!\). Thus the Taylor remainder is \(O(\delta^2)\) uniformly. This also proves the normalized variance is \(2/n+4D\delta/n^2+O(n^{-2}+\delta/n+\delta^2)\), using the [complete-board even-Walsh estimate](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38).

The independent complete-board signal has its quoted Gaussian limit at scale \(\sqrt n\). The edge-count signal uses the binomial CLT whenever its share of variance stays positive, since then \(D(1-p)\to\infty\); when its share vanishes it is negligible in \(L^2\). This proves the assertions, including the zero-deletion endpoint.

## Both leading reads can be taken from the sparse graph

Let \(E_p\) be its sum of squared signed scores. In the complete graph the leading projection of \(Z_1-1\) is \(-[E_1-2D]/[n(n-1)]\), with squared error \(O(n^{-2})\) by the cited Walsh estimate. On the coupled sparse graph, subtract \(2M\) from \(E_p\). The remaining wedge polynomial differs from \(E_1-2D\) only by removing monomials whose two edges are not both present. Distinct wedge monomials are orthogonal over the complete fair signs. Its expected squared change is therefore \(O(n^3(1-p))\). Thus
\[
Z_p-1=\frac{2(M-pD)}{np}-\frac{E_p-2M}{n(n-1)}
+O_{L^2}\!\big(\sqrt{n^{-2}+\delta/n+\delta^2}\big).
\]
In the critical window the two observable linear reads capture all leading variance. With \(\lambda<\infty\) the missing-edge channel supplies the fraction \(\lambda/(1+\lambda)\) and the centered score channel the other fraction. Nothing here concerns extremal Hamilton values.

Three lenses: [early degree-two dominance](https://github.com/eliottcassidy2000/math/commit/e2ff65084e094a2cf4490ff3bf9ffbf8d5f73b05) suggests keeping the dense signal, [Krawtchouk permutation-overlap attempt](https://github.com/eliottcassidy2000/math/commit/ec7f20c0e09a9e4658e254f333322b69ece50339) distinguishes literal overlap runs from the older incorrect closed formula, and [two branches of the golden hyperbola](https://github.com/eliottcassidy2000/math/commit/501b9006e977b28ce49436218aad46ef26ed77a3) is an analogy for keeping two coordinates instead of treating the dense limit as the zero-variance specialization of the fixed-density lognormal law.
