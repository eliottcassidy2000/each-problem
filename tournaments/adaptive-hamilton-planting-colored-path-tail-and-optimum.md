# Adaptive Hamilton planting: the whole linear-budget Walsh tail and the optimal one-star scale

A tournament is either uniform or obtained by planting a directed Hamilton path along a uniform permutation and sampling the other arcs fairly. Reveal distinct edges sequentially, selecting either endpoint pair from the whole vertex set using the previous answers. Internal coins may be included in the transcript; repeated queries give no benefit.

**Theorem.** For every fixed $C$, uniformly over such policies with budget $m\le Cn$, the transcript likelihood under the uniform law has expansion
$$R=1-\frac{\sum_i(s_i^2-d_i)}{n(n-1)}+O_{L^2}(n^{-2}),$$
where $s_i$ is the signed outgoing score on the actually exposed graph and $d_i$ the exposed degree. In particular, for fixed $0<c\le1$ and budget $\lfloor cn\rfloor$,
$$\lim_{n\to\infty}n\sup_{\rm policies}{\rm TV}=2c\varphi(1),\qquad \varphi(1)=e^{-1/2}/\sqrt{2\pi}.$$
A fixed partial star attains this asymptotically. No bounded-degree assumption, restriction on adaptively discovered hubs or fixed envelope graph is needed.

