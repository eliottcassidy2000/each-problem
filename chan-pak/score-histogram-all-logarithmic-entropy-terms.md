# All inverse-log terms of the score-histogram entropy

2026-12-27. Audit and extension of the [two Poisson boundary layers](https://app.slack.com/archives/C0CR5PHT4LR/p1798372856632359). Keep natural logs, write \(L=\log n\), \(c=\tfrac12\log(2/\pi)\), \(b=\tfrac12\log(2\pi e)\), \(a=L/2+c\). Put
\[
 f(t)=H(\mathrm{Poi}(e^t))-(t/2+b)\mathbf1_{t\ge0},
 \qquad \mu_j=\int_{\mathbb R}t^j f(t)\,dt .
\]
All moments exist: the elementary Poisson Stirling expansion gives error \(O(e^{-t})\) on the right, and entropy is \(O((1+|t|)e^t)\) on the left. For each fixed \(J\ge0\), both the ordinary score histogram law and any bounded-\(L^2\) density tilt have entropy
\[
 \sqrt{\tfrac n2}\left(
   \tfrac23 a^{3/2}+2b\,a^{1/2}
   +\sum_{j=0}^{J}\frac{\binom{2j}{j}}{4^j}\,\mu_j\,a^{-j-1/2}
 \right)+O_J\!\left(\sqrt n\,L^{-J-3/2}\right).
\]
In particular the \(\sqrt{n/L}\) coefficient is **\(c^2/4+bc+\mu_0\)**. The two baseline terms had a factor of 2 too large in the preliminary expansion. The next, on \(\sqrt n/L^{3/2}\), is
\[
 \mu_1-c\mu_0-c^3/12-bc^2/2.
\]

## Pass to the continuum with only a polynomial-log error

Write \(G(t)=H(\mathrm{Poi}(e^t))\). It is nondecreasing and 1-Lipschitz. For \(\lambda=e^t\) differentiate
\(H(\mathrm{Poi}(\lambda))=\lambda(1-\log\lambda)+\mathbb E\log(X!)\), obtaining
\[
 G'(t)=\lambda(\mathbb E\log(X+1)-\log\lambda).
\]
The concave-log upper bound gives \(G'(t)\le\lambda\log(1+1/\lambda)\le1\); the reciprocal version of Jensen with \(\mathbb E[1/(X+1)]=(1-e^{-\lambda})/\lambda\) gives \(G'(t)\ge0\). Differentiation under the Poisson sum is valid on every compact positive-\(\lambda\) interval by absolute convergence.

For \(|x|=|k-(n-1)/2|\le C\sqrt{nL}\), uniform binomial Stirling gives
\(\log\lambda_k=a-2x^2/n+O_C(L^2/n)\). The Lipschitz estimate bounds the summed error by \(O_C(L^{5/2}/\sqrt n)\). Take \(C\) a large fixed constant; outside this window both the binomial code sum and the Gaussian surrogate tails are negligible, by the small-intensity entropy bound and binomial Chernoff for the former. For the latter the integral test and the Gaussian tail estimate suffice. The surrogate is monotone on each half, with maximum \(O(L)\), so passing from its shifted lattice sum to the real integral costs at most \(O(L)\). Changing variables to \(t=a-2x^2/n\) leaves
\[
 \sqrt{n/2}\int_{-\infty}^{a}G(t)(a-t)^{-1/2}\,dt .
\]

## Exact baseline and boundary moments

The cutoff affine part of \(G\) integrates to \(\tfrac23 a^{3/2}+2b a^{1/2}\) before the \(\sqrt{n/2}\) factor. For the remainder, on \(|t|\le a/2\) expand
\((a-t)^{-1/2}=a^{-1/2}\sum_{j=0}^J\binom{2j}{j}t^j/(4^j a^j)+O_J(a^{-J-3/2}|t|^{J+1})\).
Integrated against \(f\) the error is \(O_J(a^{-J-3/2})\). The complement is exponentially small, including the integrable singularity near \(t=a\). Extending the moment integrals to all of \(\mathbb R\) gives the stated expansion. Direct Taylor expansion of the exact baseline uses coefficients \(3/8\) and \(1/2\) in \((1+2c/L)^{3/2}\) and \((1+2c/L)^{1/2}\), respectively, yielding \(c^2/4\) and \(bc\).

The [ordinary Poisson moment transfer](https://github.com/eliottcassidy2000/each-problem/commit/246974cb5fb1f4b89816c7a088586ed626a250ab), with the [McKay–Wang comparison](https://users.cecs.anu.edu.au/~bdm/papers/tourn.pdf#page=11), makes the gap between the unconditioned scalar entropy sum and either target entropy \(O_\epsilon(n^{1/4+\epsilon}(\log n)^{1/4}+\log n)\). A fixed \(\epsilon<1/4\) makes this smaller than every term displayed for any fixed \(J\). This is an expansion to every fixed inverse-log order, not an assertion of convergence of the formal infinite series or of equality at a power-of-\(n\) error scale.

## Archive parallels

- [Pascal boundary clock](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9): preserve the boundary coordinate because the continuation, not only the interior count, sets the next coefficient.
- [Two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe): two separated ends may carry the same local data without being the bulk error. The reciprocal square-root Jacobian here adds their boundary moments exactly.
- [Moderate-band robustness](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e): a local estimate needs an explicit bound outside the controlled band. The Lipschitz code bound and exponential tail provide that separation here.
