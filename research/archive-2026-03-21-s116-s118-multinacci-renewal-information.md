# Transfers 752–754: exact variance normalization and multinacci renewal distance

Sources: [S116](https://github.com/eliottcassidy2000/math/commit/c6814dea8abefeb3f3703d664b4d48a88343a9aa), [S117](https://github.com/eliottcassidy2000/math/commit/fffdeb2fccdf8f59a3757105114b53fd3d1a8c1b), [S118](https://github.com/eliottcassidy2000/math/commit/86812454afd77da03285bdb0d0bd7dd3d5bb6b03).

**Variance normalization.** The [literal weighted overlap identity](https://github.com/eliottcassidy2000/each-problem/commit/0926482e6ab3bf0ca236a599dfdbaa758c44a66c) gives \(W/n!=E[H^2]/E[H]^2\) and \(E H=n!/2^{n-1}\), so
\[
 W-n!=4^{n-1}\operatorname{Var}(H)/n! .
\]
The archived prose has the factors reversed, although its small residual values are consistent with this corrected identity. With OCR defined as the fraction of variance explained by a score statistic \(S\), the unexplained fraction is \(4^{n-1}E[\operatorname{Var}(H\mid S)]/[n!(W-n!)]\); a variance at one named score class cannot replace the expectation. Here \(W\) uses no reversed reference adjacencies, not an arbitrary relative-permutation avoidance condition.

**Multinacci information law.** Let \(\rho_k\) be the unique root \(>1\) of \(\sum_{j=1}^k\rho^{-j}=1\), \(k\ge2\). The archived identity \(\rho+\rho^{-k}=2\) holds directly by summing the finite geometric series. It gives an exact probability comparison, not a special explanation for the tournament evaluation at 2. Normalize the \(k\) allowed renewal lengths by \(p_j=\rho^{-j}\) for \(1\le j\le k\) and zero otherwise. Compare the full dyadic renewal \(g_j=2^{-j}\), \(j\ge1\). Every retained coordinate is strictly heavier for \(p\) and the removed geometric tail has mass \(2^{-k}\), so
\[
 \|p-g\|_{\rm TV}=2^{-k},\qquad
 D_{\rm KL}(p\Vert g)=\frac{\rho-k(2-\rho)}{\rho-1}\log(2/\rho).
\]
The expectation coefficient follows by differentiating the finite geometric sum, or summing \(\sum j\rho^{-j}\). The reverse relative entropy is infinite because of the missing tail. Thus the dyadic approximation is near in one metric without being symmetric in information loss.

There is also an exact expansion for the growth deficit. Put \(e=(2-\rho)/2\), \(z=2^{-k-1}\). Then \(e=z(1-e)^{-k}\); Lagrange inversion gives
\[
 e=\sum_{m\ge1}\frac1m\binom{(k+1)m-2}{m-1}z^m.
\]
The inverse branch is analytic at zero, with first positive critical value \(k^k/(k+1)^{k+1}\); the coefficients are nonnegative and the displayed physical \(z\) is below this value. Alternatively \(e\le 2z\le1/(k+1)\) by monotonicity of \(e(1-e)^k\) and Bernoulli's inequality. Taylor expansion on this branch, uniformly in \(k\), gives
\[
2-\rho_k=2^{-k}+k2^{-2k-1}+O(k^2 2^{-3k}).
\]
For explicit uniformity, on \(0\le e\le2^{-k}\) we have \(ke\le1/2\) and the second derivative of \((1-e)^{-k}\) is \(O(k^2)\). The geometric finite-length normalization is the mechanism. The nearby root values \(g(\varphi)=-1,g(\tau)=0,g(2)=1\) for \(g(x)=x^3-x^2-x-1\) are correct, and these are the only integer values on \([\varphi,2]\) by strict monotonicity there. They do not imply a curvature theorem anywhere outside that specified real interval or connect prime independence to tournament orientation. Compare the separate [smooth multinacci coordinate](https://github.com/eliottcassidy2000/each-problem/commit/422f52ac5a62714fa9345cc0fa67bcac73890f8c): interpolation error concerns the root parameter, whereas this is a literal distribution on allowed renewal lengths.