This builds on the [disjoint-star calculation](https://github.com/eliottcassidy2000/each-problem/commit/ee39859df98d01bee1b9486977c8cce384f7cfde). The new tail argument is in §§1–2. Sections 3–4 include the one-endpoint allocation and squared-radius comparison from the parallel observation arguments, with a direct smooth discrete-time proof of the latter. An adaptive transcript is **not** a fixed-graph Walsh expansion in independent final edge signs.

## 1. Color the path positions, then take moments

At a transcript let $A$ be the skew matrix of observed signs (zero elsewhere). The transcript constraints prescribe only the observed signs once the policy coins are fixed. The likelihood is the permutation average of $\prod_i(1+A_{\pi_i\pi_{i+1}})$. Odd-length path blocks cancel by reversal. For even total degree $k$, take all ordered compositions into $r$ positive even lengths. For each, sum over injective labels of the $q=k+r$ path positions the product of signed arc entries, and divide by $r!(n)_k$; sum these contributions. Indeed contracting the $r$ oriented blocks leaves $n-k$ permutation objects, and ordering the blocks counts each selection $r!$ times. For $k=2$ this gives exactly the displayed quadratic term.

Independently give every vertex one of $q$ colors uniformly. Require the vertex at each of the $q$ positions to have its own prescribed distinct color. The unrestricted sum with these color conditions is automatically injective and its color expectation times $q^q$ recovers the original signed sum. **Fix the coloring before estimating any transcript moment.**

For colors $a\ne b$ the vector $P_a A P_b{\bf1}$, with $P$ denoting color projection, is a martingale sum with increments either zero or a fresh symmetric sign times a predictable unit vector. This holds even if the graph is selected adaptively. For any such vector sum $Y$,
$$\|\|Y\|_2\|_{L^p}\le C_0\sqrt{pm}\quad(p\ge2).$$
Indeed the conditional mean of $\cosh(t\|Y\pm v\|)$ is at most $\cosh(t\|Y\|)\cosh(t\|v\|)$: the average is maximized at parallel vectors by convexity of $\cosh(t\sqrt x)$ in $x$ (its power series has nonnegative coefficients). Iteration and $\cosh(t)\le e^{t^2/2}$ give the Gaussian tail $2e^{-x^2/(2m)}$ and the moment bound. The transposed vectors have the same estimate.

In a colored path of length $\ell$, the two **outer** edges thus give two score vectors; the $\ell-2$ interior matrices have operator norm at most $\sqrt{2m}$ by Frobenius. For a wedge just take the inner product. The colored sum factors over paths. Hölder on all $2r$ end vectors with exponent $4r$ bounds the $L^2$ norm of this product by
$$(C_1rm)^r(2m)^{(k-2r)/2}.$$
There is no independence assumption between paths. Average colors by the triangle inequality.

## 2. Sum every degree

Use $q\le3k/2$, $r!\ge(r/e)^r$, at most $2^k$ compositions, and $(n)_k\ge(n/e)^k$. The $L^2$ norm at degree $k$ is bounded by
$$\left(C_2 k^{3/2}\sqrt m/n\right)^k.$$
Up to $k\le\log n$ this sums from $k=4$ to $O_C(n^{-2})$: isolate degree four, then sum from six using the logarithmic cutoff. For larger $k$ use the absolute bound instead. Each observed $k$-set of edges supports at most $2^{k/2}$ orientations of an even path forest, so the degree is pointwise at most
$$\binom m k 2^{k/2}/(n)_k\le (C e\sqrt 2)^k/k!.$$
The rest is smaller than any inverse power for fixed $C$. This proves the likelihood claim, also for bounded stopping times by using zero increments after stopping.

## 3. Pay only one endpoint

For the TV upper bound pad to $m=\lfloor cn\rfloor$ distinct queries by data processing. Let $Q=\sum_i(s_i^2-d_i)$. At each query assign the increment only to the endpoint of larger **prior** degree, breaking ties predictably; call the new scores $u_i$ and put $Q'=\sum_i u_i^2-m$. We verify $\|Q-Q'\|_2=o(n)$.

Use $D=\lceil n^{2/3}\rceil$. For queries where the unassigned endpoint has prior degree below $D$, the accumulated discarded signs at each vertex use at most $D$ steps. The expected squared maximum over vertices and times of these partial sums is $O(D\log n)$ by the scalar exponential martingale and union bound; the same holds for full scores before degree $D$. At most $2m/D$ vertices ever reach $D$, so the number of remaining, high-high, queries is at most $B=(2m/D)^2$ since edges are distinct. Their discarded vector martingale has expected squared maximal norm at most $4B$ by Doob. Thus the expected squared supremum of $|s_i-u_i|$ is $O(D\log n+B)$. The squared supremum of all full scores has expectation $O(n\log n)$.

At an edge assigned to $i$ with other end $j$, the respective increments of the centered processes are $2\epsilon(s_i-s_j)$ and $2\epsilon u_i$ for a fresh sign and prior scores. Martingale isometry bounds the squared norm of their difference at termination by
$$O(m(D\log n+B)+Bn\log n)=o(n^2).$$

## 4. A discrete comparison, without taking a diffusion limit

Set $R_j=\sum_i u_i^2/n$ at step $j$ and $a=m/n$. Its next increment is $1/n+2\epsilon u_i/n$ and $u_i^2\le nR_j$. The vector moment estimate above gives uniformly bounded moments of every fixed order for $R_j$.

Fix $\delta>0$. For $0\le t\le a$, $x\ge0$ put
$$V(t,x)=\mathbb E|(\sqrt x+\sqrt{a+\delta-t}\,Z)^2-a|,\qquad Z\sim N(0,1).$$
It satisfies $V_t+V_x+2xV_{xx}=0$ by Gaussian convolution. It is convex in $x$: writing $s=a+\delta-t$, the square has distribution $s\chi^2_{1+2J}$ for $J$ Poisson of mean $x/(2s)$ by the moment generating function. The conditional payoffs form a convex sequence in $J$ by adding two independent nonnegative $s\chi^2_2$ increments and taking the mixed second difference of the convex payoff. Differentiating the Poisson series twice now gives $V_{xx}\ge0$. This also yields smoothness at zero. Spatial derivatives through any fixed order have at most linear growth uniformly for $s\ge\delta$ in this bounded time range, by finite differences of the at-most-linear conditional means of the payoff. Mixed derivatives have polynomial growth by the heat equation above.

Taylor expand along one step of length $1/n$ in time and the actual random increment in space. In expectation the mixed, time-square, squared-drift and third-order errors are $O_\delta(n^{-3/2})$ per step by the moment bound. The remaining conditional first-order term is
$$n^{-1}(V_t+V_x+2(u_i^2/n)V_{xx})\le0.$$
Hence $\mathbb E V(a,R_m)\le V(0,0)+O_\delta(n^{-1/2})$. Jensen gives $|x-a|\le V(a,x)+\delta$. Letting first $n\to\infty$ and then $\delta\downarrow0$ gives $\limsup\mathbb E|Q'|/n\le c\mathbb E|Z^2-1|=4c\varphi(1)$. Total variation is half the likelihood absolute deviation, giving the claimed upper bound. For a star of size $\min(m,n-1)$ the exact wedge likelihood and the ordinary CLT with bounded fourth moments give equality in the limit.

This does not optimize the adaptive constant above a one-star budget. There the same comparison is an upper bound but ignores the degree ceiling at each vertex.
