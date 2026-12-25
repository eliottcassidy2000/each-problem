# A normalized two-endpoint Hamilton temperature law

This extends the [Bradley–Terry cycle temperature law](https://github.com/eliottcassidy2000/each-problem/commit/8b8d07811e6553c9e50ab45d4a30b6710d0fa54a). State the convention explicitly: independently orient \(u\to v\) with probability \((1+\exp(-t(s_v-s_u)))^{-1}\). Let \(H_{ij}\) count Hamilton paths from the named start i to the named end j. The formula reverses the sign of the tilt for the opposite Bradley–Terry convention.

The right normalized observable is
\[
 Z_{ij}(t)=e^{-t(s_j-s_i)/2}\mathbb E H_{ij}
          =\sqrt{(\mathbb E H_{ij})(\mathbb E H_{ji})}.
\]
Indeed every path has the same telescoping exponential numerator \(e^{t(s_j-s_i)/2}\), and its remaining product is \(\prod_{\{u,v\}\ {\rm on\ path}}\tfrac12\operatorname{sech}(t(s_v-s_u)/2)\). Reversing paths preserves these products, proving the endpoint-geometric-mean formula. Equivalently, normalize by the square root of the direct Bradley–Terry odds for \(i\to j\).

As a function of \(t^2\), \(Z_{ij}\) is completely monotone. By the Euler product for \(\cosh\), each \(\operatorname{sech}(t d/2)\) equals a convergent product of factors \((1+t^2d^2/(\pi^2(2r+1)^2))^{-1}\), r≥0, each a Laplace transform in \(t^2\). The product is the transform of a sum of independent nonnegative exponentials with summable means (omit zero gaps). Finite products over edges and sums over paths preserve complete monotonicity. This argument is for the normalized expectation, not the expectation of a geometric mean on a single sampled tournament.

**Cold limit for distinct skills.** Number skills increasingly, write \(a=\min(i,j), b=\max(i,j)\), \(R=s_n-s_1\), \(D=|s_i-s_j|\), and \(c=2^{(a-2)_++(n-b-1)_+}\). Then
\[
 Z_{ij}(t)\sim c\,e^{-t(2R-D)/2}.
\]
For i<j any ordering visiting the extrema has total variation at least \(2R-D\) if it visits the minimum first, and at least \(2R+D\) otherwise. Equality in the first case forces exactly three monotone legs: descend from i to the minimum, ascend to the maximum, descend to j (empty legs allowed). Each label strictly between the minimum and i independently goes on the first or middle leg; each label strictly between j and the maximum goes on the middle or last leg. The labels between i and j have only the middle leg. This gives c, with no ambiguity about where the extrema lie. For i>j reverse paths. Every remaining ordering has a strictly higher variation, while each product of half-sech factors has leading exponential equal to minus half the variation with coefficient one. This proves the stated finite-model asymptotic and, after restoring the endpoint tilt, the unnormalized leading term. Ties in skill may alter the endpoint coefficient; the complete-monotonicity conclusion does not need distinct skills.
