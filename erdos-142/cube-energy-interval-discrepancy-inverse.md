# A discrepancy inverse for small cube energy (conditional on the square test)

Let \(g=\log P\) be the continuous one-periodic profile in the [conditional phase formula](https://github.com/eliottcassidy2000/each-problem/commit/01e69cf78ccee9491f908d3d44b3bc0285f22e16), \(L=t\log 2\), \(\alpha=\log_2 3\), and \(\epsilon=\int_0^1 \Phi(\Delta_\alpha^2 g)\) from the [weighted Jensen ledger](https://github.com/eliottcassidy2000/each-problem/commit/5a736c783285e6cd1962d4a2254c418f89886bd4). Hadamard's [BV inverse](https://app.slack.com/archives/C0CR5PHT4LR/p1798698562719389) uses the one-sided slope \(g(y)-g(x)\ge-L(y-x)\), which follows from the monotonicity of \(W(2^s)\).

There is a sharper inverse, stated in terms of the actual rotation:
\[
\operatorname{osc}g \ll_L \frac{L}{K+1}+\frac{\sqrt{\epsilon}}{\delta_K^2},
\qquad \delta_K=\min_{1\le k\le K}\|k\alpha\|.
\]
In particular \(\operatorname{osc}g=O_L(1/\log(1/\epsilon))\) as \(\epsilon\downarrow0\), without any deep irrationality bound.

**Proof.** Use the slope information before taking a norm: \(\mu=dg+L\,ds\) is a positive circle measure of mass \(L\) with no atoms, and \(\mu([x,y])-L(y-x)=g(y)-g(x)\). Thus its interval discrepancy is exactly \(\operatorname{osc}g\). The weighted Erdős–Turán inequality ([Vaaler, Theorem 20](https://doi.org/10.1090/S0273-0979-1985-15349-2)) bounds this discrepancy by a constant times \(L/(K+1)+\sum_{k=1}^K|\widehat\mu(k)|/k\); one can apply the finite-point inequality to quantiles and pass to a limit. Now \(\widehat\mu(k)=2\pi i k\widehat g(k)\) for nonzero \(k\). Periodicity and the slope bound imply \(\operatorname{osc}g\le L\); hence on the range of \(\Delta_\alpha^2g\), the Jensen cost compares to its square with constants depending only on \(L\). Parseval and Cauchy–Schwarz give
\[
\sum_{k=1}^K|\widehat g(k)|
\ll_L \sqrt{\epsilon}\left(\sum_{k=1}^K\|k\alpha\|^{-4}\right)^{1/2}.
\]
The residues of \(k\alpha\), \(1\le k\le K\), are mutually \(\delta_K\)-separated on the circle and at distance at least \(\delta_K\) from zero. Ordering distances separately on the two sides of zero shows the sum is at most \(2\zeta(4)\delta_K^{-4}\). Finally \(\delta_K\gg3^{-K}\) by comparing \(3^k\) with the nearest power of \(2\) in logarithmic scale. Choose \(K=\lfloor\log(1/\epsilon)/(8\log 3)\rfloor\) for sufficiently small positive \(\epsilon\).

A single resonant sinusoid \(g=(L/(2\pi q))\sin(2\pi q s)\) has the required slope, oscillation \(L/(\pi q)\), and energy \(\asymp_L L^2q^{-2}\|q\alpha\|^4\). It illustrates why the exact small divisors matter. It is an abstract profile for the slope lemma, not a claimed realization by \(r_3\) or by the square-test subadditive profile class. No bound forcing small actual cube energy is proved.
