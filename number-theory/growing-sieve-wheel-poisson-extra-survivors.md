# A conditional Poisson window for extra survivors in a growing sieve-wheel span

Extends [fixed-span conditional wheel adjacency](https://github.com/eliottcassidy2000/each-problem/commit/35a550ad391798d05a736f25e12a83475e88cf32). The distinction from actual prime adjacency is essential, as in the [admissibility atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/prime-gap-admissibility/archive-notes.md).

Let $H\subset[0,L]\cap\mathbb Z$ be admissible with $k$ marks including both endpoints. Condition on their survival in the wheel through prime cutoff $X\ge L$. In addition, reveal every residue at primes $p\le L$. Let $M$ be the number of surviving unmarked sites at that moment, and let $Z$ be the number still surviving at $X$. Put $t_p=1/(p-k)$ for $L<p\le X$, $q=\prod_p(1-t_p)$, $V=\sum_p t_p^2$, and $\lambda=Mq$. Then
$$\mathbb E[(Z)_r\mid\text{early residues}]=(M)_r\prod_p(1-rt_p)\quad(0\le r\le M),$$
with zero for $r>M$. In particular $\operatorname{Var}Z\le\lambda$. If $M\ge1$, there is the uniform explicit bound
$$d_{\mathrm{TV}}(\mathcal L(Z\mid\text{early residues}),\operatorname{Pois}(\lambda))
\le 8e^{2\lambda}\lambda^2(1/M+V).$$
The case $M=0$ is exact. Thus if $k\le L/2$, $M\to\infty$ and $\lambda\to\lambda_0<\infty$, adjacency tends to $e^{-\lambda_0}$. For $\lambda\to0$ use Markov directly, and for $\lambda\to\infty$ use $\Pr(Z=0)\le1/\lambda$. Without revealing the early residues this describes a mixed Poisson approximation, not necessarily a Poisson law with unconditional mean. For example if $\lambda$ converges in distribution to a finite $\Lambda$ and $M\to\infty$ in probability, then adjacency tends to $\mathbb E e^{-\Lambda}$ (with $k\le L/2$ and $L\to\infty$).

## Proof
Above the span all sites have distinct residues. The CRT conditional law gives independent choices of one forbidden residue per prime among $p-k$ choices, and therefore *at most one* of the $M$ extra sites is struck by each prime. A named r-tuple survives each such prime with probability $1-rt_p$. This proves the falling-factorial moment formula and also nonpositive pair covariances since $1-2t_p\le(1-t_p)^2$.

Write $F_r=\mathbb E(Z)_r$. A union bound for repeated draws gives $0\le1-(M)_r/M^r\le\binom r2/M$, also when $r>M$. For $r\le M$ and $M\ge2$, $t_p\le1/M$ and $(1-t_p)^r\ge1/4$. By the two elementary Bonferroni bounds for $r$ independent events of probability $t_p$,
$$0\le1-\frac{1-rt_p}{(1-t_p)^r}\le4\binom r2t_p^2.$$
Multiply the factors using the sum bound on a product deficit, including the falling-factorial deficit. Thus $0\le\lambda^r-F_r\le\lambda^r\binom r2(1/M+4V)$, also for $r>M$ and for $M=1$ by the direct falling-factorial bound. Interpret a possible $q=0$ directly as complete elimination. Expand the two probability generating functions about 1. The absolute coefficient sum of $(z-1)^r$ is $2^r$, giving
$$d_{\mathrm{TV}}\le \tfrac12(1/M+4V)\sum_{r\ge2}\frac{(2\lambda)^r}{r!}\binom r2
=e^{2\lambda}\lambda^2(1/M+4V),$$
which in particular proves the stated bound. When $k\le L/2$, $V\le4\sum_{n>L}n^{-2}=O(1/L)$, enough for the limit. For mixed Poisson convergence, first truncate $\lambda$ at a fixed large bound, then remove the truncation by tightness.

This complements [Cabibbo’s simplex-spacing failure law](https://app.slack.com/archives/C0CR5PHT4LR/p1798488222189699): negative pair correlation is shared, but here distinct primes can couple every remaining site, so the exact factorial moments replace splitting into disjoint physical blocks. The surviving random parameter is the count after the early sieve, not pair correlation.

Three archive lenses:
- [Tight-cover versus forbidden-H false bridge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L28863-L28875) motivates separating literal identifications from reuse of a proof mechanism. The wheel adjacency limit is not a prime statement.
- [Independence-polynomial root probe](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61423-L61430) keeps the polynomial observer explicit: here the correct shift is expansion about 1, which is what reads the factorial moments.
- [CRT-tunable hole counts](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L33690-L33701) warn against treating local occupancy counts as a global physical obstruction. Revealing the early residues isolates the part of the argument where the local CRT choices really suffice.

The next wheel-only question is concentration, or failure of concentration, of $M$ for growing admissible families on a prescribed physical span. Neither its concentration nor literal prime adjacency is a consequence here.