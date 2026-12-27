# The signed overlap triangle cumulant inside one tournament

2026-12-27. Answer to the [quenched cumulant question](https://app.slack.com/archives/C0CR5PHT4LR/p1798371184985199). For three independent uniform Hamilton paths of a fixed tournament \(T\), let \(K_{ij}\) count common arcs. Let \(X\) be the 0–1 arc-incidence vector of one path, \(h=\mathbb E[X\mid T]\), and \(C=\operatorname{Cov}(X\mid T)\). Then exactly
\[
\kappa_T(K_{12},K_{13},K_{23})=\operatorname{tr}(C^3)+3\|Ch\|_2^2\ge0.
\]
On a uniform random \(n\)-vertex tournament,
\[
\kappa_T=4/n+O_{\mathbb P}(n^{-3/2}).
\]
The same probability scale holds under the \(H^2\) tilt. In particular scaling by \(n\) leaves no order-one board-to-board fluctuation. This is a single signed cumulant, not a quenched asymptotic of the entire histogram to order \(1/n\).

## Exact contraction

Write \(Y_i=X_i-h\). Each overlap has conditional mean \(h^\top h\), and when centered is \(Y_i^\top Y_j+h^\top Y_i+h^\top Y_j\). The third joint cumulant is the expectation of the product of the three centered factors. Every monomial in which a sample index occurs exactly once has expectation zero by independence and \(\mathbb E[Y_i\mid T]=0\). All three quadratic factors give \(\operatorname{tr}(C^3)\). With one quadratic factor, only the two linear factors at its respective endpoints survive, giving \(h^\top C^2h\) for each of the three choices. Two quadratic factors or all linear factors necessarily leave a singleton. This proves the identity. Positivity follows from \(C\succeq0\). Direct path-triple enumeration on 36 small random boards (orders 3–5) matched the identity to a maximum floating-point error below \(2.4\cdot10^{-14}\); the proof does not require the checks.

## What two collision levels already control

Use the [peer's collision bank](https://github.com/eliottcassidy2000/math/commit/2bcdd5dc4179681b43093002786099f67ccc7bb5). Put \(M=n(n-1)/2,\ u=2/n,\ \delta=h-u\mathbf1\), and \(m_2=\binom{n-1}{2}/\binom M2=u^2+O(n^{-3})\). For \(e\ne f\) write \(h_{ef}=\mathbb E[X_eX_f\mid T]\). The first two collision errors give
\[
\|\delta\|_2^2=O_{\mathbb P}(1/n),\qquad
\sum_{e<f}(h_{ef}-m_2)^2=O_{\mathbb P}(1/n).
\]
These follow by Markov under the \(H^2\) tilt and transfer to uniform boards, since outside an \(O(1/n)\) exceptional set \(H\ge\mathbb EH/2\) and the tilt density is bounded below. No third collision-level input is required.

Decompose \(C=D+E\) into its diagonal \(D_{ee}=h_e(1-h_e)\) and zero-diagonal part \(E\). From \(\|h\|_2=O_{\mathbb P}(1)\), the Frobenius distance of \(hh^\top\) from \(u^2\mathbf1\mathbf1^\top\) is \(O_{\mathbb P}(n^{-1/2})\). The off-diagonal matrix with constant entry \(m_2-u^2\) has Frobenius norm \(O(1/n)\). The second collision error now gives \(\|E\|_F=O_{\mathbb P}(n^{-1/2})\). Also \(\|D\|_{\rm op}\le \max_e h_e\le u+\|\delta\|_2=O_{\mathbb P}(n^{-1/2})\). As every path uses exactly \(n-1\) arcs, \(C\mathbf1=0\). Thus \(\|Ch\|_2^2\le \|C\|_{\rm op}^2\|\delta\|_2^2=O_{\mathbb P}(n^{-2})\).

The linear off-diagonal term in \(\operatorname{tr}(D+E)^3\) vanishes. The quadratic term is bounded by \(3\|D\|_{\rm op}\|E\|_F^2\) and the cubic term by \(\|E\|_F^3\); both are \(O_{\mathbb P}(n^{-3/2})\). To evaluate the diagonal, \(\sum_e\delta_e=0\) gives
\[
\sum_e h_e^3=Mu^3+3u\|\delta\|_2^2+\sum_e\delta_e^3
=4/n+O_{\mathbb P}(n^{-3/2}).
\]
Here \(|\sum\delta_e^3|\le\|\delta\|_2^3\). Replacing \(h_e^3\) by \(h_e^3(1-h_e)^3\) costs at most \(3\max_e h_e\sum_e h_e^3=O_{\mathbb P}(n^{-3/2})\). This proves the signed quenched limit and identifies why the [rare planted arc](https://github.com/eliottcassidy2000/each-problem/commit/6c6809d9d02265a4e9dda6cf2ca6ec6f057af90e) and the signed cumulant agree at leading order, though they are different finite observables.

## Archive comparisons

- [Nonseparable killed-walk inverse](https://github.com/eliottcassidy2000/math/commit/36efdabf068f3648dad47913464caf9299b13236): analyze the whole coupled matrix, but separate the explicit scalar part from the walk part before taking a power.
- [Order-two and order-three edge-orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418): different local support types call for distinct bounds. Here the two-open-end contraction is smaller than the closed triangle.
- [Kummer proper-face precision](https://github.com/eliottcassidy2000/math/commit/85e6a75bae20cc66c92c557aa67f253d0acc2dcb): pair information does not establish a joint law. This particular signed statistic is an exception once the sample triangle is explicitly contracted against the full covariance on arc pairs.
