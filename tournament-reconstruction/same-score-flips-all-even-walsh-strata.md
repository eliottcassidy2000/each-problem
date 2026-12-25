# Every fixed even Walsh level carries same-score flip variance

This refines the [star-projection CLT](https://github.com/eliottcassidy2000/each-problem/commit/d68bec653b7c7e194abaea936e58449163ea0b4e) and resolves the question left by the single quadratic projection. If $\Pi_d$ denotes degree-$d$ Walsh projection on the labeled tournament cube and $X$ counts same-score flips, then for every fixed $r\ge1$,
$$
\frac{\|\Pi_{2r}(X-\mathbb EX)\|_2^2}{n^2}
\longrightarrow \frac1\pi\frac{\binom{2r}{r}}{16^r}.
$$
All odd levels vanish by converse symmetry. In particular the first level explains $1/[8(2/\sqrt3-1)]$ of the asymptotic variance, but no finite collection of levels exhausts it.

Indeed put $g_v=P_v/\sqrt n$ as in the CLT note, and let $Z_v$ be the standardized sum of the $n-1$ incident fair signs. There is one normalized symmetric Walsh statistic $U_{d,n}$ on each row degree $d$: sum the monomials on all $d$-subsets and divide by $\sqrt{\binom{n-1}d}$. For each fixed $d$, the finite-degree expansion of
$$\prod_{w\ne v}\left(1+\frac{t\epsilon_{vw}}{\sqrt{n-1}}\right)$$
gives $U_{d,n}\Rightarrow {\rm He}_d(Z)/\sqrt{d!}$ jointly with $Z_v\Rightarrow Z\sim N(0,1)$. This follows coefficientwise from $tZ_v-t^2/2+o(1)$ in the logarithm, since the remaining fixed-order power sums tend to zero. Fixed moments of each involved polynomial are bounded by the bounded moments of $Z_v$ and the deterministic bounds on the higher sums. The row projection formula and the local binomial limit give $g_v\Rightarrow g(Z)$ jointly with these row statistics, where $g(Z)=\sqrt{2/\pi}(e^{-Z^2/2}-1/\sqrt2)$, and $g_v$ is uniformly bounded. Therefore its degree-$d$ row coefficient tends to $\mathbb E[g(Z){\rm He}_d(Z)]/\sqrt{d!}$.

Using $\mathbb E[e^{-Z^2/2}e^{tZ-t^2/2}]=2^{-1/2}e^{-t^2/4}$, the degree-$2r$ coefficient tends to $(-1)^r\sqrt{(2r)!}/(\sqrt\pi\,4^r r!)$. Distinct row stars are orthogonal on every such degree because they share at most one arc. The off-star remainder has $L^2$ norm $o(n)$ by matching the total variance; projecting it to any degree cannot increase that norm. This proves the formula for $X$ itself. The sum of the limits is $(2/\sqrt3-1)/\pi$, agreeing with the [shared-vertex covariance](https://github.com/eliottcassidy2000/each-problem/commit/05d563ad707f7efc25a161fa95e55614fa67385e). In particular there is no unexplained leading variance outside these star levels. The formula is distributional on uniform tournaments and is not an absolute Hamilton-count realization.
