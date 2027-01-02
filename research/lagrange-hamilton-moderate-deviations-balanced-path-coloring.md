# Moderate deviations for directed Hamilton paths via a two-range forest bound

Write $H$ for the number of directed Hamilton paths of the independent fair tournament on $n$ labeled vertices and $X=H/(n!/2^{n-1})-1$. For every $a=a_n\to\infty$ with $a=o(n^{1/3})$ and every fixed $x>0$,
$$
 \lim_{n\to\infty}\frac1{a^2}\log\Pr\{\pm\sqrt{n/2}\,X\ge ax\}=-x^2/2
$$
for either choice of sign. The full one-dimensional moderate deviation principle follows with rate $x^2/2$. This is a log-probability theorem, not relative normal-tail equivalence, a speed-$n$ large deviation theorem, or an estimate under a fixed score constraint.

The [fixed-cumulant hypertrees](https://github.com/eliottcassidy2000/each-problem/commit/0e8b93a2240a3efee2106e755436a571f0e7b137) motivate the question but we do not sum a fixed-order asymptotic. Instead we approximate the actual random variable in growing norms.

## 1. Two estimates for the same forest sum

Let $X_q$ be Walsh degree $2q$ of $X$, $q\ge1$. Write $A_{ij}=-A_{ji}$ for tournament signs, with signs above the diagonal independent and fair. The [even-block formula and energy bound](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) and [Boolean hypercontractivity, Cor. 1.3](https://www.cs.cmu.edu/~odonnell/boolean-analysis/lecture16.pdf) give, for $p\ge2$,
$$
 \|X_q\|_p\le (2p/\sqrt n)^q/\sqrt{q!}.
 \tag{1}
$$
We prove a second estimate in the complementary range:
$$
 \|X_q\|_p\le (C\sqrt{qp/n})^q\qquad(2\le p,\ qp\le n/12).
 \tag{2}
$$

Fix $c$ paths and an ordered composition $q=k_1+\cdots+k_c$ into positive parts. Their lengths are $2k_i$ edges. Let $S$ sum the products of $A_{ij}$ along these ordered directed paths over injections of all $v=2q+c$ positions into the $n$ vertices. Then $X_q$ is the sum of these $S/[c!(n)_{2q}]$ over $c$ and all compositions, using the falling factorial. Indeed in the Hamilton permutation expansion, the marked adjacencies contract to blocks; odd path lengths cancel on reversal, the injections include both directions for even paths, and $c!$ removes the order on the path components.

Randomly partition the vertices into $v$ labeled classes of sizes $\lfloor n/v\rfloor$ or $\lceil n/v\rceil$, and allow each position to use only its own class. Each injection survives with probability $\prod_j |C_j|/(n)_v\ge(2v)^{-v}$. Thus averaging these restricted sums and applying Minkowski costs at most $(2v)^v$. Within a fixed partition, the sum factors into independent path sums. Each path is $\mathbf 1^T M_1\cdots M_\ell\mathbf 1$ where $\ell=2k_i$ and the rectangular sign matrices are independent: different position pairs use disjoint unordered edges, even at a shared position.

Put $s=\lceil n/v\rceil$. For fixed vectors $u,w$,
$$
\big\|\|Mw\|_2\big\|_{L^p}\le C(\sqrt{s}+\sqrt p)\|w\|_2,\qquad
\|u^TMw\|_{L^p}\le C\sqrt p\,\|u\|_2\|w\|_2.
$$
For the second inequality the exponential moment is bounded by the Gaussian one by multiplying the coshes. For the first take a half-net of the output unit sphere of size at most $5^s$ by volume packing. The norm is at most twice the maximum scalar projection, whose tail at $C(\sqrt{s}+t)\|w\|_2$ is at most $2e^{-t^2}$ by the same bound and a union bound. Integration gives the estimate.

Here $p\le s$. Condition in succession from right to left, reserving the scalar bound for the last multiplication. A path costs at most $C^\ell\sqrt p\,s^{(\ell+1)/2}$, with both endpoint norms included. Multiplying norms over independent paths, using $v\le3q$, $s\le 2n/v$, and $(n)_{2q}\ge(n/2)^{2q}$ gives
$$
 \frac{\|S\|_p}{c!(n)_{2q}}
 \le C^q(q/n)^q\,\frac{q^c}{c!}(np/q)^{c/2}
 \le (C'\sqrt{qp/n})^q.
$$
We used $c\le q$, $q^c/c!\le e^q$. The $2^{q-1}$ compositions cost only a change of constant. This proves (2).

## 2. Uniform remainder

There is an absolute $c_0>0$ such that for all large $n$,
$$
 \|X-X_1\|_p\le C p/n,\qquad 2\le p\le c_0 n^{2/3}.
 \tag{3}
$$
Take $Q=\lfloor\delta n/p\rfloor$ with fixed $\delta\le1/12$ so small that the successive ratios of the bounds in (2) for $2\le q\le Q$ are at most $1/2$ (use $(1+1/q)^q\le e$). This portion costs $O(p/n)$. For $q>Q$, (1) and $q!\ge(q/e)^q$ give a bound of
$$
 (2\sqrt e\,p/\sqrt{qn})^q\le (2\sqrt{e/\delta}\,p^{3/2}/n)^q\le2^{-q}
$$
by choosing $c_0$ small. The tail is exponentially small in $n/p$, which is at least a constant times $n^{1/3}$.

With $p=a^2$, Markov gives
$$
 \Pr\{\sqrt{n/2}\,|X-X_1|>\epsilon a\}
 \le (C a/(\epsilon\sqrt n))^{a^2}.
$$
Its normalized log tends to $-\infty$.

## 3. The quadratic term: an elementary even-subgraph estimate

Set $Y=\sqrt{n/2}\,X_1$. Its monomials correspond to the edges of the line graph $G$ of the complete graph. Each vertex of $G$ has its own independent sign. Each coefficient has magnitude $b=2\sqrt{n/2}/(n(n-1))$ and a fixed sign. There are $m=n\binom{n-1}{2}$ terms, maximum degree $\Delta=2(n-2)$ and $mb^2=(n-2)/(n-1)$.

For real $\lambda=o(\sqrt n)$ expand each exponential factor. The exact moment generating function equals $(\cosh(\lambda b))^m Z(G)$, where $Z(G)$ sums over even edge subsets (all vertex degrees even), with each selected edge weighted by its coefficient sign times $\tanh(\lambda b)$. Put $t=|\tanh(\lambda b)|$.

For each induced subgraph $J$ and vertex $v$, one has
$$
 \left|Z(J)/Z(J-v)-1\right|\le
 \sum_{\ell\ge3}2^{\ell-1}\Delta^{\ell-1}t^\ell=O(\Delta^2 t^3).
$$
Indeed induct on $|J|$. The term avoiding $v$ gives one. For a nonempty connected even component $F$ at $v$ with $\ell$ edges, the remaining graph contributes $Z(J-V(F))$. Its ratio to $Z(J-v)$ is at most $2^{|V(F)|-1}$ by deleting vertices using the induction hypothesis, since the displayed bound is below $1/2$ for $\Delta t=o(1)$. Also $|V(F)|\le\ell$. An Euler tour starting at $v$ has at most $\Delta^{\ell-1}$ possibilities because the last vertex is fixed, and its edges determine $F$. This proves the induction including positivity of the ratios.

Telescoping over $\binom n2$ vertices gives $\log Z(G)=O(|\lambda|^3/\sqrt n)$. Consequently for fixed real $\theta$ and $\lambda=\theta a$,
$$
 a^{-2}\log\mathbb E\exp(\theta aY)
 =\tfrac12\theta^2 (n-2)/(n-1)+O_\theta(a/\sqrt n+a^2/n^3)\longrightarrow\tfrac12\theta^2.
$$

For clarity, apply the exponential Markov bound to $Y/a$ with parameter $x$ for the upper tail. Under the tilt by $\exp(\theta aY)$ normalized by its expectation, $Y/a$ concentrates exponentially at $\theta$: apply the same bound to the two sides at $\theta\pm\epsilon$ using increments $\pm\epsilon$ and the displayed limit. Undoing the tilt on such an interval and letting $\epsilon$ decrease gives the matching lower bound for any open interval containing $\theta$. The same argument applies to the other sign; the two tails give exponential tightness and the closed-set bound. The superexponential error from (3) transfers the bounds to $\sqrt{n/2}\,X/a$ by shrinking or enlarging intervals. No exponential moment of the **full** Hamilton count was assumed.
