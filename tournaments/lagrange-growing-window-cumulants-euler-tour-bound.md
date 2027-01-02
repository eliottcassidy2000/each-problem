# A growing positive range for central score-window cumulants

Use the [central-window notation and connected Walsh formula](https://github.com/eliottcassidy2000/each-problem/blob/f760c481fc14db484c165d86b0a1b16deaa7f3d2/tournaments/lagrange-score-window-cumulants-gram-oscillation.md). Here $\ell=n-1$, $b=\ell-2a$ is the centered score half-width, $N=\ell-1$, $q=b+1$, and $\Delta=N^{-1}+(q/N)^2$. For k distinct marks with $3\le k\le n$ put $\eta=96 k^2\Delta$. If $\eta<1$, then
$$
\left|\frac{\kappa_k(I)}{(k-1)!\,|w_2|^k/2}-1\right|\le\frac{\eta}{1-\eta}.
$$
In particular **$\eta<1/2$ forces strict positivity**. This extends the fixed-order result to all $k=o(\min(\sqrt n,n/(b+1)))$. The constant is intentionally crude.

## Star bound

For any required degree $2j+2\le k-1$, $\eta<1$ ensures $2j\le N/2$. Take the ratio of the boundary coefficient
$[x^{2j+1}](1-x^2)^{a-1}(1+x)^q/\binom{N}{2j+1}$ to $q/N$. Since $a-1\le N/2$ and $(N)_{2j+1}\ge N(N/2)^{2j}$ (falling factorial), absolute values give
$$
|w_{2j+2}/w_2|\le 4^j\sum_{i=0}^j
\frac{(2j+1)!}{(2j+1-2i)!2^i i!}N^{-i}(q/N)^{2j-2i}
\le (j+1)!(8\Delta)^j.
$$
The factorial coefficient counts i-edge matchings on $2j+1$ sites. Extend to a maximum matching then select i of its j edges: an upper bound is $(2j+1)!!\binom ji\le 2^j(j+1)!\binom ji$.

## The tour cancels the factorial

Group connected even simple graphs by their degrees $2d_v$, where all $d_v\ge1$ and $\sum d_v=m=k+r$. Each graph admits an Euler circuit. Its cyclic word visits v exactly $d_v$ times, and has $2m$ distinct rooted oriented readings: a nonidentity rotation or reflection preserving the word would preserve every unordered edge in position, impossible for a simple tour of length at least three. The word determines the graph. Hence there are at most
$$\frac{(m-1)!}{2\prod_v d_v!}$$
graphs for this list. The denominator cancels the star factorials. The $r=0$ graphs are exactly the $(k-1)!/2$ cycles, all positive. At $r>0$ the absolute contribution divided by the cycle contribution is at most
$$
\binom{k+r-1}{r}\frac{(k+r-1)!}{(k-1)!}(8\Delta)^r
\le \left(8\mathrm e\,\Delta\frac{(k+r)^2}{r}\right)^r
\le \eta^r.
$$
Indeed $r\le k^2$ by simplicity and $(k+r)^2/r=k^2/r+2k+r\le4k^2$. Summing proves the bound. No independence beyond the original uniform orientation of the edges is assumed.

A negative individual graph contribution, for example a bouquet, does not by itself force a negative cumulant. The macroscopic oscillation proof needs the entire aggregate, while here the spanning cycles dominate it uniformly.
